'use strict';
// Convierte las pantallas de astrología del lienzo (boards/*.dc.html) en archivos de la app:
//   js/astro-boards.js   plantillas y lógica de cada pantalla
//   css/astro-boards.css el color de fondo de la app en cada pantalla
// Una pantalla puede tener un segundo diseño (boards/*.desktop.html o boards/*.phone.html): solo plantilla
// y estilos, con la lógica del archivo principal. La app elige uno u otro según el ancho de la ventana.
// Uso: node astro-src/build.js

const fs = require('node:fs');
const path = require('node:path');
const { readBoard } = require('./dc-check');

const ROOT = path.join(__dirname, '..');
const BOARDS = [
  { id: 'hoy', file: 'Cielo.dc.html', extra: 'Cielo.phone.html' },
  { id: 'carta', file: 'Carta.dc.html', extra: 'Carta.phone.html' },
  { id: 'vinculos', file: 'Sinastria.dc.html', extra: 'Sinastria.desktop.html' },
  { id: 'biblioteca', file: 'BibliotecaAstro.dc.html', extra: 'BibliotecaAstro.phone.html' },
  { id: 'aprender', file: 'AprenderAstro.dc.html', extra: 'AprenderAstro.desktop.html' }
];
const LINKS = {
  'Mesa.dc.html': '#tarot',
  'Biblioteca.dc.html': '#tarot-biblioteca',
  'Cielo.dc.html': '#astrologia-hoy',
  'Carta.dc.html': '#astrologia-carta',
  'Sinastria.dc.html': '#astrologia-vinculos',
  'BibliotecaAstro.dc.html': '#astrologia-biblioteca',
  'AprenderAstro.dc.html': '#astrologia-aprender'
};
// Archivos subidos al lienzo y su copia en la app.
const BLOBS = {
  '1e49c124e943420bf75b95f4a8bb49f5': 'img/grain.svg',
  '7e340e4e92542f3473dbaa2967a69530': 'img/m00.jpg',
  'df03aeb1a079af1afbeb39b8dd00bf3b': 'img/m01.jpg',
  'b1711080e5edb4bc0c4f6883c60f0a30': 'img/m02.jpg',
  '6a03b320b9432d7e186fed6f86d2c384': 'img/m03.jpg',
  '4c7d311c9f9536276b508c2be13a0b58': 'img/m04.jpg',
  'bd7e5a8ebc85ed8fc4c253a6d7ef7823': 'img/m05.jpg',
  'da570a2621e5b9e8606bd47963336c85': 'img/m06.jpg',
  'fbf552f936f6dbf9bb34c26648e04bd1': 'img/m07.jpg',
  'b10234a78019263a9e1c1afd67385808': 'img/m08.jpg',
  'cff7805d1288fa0e4393f90a2540fc55': 'img/m09.jpg',
  '9dc8aa1859a32f587feb5307c1185669': 'img/m10.jpg',
  '9bd4e2f58b155344bd1eeac6e15a9beb': 'img/m11.jpg',
  '95192c671c9019dd01573eddb74106df': 'img/m12.jpg',
  'fcf720759bde48464aaf0266e8f53082': 'img/m13.jpg',
  '080f083ef297169115136a6ddfdf4f51': 'img/m14.jpg',
  '0f3ca5f37a033c8b2dd4f15442a31f82': 'img/m15.jpg',
  'fc2c35371ccaa653cc9959cac3f19506': 'img/m16.jpg',
  '3bb46d7c8eeee77486f4d1b9415c9ffc': 'img/m17.jpg',
  '2233cfa84281db9f4fdb1ef0a3b87b95': 'img/m18.jpg',
  'f794bd31a6c39d2c87bce1f8d12e75c9': 'img/m19.jpg',
  '9eb70170b31325042458fbda9a660559': 'img/m20.jpg',
  'eb05b821a4afe22109ce1bc2a9c5b571': 'img/m21.jpg'
};

const blobPath = (id) => {
  if (!BLOBS[id]) throw new Error('Archivo del lienzo sin copia en la app: ' + id);
  return BLOBS[id];
};
const fixUrls = (text) => text.replace(/\/_blob\/([0-9a-f]{32})/gi, (_, id) => blobPath(id));
const fixLink = (href) => LINKS[href] || href;
// Los valores literales del lienzo se copian tal cual (la app crea los nodos sin pasar por HTML).
const literal = (value) => fixUrls(value);

