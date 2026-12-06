#!/usr/bin/env node
// Junta los lotes de vinculos-src/*.json en js/data-vinculos.js.
// Uso: node vinculos-src/build.js            (exige todos los textos)
//      node vinculos-src/build.js --parcial  (acepta que falten, para probar)
'use strict';
const fs = require('fs'), path = require('path');
const L = require('./lotes');

const dir = __dirname, root = path.join(dir, '..');
const parcial = process.argv.includes('--parcial');
const kinds = { pares: {}, signos: {}, casas: {}, compuesta: {}, compsignos: {} };

function add(kind, obj, lote) {
  for (const [k, v] of Object.entries(obj || {})) {
    if (kinds[kind][k]) { console.error('Clave repetida en ' + lote + ': ' + kind + ' ' + k); process.exit(1); }
    kinds[kind][k] = v;
  }
}
for (const lote of Object.keys(L.LOTES)) {
  const p = path.join(dir, lote + '.json');
  if (!fs.existsSync(p)) { if (parcial) continue; console.error('Falta vinculos-src/' + lote + '.json'); process.exit(1); }
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (lote === 'ejemplos') Object.keys(kinds).forEach(kind => add(kind, d[kind], lote));
  else add(L.LOTES[lote].kind, d, lote);
}

const expected = { pares: L.TODOS_PARES, signos: L.porSigno(L.PLANETAS), casas: L.porCasa(L.PLANETAS), compuesta: L.porCasa(L.PLANETAS), compsignos: L.porSigno(L.PLANETAS) };
const missing = Object.entries(expected).flatMap(([kind, keys]) => keys.filter(k => !kinds[kind][k]).map(k => kind + ' ' + k));
if (missing.length && !parcial) { console.error('Faltan ' + missing.length + ' textos: ' + missing.slice(0, 20).join(', ') + (missing.length > 20 ? '…' : '')); process.exit(1); }

// Signos por planeta y casas como listas de 12 (la casa 1 es la posición 0).
const out = { pares: {}, signos: {}, casas: {}, compuesta: {}, compsignos: {} };
L.TODOS_PARES.forEach(k => { if (kinds.pares[k]) out.pares[k] = kinds.pares[k]; });
L.PLANETAS.forEach(p => {
  out.signos[p] = Object.fromEntries(L.SIGNOS.filter(s => kinds.signos[p + '.' + s]).map(s => [s, kinds.signos[p + '.' + s]]));
  out.compsignos[p] = Object.fromEntries(L.SIGNOS.filter(s => kinds.compsignos[p + '.' + s]).map(s => [s, kinds.compsignos[p + '.' + s]]));
  out.casas[p] = Array.from({ length: 12 }, (_, i) => kinds.casas[p + '.' + (i + 1)] || '');
  out.compuesta[p] = Array.from({ length: 12 }, (_, i) => kinds.compuesta[p + '.' + (i + 1)] || '');
});

const js = '// Textos de Vínculos: aspectos entre las dos personas, planetas en signos, casas de la otra persona y planetas de la carta compuesta por casa y por signo.\n' +
  '// Generado con node vinculos-src/build.js a partir de vinculos-src/*.json. No editar a mano.\n' +
  'window.VINCULOS = ' + JSON.stringify(out) + ';\n';
fs.writeFileSync(path.join(root, 'js', 'data-vinculos.js'), js);
const count = Object.values(kinds).reduce((s, o) => s + Object.keys(o).length, 0);
console.log('js/data-vinculos.js: ' + count + ' textos, ' + Math.round(Buffer.byteLength(js) / 1024) + ' KB' + (missing.length ? ' (faltan ' + missing.length + ')' : ''));
