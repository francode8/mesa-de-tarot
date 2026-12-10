// Calibra los porcentajes de Vínculos («Afinidad por área» y «Tipo de vínculo»).
// Calcula el puntaje crudo de cada área y tipo en muchas parejas al azar y escribe la media y la dispersión
// que van en _areaScale y _bondScale (astro-src/boards/Sinastria.dc.html). Hay que volver a correrlo
// si cambian las reglas de puntaje. Antes: node astro-src/build.js
//   node astro-src/calibrar-afinidad.js [parejas]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
const N = Number(process.argv[2] || 4000);

const context = { console, Math, Date, JSON, Object, Array, Set, Map, Number, String, Boolean, RegExp, Error, Intl };
context.window = context;
vm.createContext(context);
vm.runInContext('class DCLogic { constructor(props) { this.props = props || {}; this.state = {}; } setState(u) { const p = typeof u === "function" ? u.call(this, this.state, this.props) : u; if (p) this.state = Object.assign({}, this.state, p); } }', context);
for (const file of ['js/data-ciudades.js', 'js/data-asteroides.js', 'js/astro-engine.js', 'js/data-vinculos.js', 'js/astro-boards.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
}
const board = new context.ASTRO_BOARDS.vinculos.Logic({ layout: 'phone' });
const cityIds = [...board._cities.keys()];

// Siempre la misma muestra, para que los números no cambien de una corrida a otra.
let seed = 20261210;
const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pad = n => String(n).padStart(2, '0');
const person = name => {
  const day = new Date(Date.UTC(1940 + Math.floor(rand() * 66), 0, 1) + Math.floor(rand() * 365) * 86400000);
  return {
    name, dateStr: day.getUTCFullYear() + '-' + pad(day.getUTCMonth() + 1) + '-' + pad(day.getUTCDate()),
    timeStr: pad(Math.floor(rand() * 24)) + ':' + pad(Math.floor(rand() * 60)),
    cityId: cityIds[Math.floor(rand() * cityIds.length)], noTime: rand() < .2
  };
};

const raw = {};
for (let i = 0; i < N; i++) {
  board.state = { a: person('Ana'), b: person('Beto'), mode: 'sin' };
  board.renderVals();
  for (const [kind, list] of [['area', board._data.areas], ['bond', board._data.bonds]]) {
    for (const item of list) (raw[kind + '.' + item.id] = raw[kind + '.' + item.id] || []).push(item.raw);
  }
}
const scale = prefix => Object.keys(raw).filter(key => key.startsWith(prefix)).map(key => {
  const values = raw[key];
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  const spread = Math.sqrt(values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length);
  return key.slice(prefix.length) + ': [' + Number(mean.toFixed(2)) + ', ' + Number(spread.toFixed(2)) + ']';
}).join(', ');
console.log(N + ' parejas al azar, nacidas entre 1940 y 2005 (una de cada cinco sin hora).');
console.log('this._areaScale = { ' + scale('area.') + ' };');
console.log('this._bondScale = { ' + scale('bond.') + ' };');