function convert(nodes) {
  const out = [];
  for (const node of nodes) {
    const item = convertNode(node);
    if (item === null) continue;
    if (typeof item === 'string' && typeof out[out.length - 1] === 'string') out[out.length - 1] += item;
    else out.push(item);
  }
  return out;
}

function parts(value, holes, wrap) {
  const list = [];
  let cursor = 0;
  for (const hole of holes) {
    list.push(wrap(value.slice(cursor, hole.open)), hole.path);
    cursor = hole.end;
  }
  list.push(wrap(value.slice(cursor)));
  return list;
}

function convertNode(node) {
  if (node.kind === 'comment') return null;
  if (node.name === null) {
    return node.holes.length ? { t: parts(node.value, node.holes, (s) => s) } : node.value;
  }
  if (node.name === 'helmet') return null;
  if (node.name === 'sc-if') return { if: node.attrs.value.holes[0].path, c: convert(node.children) };
  if (node.name === 'sc-for') {
    return { for: node.attrs.list.holes[0].path, as: node.attrs.as.value.trim(), c: convert(node.children) };
  }
  const attrs = [];
  for (const [name, attr] of Object.entries(node.attrs)) {
    if (name.startsWith('hint-')) continue;
    if (/^on[A-Z]/.test(name)) {
      attrs.push([name, { on: name.slice(2).toLowerCase(), w: attr.holes[0].path }]);
    } else if (attr.bare) {
      attrs.push([name, true]);
    } else if (!attr.holes.length) {
      const value = name.toLowerCase() === 'href' ? fixLink(attr.value) : attr.value;
      attrs.push([name, literal(value)]);
    } else if (attr.whole) {
      attrs.push([name, { w: attr.holes[0].path }]);
    } else {
      attrs.push([name, { p: parts(attr.value, attr.holes, literal) }]);
    }
  }
  return { e: node.tagName, a: attrs, c: convert(node.children) };
}

// Cada pantalla vive en su propia raíz aislada (shadow DOM): sus reglas no tocan el tarot y las del tarot no la tocan.
function shadowCss(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '';
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth) {
      if (css[j] === '{') depth += 1;
      else if (css[j] === '}') depth -= 1;
      j += 1;
    }
    const body = css.slice(open + 1, j - 1);
    if (/^@(media|supports)/.test(prelude)) out += prelude + '{' + shadowCss(body) + '}\n';
    else if (prelude.startsWith('@')) out += prelude + '{' + body + '}\n';
    else {
      const selectors = prelude.split(',').map((sel) => sel.trim().replace(/^(html|body)\b/, ':host'));
      out += selectors.join(',') + '{' + body.trim() + '}\n';
    }
    i = j;
  }
  // Las rutas de una hoja incrustada se resuelven desde la página.
  return fixUrls(out);
}

