'use strict';

const fs = require('node:fs');
const vm = require('node:vm');

const VOID_TAGS = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const RAW_TAGS = new Set(['script', 'style', 'textarea', 'title']);
const HOLE = /^\s*(\$index|true|false|-?\d+(\.\d+)?|[A-Za-z_$][\w$]*(\.([A-Za-z_$][\w$]*|\d+))*)\s*$/;
const EVENT = /^on[A-Z]/;
const BLOB = /^\/_blob\/[0-9a-f]+$/i;
const BOARD_LINK = /^(?:[^\s:/?#]+\/)*[^\s:/?#]+\.dc\.html$/;
const FRAGMENT = /^#[^\s#]*$/;
const FONT_HOSTS = new Set(['fonts.googleapis.com', 'fonts.gstatic.com']);
const SVG_REFERENCE = new Set(['clip-path', 'mask', 'filter', 'fill', 'stroke', 'marker-start', 'marker-mid', 'marker-end']);
const MAX_ITEMS = 60;
const MAX_TICKS = 5;
const MAX_INVOCATIONS = 400;
const VM_TIMEOUT = 1000;

function decodeEntities(value) {
  const entities = { amp: '&', '#39': "'", quot: '"' };
  return value.replace(/&(amp|#39|quot);/g, (_, name) => entities[name]);
}

function positionToLine(source) {
  const starts = [0];
  for (let i = 0; i < source.length; i += 1) {
    if (source[i] === '\n') starts.push(i + 1);
  }
  return (offset) => {
    let left = 0;
    let right = starts.length;
    while (right - left > 1) {
      const middle = (left + right) >> 1;
      if (starts[middle] <= offset) left = middle;
      else right = middle;
    }
    return left + 1;
  };
}

function endOfTag(source, start) {
  let quote = '';
  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (char === quote) quote = '';
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '>') {
      return i + 1;
    }
  }
  return -1;
}

function readAttributes(source, start, end, error) {
  const attrs = Object.create(null);
  const token = /\s*([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=`<>]+)))?/y;
  const text = source.slice(start, end);
  let cursor = 0;

  while (cursor < text.length && text.slice(cursor).trim()) {
    token.lastIndex = cursor;
    const match = token.exec(text);
    if (!match) {
      error(start + cursor, 'Malformed tag attribute');
      break;
    }
    const [, name, double, single, bare] = match;
    const value = double ?? single ?? bare;
    const attrStart = start + cursor + match[0].indexOf(name);
    const valueStart = value === undefined
      ? attrStart
      : start + token.lastIndex - value.length - (bare === undefined ? 1 : 0);
    attrs[name] = { value: value ?? '', start: valueStart, bare: value === undefined };
    cursor = token.lastIndex;
  }

  return attrs;
}

function tokenize(source, error, keepComments = false) {
  const parts = [];
  const nextTag = /<!--|<![A-Za-z]+|<\/?[A-Za-z][\w:-]*(?=[\s/>])/g;
  let cursor = 0;

  while (cursor < source.length) {
    nextTag.lastIndex = cursor;
    const match = nextTag.exec(source);
    const start = match ? match.index : source.length;
    if (start > cursor) parts.push({ kind: 'text', start: cursor, end: start });
    if (!match) break;
    if (match[0] === '<!--') {
      const close = source.indexOf('-->', start + 4);
      if (close < 0) {
        error(start, 'Unclosed HTML comment');
        break;
      }
      cursor = close + 3;
      if (keepComments) parts.push({ kind: 'comment', start, end: cursor });
      continue;
    }

    const end = endOfTag(source, nextTag.lastIndex);
    if (end < 0) {
      error(start, 'Unclosed tag');
      break;
    }
    cursor = end;
    if (match[0].startsWith('<!')) continue;
    const closing = match[0].startsWith('</');
    const tagName = match[0].slice(closing ? 2 : 1);
    const name = tagName.toLowerCase();
    const selfClosed = source[end - 2] === '/';
    const part = { kind: closing ? 'close' : 'open', name, tagName, start, end, selfClosed };
    if (!closing) part.attrs = readAttributes(source, nextTag.lastIndex, end - (selfClosed ? 2 : 1), error);
    parts.push(part);

    if (!closing && !selfClosed && RAW_TAGS.has(name)) {
      const closingTag = new RegExp('</' + name + '\\s*>', 'gi');
      closingTag.lastIndex = end;
      const close = closingTag.exec(source);
      const raw = { kind: 'text', start: end, end: close ? close.index : source.length };
      part.raw = raw;
      parts.push(raw);
      if (!close) {
        error(start, `Unclosed <${name}> tag`);
        break;
      }
      cursor = close.index;
    }
  }

  return parts;
}

function isFontUrl(value) {
  try {
    const url = new URL(value, 'https://invalid.example');
    return /^https?:$/.test(url.protocol) && FONT_HOSTS.has(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function checkExternalUrls(value, start, error) {
  const external = /(?:[A-Za-z][A-Za-z\d+.-]*:)?\/\/[^\s"'<>),;]+/g;
  for (const match of value.matchAll(external)) {
    if (!isFontUrl(match[0])) error(start + match.index, `External URL is not allowed: ${match[0]}`);
  }
}

function checkCssUrls(value, start, fragmentAllowed, error) {
  checkExternalUrls(value, start, error);
  const urls = /\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi;
  for (const match of value.matchAll(urls)) {
    const url = (match[1] ?? match[2] ?? match[3]).trim();
    if (url && !BLOB.test(url) && !(fragmentAllowed && FRAGMENT.test(url))) {
      error(start + match.index, `url() must use /_blob/<hex> or be empty: ${url}`);
    }
  }
}

function checkAttributeUrls(node, name, value, start, error) {
  if (value == null) return;
  const text = String(value);
  const url = text.trim();
  const lower = name.toLowerCase();
  const fragmentAllowed = node.inSvg && SVG_REFERENCE.has(lower);

  checkCssUrls(text, start, fragmentAllowed, error);
  if (lower === 'src' && url && !BLOB.test(url)) {
    error(start, `src must use /_blob/<hex> or be empty: ${url}`);
  }
  if ((lower === 'href' || lower === 'xlink:href') && !BOARD_LINK.test(url) && !FRAGMENT.test(url)
    && !(node.name === 'link' && isFontUrl(url))) {
    error(start, `href must link to a .dc.html file or a fragment: ${url}`);
  }
}

function parseHoles(value, start, error) {
  const holes = [];
  let cursor = 0;
  for (let open = value.indexOf('{{'); open >= 0; open = value.indexOf('{{', cursor)) {
    const close = value.indexOf('}}', open + 2);
    if (close < 0) {
      error(start + open, 'Unclosed template hole');
      break;
    }
    cursor = close + 2;
    const expression = value.slice(open + 2, close);
    if (!HOLE.test(expression)) error(start + open, `Invalid template hole {{${expression}}}`);
    holes.push({ path: expression.trim(), start: start + open, open, end: cursor });
  }
  return holes;
}

function parseMarkup(source, parts, error, staticDocument) {
  const root = { name: staticDocument ? 'document' : 'x-dc', children: [], inSvg: false };
  const stack = [root];
  const conditions = new Set();
  let styles = 0;
  let holes = 0;

  for (const part of parts) {
    const parent = stack[stack.length - 1];
    if (part.kind === 'comment') {
      parent.children.push({ ...part, value: source.slice(part.start, part.end) });
      continue;
    }
    if (part.kind === 'text') {
      const value = source.slice(part.start, part.end);
      if (staticDocument && (parent.name === 'style' || parent.name === 'script')) {
        parent.children.push({ ...part, kind: 'raw', value });
      } else if (parent.name === 'style') {
        const hole = value.indexOf('{{');
        if (hole >= 0) error(part.start + hole, 'Template holes are not allowed in <style>');
        checkCssUrls(value, part.start, false, error);
      } else {
        const textHoles = parseHoles(value, part.start, error);
        holes += textHoles.length;
        parent.children.push({ name: null, value, holes: textHoles });
      }
      continue;
    }
    const { name, start } = part;

    if (part.kind === 'close') {
      if (stack.length > 1 && parent.name === name) {
        stack.pop();
      } else {
        const expected = parent === root ? 'no closing tag' : `</${parent.name}>`;
        error(start, `Unexpected </${name}> (expected ${expected})`);
      }
      continue;
    }

    const node = { ...part, children: [], inSvg: parent.inSvg || name === 'svg' };
    const voidTag = VOID_TAGS.has(name);
    const { attrs } = node;
    if (!staticDocument && node.selfClosed && !voidTag) error(start, `Non-void <${name}> must have an explicit closing tag`);
    if (name === 'style') styles += 1;

    const required = name === 'sc-for' ? ['list', 'as', 'hint-placeholder-count']
      : name === 'sc-if' ? ['value', 'hint-placeholder-val'] : [];
    if (!staticDocument && required.length && node.inSvg) error(start, `<${name}> is not allowed inside <svg>`);
    for (const attr of required) {
      if (staticDocument && attr.startsWith('hint-')) continue;
      if (!attrs[attr] || !attrs[attr].value.trim()) error(start, `<${name}> requires ${attr}`);
    }
    if (name === 'sc-if') conditions.add(node);

    for (const [attrName, attr] of Object.entries(attrs)) {
      if (staticDocument && /^on/i.test(attrName)) continue;
      attr.holes = parseHoles(attr.value, attr.start, error);
      holes += attr.holes.length;
      const [first] = attr.holes;
      attr.whole = attr.holes.length === 1
        && !attr.value.slice(0, first.open).trim()
        && !attr.value.slice(first.end).trim();
      if (!staticDocument) {
        if (EVENT.test(attrName) && !attr.whole) error(attr.start, `${attrName} must be a whole-value hole`);
        if (!attr.holes.length) checkAttributeUrls(node, attrName, decodeEntities(attr.value), attr.start, error);
      }
    }

    parent.children.push(node);
    if (!voidTag && !node.selfClosed) stack.push(node);
  }

  for (const node of stack.slice(1)) error(node.start, `Unclosed <${node.name}> tag`);
  if (!staticDocument && styles !== 1) error(parts[0]?.start || 0, `Expected exactly one <style>, found ${styles}`);
  return { root, conditions, holes };
}

function readBoard(source, error, { staticDocument = false } = {}) {
  const parts = tokenize(source, error, staticDocument);
  const opens = parts.filter((part) => part.name === 'x-dc' && part.kind === 'open' && !part.selfClosed);
  const closes = parts.filter((part) => part.name === 'x-dc' && part.kind === 'close');
  if (opens.length !== 1 || closes.length !== 1 || opens[0].end > closes[0].start) {
    error(0, 'Expected exactly one <x-dc> and </x-dc> pair');
    return null;
  }
  const [open] = opens;
  const [close] = closes;
  const markupParts = staticDocument ? parts : parts.filter((part) => part.start >= open.end && part.end <= close.start);
  const markup = parseMarkup(source, markupParts, error, staticDocument);
  const scripts = parts.filter((part) => part.name === 'script' && part.kind === 'open'
    && part.attrs.type?.value === 'text/x-dc' && part.attrs['data-dc-script']);
  if (scripts.length !== 1 || !scripts[0].raw || !scripts[0].attrs['data-props']) {
    error(close.end, 'Expected one <script type="text/x-dc" data-dc-script data-props=…>');
    return null;
  }

  const { raw, attrs } = scripts[0];
  const dataProps = attrs['data-props'];
  let props;
  try {
    const declared = JSON.parse(decodeEntities(dataProps.value));
    if (!declared || typeof declared !== 'object' || Array.isArray(declared)) {
      throw new Error('expected an object');
    }
    props = Object.fromEntries(Object.entries(declared)
      .filter(([name]) => name !== '$preview')
      .map(([name, spec]) => [
        name,
        spec && Object.prototype.hasOwnProperty.call(spec, 'default') ? spec.default : spec
      ]));
  } catch (exception) {
    error(dataProps.start, `Invalid data-props: ${exception.message}`);
    return null;
  }
  return { ...markup, props, script: source.slice(raw.start, raw.end), scriptStart: raw.start };
}

function checkScript(script, start, error, warn) {
  const banned = /\b(?:innerHTML|outerHTML|createElement|appendChild|insertAdjacent\w*|querySelector\w*|getElementById|XMLHttpRequest|localStorage)\b|\b(?:fetch|eval)\s*\(|\baddEventListener\s*\(\s*['"`]key|^[ \t]*(?:import|export)[ \t]+/gm;
  for (const match of script.matchAll(banned)) {
    error(start + match.index, `Banned script usage: ${match[0].trim()}`);
  }

  // Mask strings and comments while locating the method's matching closing brace.
  const ignored = /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/g;
  const code = script.replace(ignored, (chunk) => {
    const blank = chunk.replace(/[^\r\n]/g, ' ');
    return chunk.startsWith('/') ? blank : '~' + blank.slice(1);
  });
  const methods = /\brenderVals\s*\([^)]*\)\s*\{/g;
  for (const method of code.matchAll(methods)) {
    const bodyStart = method.index + method[0].length;
    let end = bodyStart;
    let braces = 1;
    while (end < code.length && braces > 0) {
      if (code[end] === '{') braces += 1;
      if (code[end] === '}') braces -= 1;
      end += 1;
    }
    const date = /\bnew\s+Date\s*\(\s*\)/g;
    for (const match of code.slice(bodyStart, end).matchAll(date)) {
      warn(start + bodyStart + match.index, 'new Date() in renderVals() makes the board date non-reproducible');
    }
  }
}

function compileBoard(board, filename, lineAt) {
  return new vm.Script(board.script + '\n;new Component(__dcProps)', {
    filename,
    lineOffset: lineAt(board.scriptStart) - 1
  });
}

function makeBoard(compiled, props) {
  const defaults = JSON.parse(JSON.stringify(props));
  const timers = new Map();
  let timerId = 0;
  let frameTime = 0;

  class DCLogic {
    constructor(initialProps = defaults) {
      this.props = initialProps;
      this.state = {};
    }

    setState(update, callback) {
      const patch = typeof update === 'function' ? update.call(this, this.state, this.props) : update;
      this.state = Object.assign({}, this.state, patch);
      if (callback) callback.call(this);
    }

    forceUpdate() {}
  }

  function schedule(kind, callback, args) {
    if (typeof callback !== 'function') throw new TypeError('Timer callback must be a function');
    const id = ++timerId;
    timers.set(id, { id, kind, callback, args, calls: 0 });
    return id;
  }

  const clear = (id) => timers.delete(id);
  const context = vm.createContext({
    DCLogic,
    console,
    __dcProps: defaults,
    setInterval: (callback, delay, ...args) => schedule('interval', callback, args),
    setTimeout: (callback, delay, ...args) => schedule('timeout', callback, args),
    requestAnimationFrame: (callback) => schedule('animation frame', callback, []),
    clearInterval: clear,
    clearTimeout: clear,
    cancelAnimationFrame: clear
  });
  const component = compiled.runInContext(context, { timeout: VM_TIMEOUT });
  const call = new vm.Script('Reflect.apply(__dcCall[0], __dcCall[1], __dcCall[2])');

  function invoke(callback, receiver, args = []) {
    context.__dcCall = [callback, receiver, args];
    try {
      return call.runInContext(context, { timeout: VM_TIMEOUT });
    } finally {
      delete context.__dcCall;
    }
  }

  if (typeof component.componentDidMount === 'function') invoke(component.componentDidMount, component);

  return {
    render: () => invoke(component.renderVals, component),
    invokeHandler: (handler) => {
      const target = { value: handler.value, checked: handler.checked, dataset: {} };
      const event = { target, currentTarget: target, preventDefault() {}, stopPropagation() {} };
      return invoke(handler.callback, undefined, [event]);
    },
    *tickTimers(inspect) {
      for (let round = 0; round < MAX_TICKS && timers.size; round += 1) {
        for (const timer of [...timers.values()]) {
          if (!timers.has(timer.id)) continue;
          timer.calls += 1;
          if (timer.kind !== 'interval' || timer.calls === MAX_TICKS) timers.delete(timer.id);
          const args = timer.kind === 'animation frame' ? [frameTime += 1000 / 60] : timer.args;
          invoke(timer.callback, undefined, args);
          yield inspect();
        }
      }
    }
  };
}

function lookup(path, scopes) {
  if (path === 'true' || path === 'false') return path === 'true';
  if (/^-?\d/.test(path)) return Number(path);
  const [head, ...tail] = path.split('.');
  for (let i = scopes.length - 1; i >= 0; i -= 1) {
    const scope = scopes[i];
    if (!Object.prototype.hasOwnProperty.call(scope, head)) continue;
    return tail.reduce((value, segment) => value == null ? undefined : value[segment], scope[head]);
  }
  return undefined;
}

function renderValue(template, scopes, error, warn, literal = decodeEntities, interpolate = (value) => value ?? '') {
  if (!template.holes.length) return literal(template.value);
  const resolve = (hole) => {
    const result = lookup(hole.path, scopes);
    if (result === undefined) error(hole.start, `Undefined template hole {{ ${hole.path} }}`);
    if (result === null) warn(hole.start, `Null template hole {{ ${hole.path} }}`);
    return result;
  };
  if (template.whole) return resolve(template.holes[0]);

  let value = '';
  let cursor = 0;
  for (const hole of template.holes) {
    const result = resolve(hole);
    value += literal(template.value.slice(cursor, hole.open)) + interpolate(result);
    cursor = hole.end;
  }
  return value + literal(template.value.slice(cursor));
}

function eventValues(name, attrs, options) {
  const value = attrs.value == null ? '' : String(attrs.value);
  if (name === 'select') return options;
  if (name === 'textarea') return ['Ana'];
  const type = String(attrs.type || (name === 'input' ? 'text' : '')).toLowerCase();
  if (type === 'range' && attrs.min != null && attrs.max != null
    && Number.isFinite(Number(attrs.min)) && Number.isFinite(Number(attrs.max))) {
    const min = Number(attrs.min);
    const max = Number(attrs.max);
    return [min, max, (min + max) / 2].map(String);
  }
  if (type === 'date') return ['1995-07-15'];
  if (type === 'time') return ['21:40'];
  if (type === 'text') return ['Ana'];
  if (type === 'checkbox' || type === 'radio') return [value || 'on'];
  const number = Number(value);
  return [value && Number.isFinite(number) ? String(number + 1) : value && value + 'x'];
}

function resolveTemplate(markup, vals, error, warn, exercise) {
  if (vals === null || typeof vals !== 'object') throw new TypeError('renderVals() must return an object');
  const scopes = [vals];
  const indices = [];
  const handlers = new Map();

  function recordHandlers(node, attrs, options) {
    const type = String(attrs.type || '').toLowerCase();
    for (const [name, attr] of Object.entries(node.attrs)) {
      if (!EVENT.test(name)) continue;
      const hole = attr.holes[0];
      const key = hole.path + indices.map((index) => `[${index}]`).join('');
      if (typeof attrs[name] !== 'function') {
        error(hole.start, `Handler {{ ${hole.path} }} must resolve to a function`);
        continue;
      }
      if (!handlers.has(key)) handlers.set(key, new Map());
      if (!exercise) continue;
      const checked = type === 'radio' || (type === 'checkbox' ? !attrs.checked : Boolean(attrs.checked));
      for (const value of new Set(eventValues(node.name, attrs, options))) {
        const id = JSON.stringify([hole.start, value, checked]);
        handlers.get(key).set(id, { callback: attrs[name], value, checked, start: hole.start });
      }
    }
  }

  function walk(node, select) {
    if (node.name === null) return renderValue(node, scopes, error, warn);
    const attrs = Object.create(null);
    for (const [name, attr] of Object.entries(node.attrs)) {
      const value = attr.bare ? true : renderValue(attr, scopes, error, warn);
      attrs[name] = value;
      if (attr.holes.length && !EVENT.test(name)) checkAttributeUrls(node, name, value, attr.start, error);
    }

    if (node.name === 'sc-if') {
      if (!attrs.value) return '';
      markup.conditions.delete(node);
    }
    if (node.name === 'sc-for') {
      recordHandlers(node, attrs, select);
      if (!Array.isArray(attrs.list)) {
        error(node.attrs.list.start, '<sc-for> list must resolve to an array');
        return '';
      }
      let text = '';
      for (let i = 0; i < Math.min(attrs.list.length, MAX_ITEMS); i += 1) {
        scopes.push({ [attrs.as]: attrs.list[i], $index: i });
        indices.push(i);
        for (const child of node.children) text += walk(child, select);
        indices.pop();
        scopes.pop();
      }
      return text;
    }

    const options = node.name === 'select' ? [] : select;
    let text = '';
    for (const child of node.children) text += walk(child, options);
    if (node.name === 'option' && options) options.push(String(attrs.value ?? text));
    recordHandlers(node, attrs, options);
    return text;
  }

  for (const child of markup.root.children) walk(child, null);
  return handlers;
}

function describeError(exception) {
  return exception && exception.stack ? exception.stack : String(exception);
}

function explore(board, makeInstance, exercise, error, warn) {
  const handlerKeys = new Set();
  const paths = [[]];
  let invocations = 0;
  let states = 0;

  // Reconstruct each path so sibling actions start with independent state, fields, and timers.
  function* frames(instance, record) {
    const report = record ? [error, warn] : [() => {}, () => {}];
    const inspect = () => resolveTemplate(board, instance.render(), ...report, exercise);
    yield inspect();
    if (exercise) yield* instance.tickTimers(inspect);
  }

  for (let i = 0; i < paths.length; i += 1) {
    const path = paths[i];
    if (invocations + path.length > MAX_INVOCATIONS) break;
    let problem = { start: board.scriptStart, label: 'Component' };

    try {
      const instance = makeInstance();
      for (const action of path) {
        const snapshots = frames(instance, false);
        let snapshot;
        for (let frame = 0; frame <= action.frame; frame += 1) snapshot = snapshots.next();
        const handler = snapshot.value?.get(action.key)?.get(action.id);
        problem = { start: action.start, label: `Handler ${path.map((step) => step.key).join(' → ')}` };
        if (!handler) throw new Error('Handler could not be reached when replaying the interaction');
        invocations += 1;
        instance.invokeHandler(handler);
      }

      let frame = 0;
      for (const handlers of frames(instance, true)) {
        states += 1;
        for (const [key, variants] of handlers) {
          handlerKeys.add(key);
          if (path.length >= 2 || !exercise) continue;
          for (const [id, handler] of variants) {
            if (paths.length > MAX_INVOCATIONS) break;
            paths.push([...path, { key, id, frame, start: handler.start }]);
          }
        }
        frame += 1;
      }
    } catch (exception) {
      error(problem.start, `${problem.label} failed:\n${describeError(exception)}`);
    }
  }

  for (const condition of board.conditions) warn(condition.start, '<sc-if> was never truthy in the explored states');
  return { handlers: handlerKeys.size, states };
}

function main([filename, ...flags]) {
  if (!filename || flags.length > 1 || flags.some((flag) => flag !== '--exercise')) {
    console.error('Usage: node tools/dc-check.js <file> [--exercise]\nFAILED');
    process.exitCode = 1;
    return;
  }

  try {
    const source = fs.readFileSync(filename, 'utf8');
    const lineAt = positionToLine(source);
    const diagnostics = new Map();
    let errors = 0;
    const report = (level) => (offset, message) => {
      const line = lineAt(offset);
      const key = JSON.stringify([line, level, message]);
      if (diagnostics.has(key)) return;
      diagnostics.set(key, { line, level, message });
      if (level === 'ERROR') errors += 1;
    };
    const error = report('ERROR');
    const warn = report('WARN');
    const board = readBoard(source, error);
    let results;
    if (board) {
      checkScript(board.script, board.scriptStart, error, warn);
      if (!errors) {
        try {
          const compiled = compileBoard(board, filename, lineAt);
          results = explore(board, () => makeBoard(compiled, board.props), flags[0] === '--exercise', error, warn);
        } catch (exception) {
          error(board.scriptStart, describeError(exception));
        }
      }
    }

    for (const { line, level, message } of [...diagnostics.values()].sort((a, b) => a.line - b.line)) {
      console.error(`${filename}:${line}: ${level} ${message}`);
    }
    if (errors || !results) {
      console.error('FAILED');
      process.exitCode = 1;
    } else {
      console.log(`OK ${filename}: ${board.holes} holes, ${results.handlers} handlers, ${results.states} states explored`);
    }
  } catch (exception) {
    console.error(`${filename}:1: ERROR ${exception.message}\nFAILED`);
    process.exitCode = 1;
  }
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { VOID_TAGS, positionToLine, readBoard, compileBoard, makeBoard, lookup, renderValue };
