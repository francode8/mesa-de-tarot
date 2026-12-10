/* Astrología dentro de la Mesa de Tarot.
   Cada pantalla del lienzo llega como una plantilla (huecos {{ }}, sc-if y sc-for) y una clase con su lógica
   (js/astro-boards.js, generado por astro-src/build.js). Este archivo las pinta, las mantiene al día
   y las conecta con la navegación de la app. */
(function () {
'use strict';

const SVG = 'http://www.w3.org/2000/svg';
const XLINK = 'http://www.w3.org/1999/xlink';
const BOOL = new Set(['disabled', 'hidden', 'checked', 'selected', 'readonly', 'required', 'multiple', 'open']);
const str = (v) => (v == null ? '' : String(v));
const SECTIONS = ['hoy', 'carta', 'vinculos', 'biblioteca', 'aprender'];
// Desde este ancho, una pantalla con diseño de escritorio lo usa; por debajo, el del móvil.
const DESKTOP_MIN = 1000;

class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(update, done) {
    const patch = typeof update === 'function' ? update.call(this, this.state, this.props) : update;
    if (patch) this.state = Object.assign({}, this.state, patch);
    if (this.__host) this.__host.schedule(done && (() => done.call(this)));
    else if (done) done.call(this);
  }
  forceUpdate(done) { if (this.__host) this.__host.schedule(done && (() => done.call(this))); }
}
window.DCLogic = DCLogic;

/* Datos de la astrología que se guardan entre visitas (la carta natal y las personas de Vínculos).
   localStorage puede no existir (p. ej. en un marco aislado): entonces quedan en memoria. */
const remembered = {};
window.AstroStore = {
  get(key) {
    if (key in remembered) return remembered[key];
    try {
      const raw = localStorage.getItem('tarot.astro.' + key);
      if (raw != null) return (remembered[key] = JSON.parse(raw));
    } catch (e) { /* sin almacén */ }
    return undefined;
  },
  set(key, value) {
    remembered[key] = value;
    try { localStorage.setItem('tarot.astro.' + key, JSON.stringify(value)); } catch (e) { /* solo en memoria */ }
  }
};

function lookup(path, scopes) {
  if (path === 'true') return true;
  if (path === 'false') return false;
  if (/^-?\d/.test(path)) return Number(path);
  const keys = path.split('.');
  for (let i = scopes.length - 1; i >= 0; i -= 1) {
    const scope = scopes[i];
    if (!scope || !Object.prototype.hasOwnProperty.call(scope, keys[0])) continue;
    let value = scope[keys[0]];
    for (let k = 1; k < keys.length && value != null; k += 1) value = value[keys[k]];
    return value;
  }
  return undefined;
}

function fill(list, scopes) {
  let out = '';
  for (let i = 0; i < list.length; i += 1) out += i % 2 ? str(lookup(list[i], scopes)) : list[i];
  return out;
}

/* Construye los nodos directamente (sin pasar por HTML), igual que el lienzo:
   así un <div> dentro de un <p> o una lista dentro de un <select> quedan tal cual. */
function build(nodes, scopes, handlers, parent, inSvg) {
  for (const n of nodes) {
    if (typeof n === 'string') { parent.appendChild(document.createTextNode(n)); continue; }
    if (n.t) { parent.appendChild(document.createTextNode(fill(n.t, scopes))); continue; }
    if ('if' in n) { if (lookup(n.if, scopes)) build(n.c, scopes, handlers, parent, inSvg); continue; }
    if ('for' in n) {
      const list = lookup(n.for, scopes);
      if (Array.isArray(list)) {
        for (let i = 0; i < list.length; i += 1) {
          scopes.push({ [n.as]: list[i], $index: i });
          build(n.c, scopes, handlers, parent, inSvg);
          scopes.pop();
        }
      }
      continue;
    }
    const lower = n.e.toLowerCase();
    const svg = inSvg || lower === 'svg';
    const el = svg ? document.createElementNS(SVG, n.e) : document.createElement(n.e);
    for (const [name, v] of n.a) {
      let value;
      if (v === true) value = '';
      else if (typeof v === 'string') value = v;
      else if (v.on) {
        const fn = lookup(v.w, scopes);
        if (typeof fn === 'function') el.setAttribute('data-on-' + v.on, String(handlers.push(fn) - 1));
        continue;
      } else if ('w' in v) {
        const raw = lookup(v.w, scopes);
        if (BOOL.has(name.toLowerCase())) { if (!raw) continue; value = ''; }
        else { if (raw == null) continue; value = String(raw); }
      } else value = fill(v.p, scopes);
      if (name.startsWith('xlink:')) el.setAttributeNS(XLINK, name, value);
      else el.setAttribute(name, value);
    }
    build(n.c, scopes, handlers, el, svg && lower !== 'foreignobject');
    // Un <select> nuevo (por ejemplo, el que aparece al cambiar de modo) muestra su valor y no la primera opción.
    if (lower === 'select') syncSelect(el);
    parent.appendChild(el);
  }
}

/* ---------- Actualizar el DOM sin rehacerlo: conserva foco, arrastres y transiciones ---------- */
// Un nodo con otro id o con otra key (como en el lienzo) se crea de nuevo: así su animación de entrada se repite.
function same(a, b) {
  if (a.nodeType !== b.nodeType) return false;
  if (a.nodeType !== 1) return true;
  return a.nodeName === b.nodeName && a.getAttribute('id') === b.getAttribute('id')
    && a.getAttribute('key') === b.getAttribute('key');
}

function morphChildren(from, to) {
  let f = from.firstChild;
  let t = to.firstChild;
  while (t) {
    const nextT = t.nextSibling;
    if (f && same(f, t)) {
      if (f.nodeType === 1) morphElement(f, t);
      else if (f.nodeValue !== t.nodeValue) f.nodeValue = t.nodeValue;
      f = f.nextSibling;
    } else if (f) {
      const nextF = f.nextSibling;
      from.replaceChild(t, f);
      f = nextF;
    } else {
      from.appendChild(t);
    }
    t = nextT;
  }
  while (f) {
    const nextF = f.nextSibling;
    from.removeChild(f);
    f = nextF;
  }
}

function morphElement(f, t) {
  const fa = f.attributes;
  for (let i = fa.length - 1; i >= 0; i -= 1) {
    const name = fa[i].name;
    // Un <details> abierto o cerrado por la persona se queda como lo dejó.
    if (name === 'open' && f.tagName === 'DETAILS') continue;
    if (!t.hasAttribute(name)) f.removeAttribute(name);
  }
  const ta = t.attributes;
  for (let i = 0; i < ta.length; i += 1) {
    const { name, value } = ta[i];
    if (f.getAttribute(name) === value) continue;
    f.setAttribute(name, value);
    if (name === 'value' && (f.tagName === 'INPUT' || f.tagName === 'TEXTAREA') && f.value !== value) f.value = value;
  }
  if (f.tagName === 'INPUT' && (f.type === 'checkbox' || f.type === 'radio')) f.checked = t.hasAttribute('checked');
  morphChildren(f, t);
  if (f.tagName === 'SELECT') syncSelect(f);
}

// Campos que se escriben (texto, fecha, hora…): su onChange sigue al evento input, como en React.
function isTyped(el) {
  if (el.tagName === 'TEXTAREA') return true;
  return el.tagName === 'INPUT' && !/^(checkbox|radio|file|button|submit|reset|image)$/i.test(el.type);
}

function syncSelect(select) {
  const value = select.getAttribute('value');
  if (value != null && select.value !== value) select.value = value;
}

/* ---------- Una pantalla montada ---------- */
// Una pantalla puede traer dos diseños (móvil y escritorio) con la misma lógica y el mismo estado.
function pickLayout(def, width) {
  const phone = def.layouts.find((layout) => layout.mobile);
  const desktop = def.layouts.find((layout) => !layout.mobile);
  if (phone && desktop) return width >= DESKTOP_MIN ? desktop : phone;
  return def.layouts[0];
}

class Board {
  constructor(def) {
    this.def = def;
    this.el = document.createElement('div');
    this.el.className = 'ab-host ab-' + def.id;
    // Raíz aislada: los estilos del tarot no entran y los de la pantalla no salen.
    this.root = this.el.attachShadow({ mode: 'open' });
    this.style = document.createElement('style');
    this.frame = document.createElement('div');
    this.root.append(this.style, this.frame);
    this.layout = null;
    this.handlers = [];
    this.queue = [];
    this.pending = false;
    this.mounted = false;
    this.typed = new WeakMap();
    this.logic = new def.Logic({});
    this.logic.__host = this;
    // Como en el lienzo, onFocus y onBlur también llegan desde los hijos (focusin y focusout sí suben).
    const events = { click: 'click', input: 'input', change: 'change', keydown: 'keydown', mousedown: 'mousedown', focusin: 'focus', focusout: 'blur' };
    for (const [domType, type] of Object.entries(events)) {
      this.root.addEventListener(domType, (event) => this.dispatch(type, event));
    }
  }

  dispatch(type, event) {
    let el = event.target;
    // Un clic o una pulsación sobre el texto de un botón cuentan para el botón.
    if (type === 'click' || type === 'mousedown') el = el.closest ? el.closest('[data-on-' + type + ']') : null;
    if (!el || !el.getAttribute || !this.root.contains(el)) return;
    // Como en el lienzo, onChange de un campo de texto, fecha u hora llega con cada cambio y no
    // solo al pulsar Intro o salir del campo: la carta se redibuja mientras escribes. El «change»
    // del navegador que cierra la edición no repite el aviso si el valor ya se había mandado.
    if ((type === 'input' || type === 'change') && isTyped(el)) {
      if (type === 'input') {
        this.call('input', el, event);
        this.typed.set(el, el.value);
        this.call('change', el, event);
      } else {
        const sent = this.typed.get(el);
        this.typed.delete(el);
        if (sent !== el.value) this.call('change', el, event);
      }
      return;
    }
    this.call(type, el, event);
  }

  call(type, el, event) {
    const id = el.getAttribute('data-on-' + type);
    if (id == null) return;
    const fn = this.handlers[Number(id)];
    if (typeof fn !== 'function') return;
    fn({
      type, target: el, currentTarget: el, nativeEvent: event, key: event.key,
      preventDefault: () => event.preventDefault(),
      stopPropagation: () => event.stopPropagation()
    });
  }

  schedule(done) {
    if (done) this.queue.push(done);
    if (this.pending) return;
    this.pending = true;
    // Se pinta en cuanto termina el gesto o el temporizador que cambió el estado (varios cambios seguidos se juntan).
    queueMicrotask(() => this.flush());
  }

  flush() {
    this.pending = false;
    if (this.mounted) this.update();
    const queue = this.queue;
    this.queue = [];
    queue.forEach((done) => done());
  }

  // Cambia de diseño: otra plantilla y otros estilos, la misma lógica (lo elegido se conserva).
  setLayout(layout) {
    if (this.layout === layout) return;
    this.layout = layout;
    this.style.textContent = layout.css;
    this.frame.textContent = '';
    this.logic.props = Object.assign({}, this.logic.props, { layout: layout.mobile ? 'phone' : 'desktop' });
    if (this.mounted) this.update();
  }

  update() {
    const handlers = [];
    const next = document.createDocumentFragment();
    build(this.layout.tpl, [this.logic.renderVals()], handlers, next, false);
    this.handlers = handlers;
    if (!this.frame.firstChild) {
      this.frame.appendChild(next);
      this.frame.querySelectorAll('select[value]').forEach(syncSelect);
    } else {
      morphChildren(this.frame, next);
    }
    // Un <textarea> nuevo no toma su valor del atributo: se lo damos aquí (sin tocar el que se está escribiendo).
    this.frame.querySelectorAll('textarea[value]').forEach((field) => {
      const value = field.getAttribute('value');
      if (field.value !== value && document.activeElement !== field && (!field.getRootNode || field.getRootNode().activeElement !== field)) field.value = value;
    });
  }

  mount(stage, layout) {
    this.setLayout(layout);
    stage.appendChild(this.el);
    this.mounted = true;
    this.update();
    if (typeof this.logic.componentDidMount === 'function') this.logic.componentDidMount();
  }

  unmount() {
    if (!this.mounted) return;
    if (typeof this.logic.componentWillUnmount === 'function') this.logic.componentWillUnmount();
    this.mounted = false;
    this.el.remove();
  }
}

/* ---------- Navegación ---------- */
// La cabecera y el menú son los de la app: aquí solo se marca la pestaña y el mundo activos.
const boards = {};
let active = null;
// Al cambiar de mundo se vuelve a la última sección que viste en él.
let lastAstro = 'hoy';
let lastTarot = 'mesa';
const stage = () => document.getElementById('astroStage');

function mark(button, on) {
  button.classList.toggle('active', on);
  if (on) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
}

function markTabs(id) {
  document.querySelectorAll('nav.tabs [data-astro-open]').forEach((button) => mark(button, button.dataset.astroOpen === id));
}

function markWorld(astro) {
  document.querySelectorAll('nav.worlds [data-view]').forEach((button) => mark(button, !astro));
  document.querySelectorAll('nav.worlds [data-astro-open]').forEach((button) => mark(button, astro));
  // La marca dice en qué mundo estás (el nombre cambia en astro.css) y lleva a su inicio.
  const brand = document.querySelector('.brand');
  if (brand) brand.setAttribute('aria-label', astro ? 'Astrología, ir a Hoy' : 'Mesa de Tarot, ir a la mesa');
}

function fit() {
  if (!active) return;
  const width = stage().clientWidth;
  active.setLayout(pickLayout(active.def, width));
  const { w, mobile } = active.layout;
  // El diseño del móvil llena el ancho del teléfono; en pantallas más anchas va a su tamaño, centrado.
  const zoom = mobile ? (width < 700 ? width / w : 1) : Math.min(1, width / w);
  active.el.style.zoom = String(Math.max(0.2, zoom));
}

function open(id) {
  if (!SECTIONS.includes(id)) id = 'hoy';
  const def = window.ASTRO_BOARDS && window.ASTRO_BOARDS[id];
  if (!def) return;
  if (document.body.dataset.view !== 'astro') window.showView('astro');
  document.body.dataset.astro = id;
  lastAstro = id;
  markTabs(id);
  markWorld(true);
  if (!active || active.def.id !== id) {
    if (active) active.unmount();
    active = boards[id] || (boards[id] = new Board(def));
    active.mount(stage(), pickLayout(def, stage().clientWidth));
    document.getElementById('main').scrollTop = 0;
  }
  fit();
  const title = { hoy: 'Hoy', carta: 'Carta natal', vinculos: 'Vínculos', biblioteca: 'Biblioteca', aprender: 'Aprender' }[id];
  document.title = title + ' · Astrología · Mesa de Tarot';
}

function leave() {
  if (active) { active.unmount(); active = null; }
  delete document.body.dataset.astro;
  markWorld(false);
  document.title = 'Mesa de Tarot';
  if (/^#astrologia/.test(location.hash)) clearHash();
}

// Quita la ruta de la dirección sin recargar (algunos marcos no lo permiten: entonces se queda).
function clearHash() {
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* sin cambios */ }
}

// Rutas: #astrologia, #astrologia-carta…, #tarot y #tarot-biblioteca (claude.ai solo pasa #nombre con guiones).
function route() {
  const hash = location.hash;
  const astro = hash.match(/^#astrologia(?:-([a-z]+))?$/);
  if (astro) { open(astro[1] || 'hoy'); return; }
  const tarot = hash.match(/^#tarot(?:-([a-z]+))?$/);
  if (tarot) {
    window.showView(tarot[1] || 'mesa');
    clearHash();
  }
}

function init() {
  if (!window.ASTRO_BOARDS || typeof window.showView !== 'function') return;
  document.querySelectorAll('[data-astro-open]').forEach((button) => {
    button.addEventListener('click', () => {
      // El botón «Astrología» de la cabecera lleva a la última sección abierta; las pestañas, a la suya.
      const id = button.closest('nav.worlds') ? lastAstro : button.dataset.astroOpen;
      const hash = '#astrologia-' + id;
      if (location.hash === hash) open(id); else location.hash = hash;
    });
  });
  // Y el botón «Tarot», a la última sección del tarot.
  document.querySelectorAll('nav.worlds [data-view]').forEach((button) => {
    button.onclick = () => window.showView(lastTarot);
  });
  // La marca lleva al inicio del mundo en el que estás: la mesa del tarot o Hoy.
  const brand = document.querySelector('.brand');
  if (brand) brand.onclick = () => {
    if (document.body.dataset.view !== 'astro') { window.showView('mesa'); return; }
    if (location.hash === '#astrologia-hoy') open('hoy'); else location.hash = '#astrologia-hoy';
    document.getElementById('main').scrollTop = 0;
  };
  // Al volver al tarot desde sus propias pestañas, la astrología se pausa.
  new MutationObserver(() => {
    const view = document.body.dataset.view;
    if (view !== 'astro') {
      lastTarot = view || 'mesa';
      if (active) leave();
    }
  }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', fit);
  // Si la página abre directamente en la astrología, sin el fundido desde el color del tarot.
  document.body.classList.add('astro-boot');
  route();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('astro-boot')));
}

window.Astro = { open, leave };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