// Plantilla, estilos y medidas de un diseño.
function readLayout(file, source) {
  const error = (offset, message) => { throw new Error(`${file}: ${message} (posición ${offset})`); };
  const board = readBoard(source, error);
  const preview = JSON.parse(source.match(/data-props='([^']*)'/)[1]).$preview;
  const helmetCss = source.match(/<helmet>[\s\S]*?<style>([\s\S]*?)<\/style>[\s\S]*?<\/helmet>/)[1];
  const bodyRule = helmetCss.match(/body\{([^}]*)\}/);
  const bg = bodyRule && (bodyRule[1].match(/background:(#[0-9A-Fa-f]{3,8})/) || [])[1];

  const tpl = convert(board.root.children);
  // Solo la raíz: fuera quedan los espacios sueltos que la rodean.
  const root = tpl.find((n) => typeof n === 'object' && n.e);
  const cls = root.a.find(([name]) => name === 'class');
  if (cls) cls[1] = 'ab-root ' + cls[1]; else root.a.unshift(['class', 'ab-root']);
  const style = (root.a.find(([name]) => name === 'style') || [])[1] || '';
  const ink = (String(style).match(/;color:(#[0-9A-Fa-f]{3,8})/) || [])[1] || '#2A1520';
  // La pantalla se pinta sobre el fondo de la app (el mismo color y el mismo grano que el tarot):
  // así la cabecera y el menú, que son los de la app, no dejan costura.
  const css = ':host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n'
    + '.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n' + shadowCss(helmetCss);
  return {
    script: board.script, bg, ink,
    layout: { w: preview.width, h: preview.height, mobile: preview.width < 600, css, tpl: [root] }
  };
}

// El segundo diseño no trae lógica: se le pone la del archivo principal para leerlo (y comprobarlo) como una pantalla más.
function withLogic(source, script, file) {
  const empty = /(<script type="text\/x-dc" data-dc-script[^>]*>)\s*(<\/script>)/;
  if (!empty.test(source)) throw new Error(file + ': falta el <script type="text/x-dc" data-dc-script data-props=…> vacío');
  return source.replace(empty, (_, open, close) => open + script + close);
}

function buildBoard({ id, file, extra }) {
  const source = fs.readFileSync(path.join(__dirname, 'boards', file), 'utf8');
  const main = readLayout(file, source);
  const layouts = [main.layout];
  if (extra && !fs.existsSync(path.join(__dirname, 'boards', extra))) console.warn('aviso: falta ' + extra + ', ' + id + ' queda con un solo diseño');
  else if (extra) {
    const second = readLayout(extra, withLogic(fs.readFileSync(path.join(__dirname, 'boards', extra), 'utf8'), main.script, extra)).layout;
    if (second.mobile === main.layout.mobile) throw new Error(extra + ': debe ser de otro tamaño que ' + file + ' (uno de móvil y otro de escritorio)');
    layouts.push(second);
  }
  const { bg, ink } = main;

  let script = main.script;
  const start = script.indexOf('static makeAstroEngine() {');
  const endMarker = '    return makeAstro();\n  }';
  const end = script.indexOf(endMarker, start);
  if (start < 0 || end < 0) throw new Error(file + ': no encuentro el motor incrustado');
  script = script.slice(0, start) + 'static makeAstroEngine() { return makeAstro(); }' + script.slice(end + endMarker.length);
  script = script.replace(/'\/_blob\/' \+ /g, "'' + ").replace(/'([0-9a-f]{32})'/g, (m, blob) => (BLOBS[blob] ? `'${BLOBS[blob]}'` : m));
  if (/_blob/.test(script)) throw new Error(file + ': quedan rutas /_blob/ en la lógica');

  const meta = { id, bg, ink, layouts };
  const js = `ASTRO_BOARDS[${JSON.stringify(id)}] = (function () {\n${script.trim()}\nreturn Object.assign(${JSON.stringify(meta)}, {\n  Logic: Component\n});\n})();\n`;
  return { js, css: `body[data-view=astro][data-astro=${id}]{--bg:${bg};--ink:${ink}}` };
}

// Para comprobar el segundo diseño con dc-check: node astro-src/build.js --check <id> > archivo.dc.html
if (process.argv[2] === '--check') {
  const entry = BOARDS.find((b) => b.id === process.argv[3] && b.extra);
  if (!entry) throw new Error('Pantalla sin segundo diseño: ' + process.argv[3]);
  const source = fs.readFileSync(path.join(__dirname, 'boards', entry.file), 'utf8');
  const extra = fs.readFileSync(path.join(__dirname, 'boards', entry.extra), 'utf8');
  process.stdout.write(withLogic(extra, readLayout(entry.file, source).script, entry.extra));
  process.exit(0);
}

const built = BOARDS.map(buildBoard);
const header = '/* Generado por astro-src/build.js a partir de las pantallas del lienzo. No editar a mano. */\n';
fs.writeFileSync(path.join(ROOT, 'js/astro-boards.js'), header + 'window.ASTRO_BOARDS = {};\n' + built.map((b) => b.js).join('\n'));
fs.writeFileSync(path.join(ROOT, 'css/astro-boards.css'), header + built.map((b) => b.css).join('\n'));
console.log('ok', BOARDS.map((b) => b.id).join(', '));
