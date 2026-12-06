#!/usr/bin/env node
// Junta los lotes de detalle-src/*.json en js/data-detalle.js.
// Uso: node detalle-src/build.js            (exige las 78 cartas)
//      node detalle-src/build.js --parcial  (acepta que falten, para probar)
'use strict';
const fs = require('fs'), path = require('path');

const dir = __dirname, root = path.join(dir, '..');
const parcial = process.argv.includes('--parcial');
const pad = n => String(n).padStart(2, '0');
const ORDER = [
  ...Array.from({length: 22}, (_, i) => 'm' + pad(i)),
  ...['bastos', 'copas', 'espadas', 'oros'].flatMap(s => Array.from({length: 14}, (_, i) => s + pad(i + 1)))
];
const FIELDS = ['escena', 'derecho', 'invertida', 'amor', 'trabajo', 'espiritual', 'pregunta'];

const all = {};
for (const lote of ['ejemplos', 'mayores-a', 'mayores-b', 'bastos', 'copas', 'espadas', 'oros']) {
  const p = path.join(dir, lote + '.json');
  if (!fs.existsSync(p)) { if (parcial) continue; console.error('Falta detalle-src/' + lote + '.json'); process.exit(1); }
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const [id, v] of Object.entries(d)) {
    if (!ORDER.includes(id)) { console.error(lote + ': id desconocido ' + id); process.exit(1); }
    if (all[id]) { console.error('Carta repetida: ' + id); process.exit(1); }
    all[id] = v;
  }
}
const missing = ORDER.filter(id => !all[id]);
if (missing.length && !parcial) { console.error('Faltan ' + missing.length + ' cartas: ' + missing.join(', ')); process.exit(1); }

const body = ORDER.filter(id => all[id]).map(id => {
  const o = {}; FIELDS.forEach(f => { o[f] = all[id][f]; });
  return '  ' + JSON.stringify(id) + ': ' + JSON.stringify(o, null, 2).replace(/\n/g, '\n  ');
}).join(',\n');
const out = '// Textos ampliados de cada carta: contexto, significado al derecho e invertida, amor, trabajo, espiritual y una pregunta.\n' +
  '// Generado con node detalle-src/build.js a partir de detalle-src/*.json. Claves: los ids de js/app.js (m00 a m21, bastos01 a oros14).\n' +
  'window.DETALLE = {\n' + body + '\n};\n';
fs.writeFileSync(path.join(root, 'js', 'data-detalle.js'), out);
console.log('js/data-detalle.js: ' + Object.keys(all).length + ' cartas, ' + Math.round(Buffer.byteLength(out) / 1024) + ' KB' + (missing.length ? ' (faltan ' + missing.length + ')' : ''));
