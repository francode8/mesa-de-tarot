#!/usr/bin/env node
// Comprueba un lote de textos ampliados de las cartas.
// Uso: node detalle-src/check.js detalle-src/<lote>.json
'use strict';
const fs = require('fs'), path = require('path');

const pad = n => String(n).padStart(2, '0');
const range = (p, a, b) => Array.from({length: b - a + 1}, (_, i) => p + pad(a + i));
const LOTES = {
  ejemplos: ['m00', 'espadas03'],
  'mayores-a': range('m', 1, 10),
  'mayores-b': range('m', 11, 21),
  bastos: range('bastos', 1, 14),
  copas: range('copas', 1, 14),
  espadas: range('espadas', 1, 14).filter(id => id !== 'espadas03'),
  oros: range('oros', 1, 14)
};

const file = process.argv[2];
if (!file) { console.error('Uso: node detalle-src/check.js detalle-src/<lote>.json'); process.exit(2); }
const lote = path.basename(file, '.json');
const ids = LOTES[lote];
if (!ids) { console.error('Lote desconocido: ' + lote + '. Lotes: ' + Object.keys(LOTES).join(', ')); process.exit(2); }

let data;
try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
catch (e) { console.error('El archivo no es JSON válido: ' + e.message); process.exit(1); }

const errs = [];
const words = s => s.trim().split(/\s+/).filter(Boolean).length;
const isStr = s => typeof s === 'string' && s.trim().length > 0;
const FIELDS = ['escena', 'derecho', 'invertida', 'amor', 'trabajo', 'espiritual', 'pregunta'];
const L = '\\p{L}';
const word = src => new RegExp('(?<!' + L + ')(?:' + src + ')(?!' + L + ')', 'iu');

const BAN = [
  [/[—–]/u, 'guion largo o medio (usa comas, dos puntos o punto)'],
  [/…|\.\.\./u, 'puntos suspensivos'],
  [/[!¡]/u, 'signo de exclamación'],
  [/["“”]/u, 'comillas rectas o inglesas (usa «»)'],
  [/[*#_`]/u, 'marcas de markdown'],
  [word('usted|ustedes'), 'usted (tutea)'],
  [word('vosotros|vosotras|vuestro|vuestra|vuestros|vuestras|os'), 'vosotros (usa tú)'],
  [/en definitiva|cabe destacar|es importante|en resumen|en conclusión|sumérgete|tapiz|no es casualidad|empoder/iu, 'muletilla de texto generado'],
  [word('tú mismo|tú misma|ti mismo|ti misma|preparado|preparada|dispuesto a|dispuesta a|listo para|lista para'), 'marca el género de quien lee (reformula)']
];
const START_BAN = /^(en el amor|en el trabajo|en lo laboral|en lo espiritual|en el plano|al derecho|invertida|al revés|del derecho)/iu;
const LIMITS = [
  [/invit/giu, 1, '«invita»'],
  [/esta carta/giu, 2, '«esta carta»'],
  [/energía/giu, 3, '«energía»'],
  [/(?<!\p{L})no (es|son|se trata de|significa|habla de)(?!\p{L})[^.;:]{0,90}(?<!\p{L})sino(?!\p{L})/giu, 1, 'la estructura «no es X, sino Y»']
];

// Nombre de cada carta sin artículo, para comprobar que el significado se dice al principio.
const vm = require('vm');
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'data-mayores.js'), 'utf8'), ctx);
const NAMES = {};
ctx.window.MAYORES.forEach(m => { NAMES['m' + pad(m.n)] = m.name.replace(/^(El|La|Los|Las) /, ''); });
const NUM_ES = ['As', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Sota', 'Caballero', 'Reina', 'Rey'];
const PALOS = {bastos: 'Bastos', copas: 'Copas', espadas: 'Espadas', oros: 'Oros'};
Object.keys(PALOS).forEach(s => NUM_ES.forEach((n, i) => { NAMES[s + pad(i + 1)] = n + ' de ' + PALOS[s]; }));
const firstTwo = t => t.split(/(?<=[.?:;])\s+/).slice(0, 2).join(' ').toLowerCase();

const extra = Object.keys(data).filter(k => !ids.includes(k));
if (extra.length) errs.push('Ids que no son de este lote: ' + extra.join(', '));
const missing = ids.filter(k => !(k in data));
if (missing.length) errs.push('Faltan: ' + missing.join(', '));

const starts = {};
const stats = {escena: [], derecho: [], invertida: [], aspectos: [], pregunta: []};

for (const id of ids) {
  const d = data[id];
  if (!d) continue;
  const at = f => id + '.' + f;
  if (typeof d !== 'object' || Array.isArray(d)) { errs.push(id + ': tiene que ser un objeto'); continue; }
  const sobra = Object.keys(d).filter(k => !FIELDS.includes(k));
  if (sobra.length) errs.push(id + ': campos de más: ' + sobra.join(', '));
  FIELDS.forEach(f => { if (!(f in d)) errs.push(id + ': falta el campo ' + f); });

  // Forma y extensión
  if (isStr(d.escena)) {
    const w = words(d.escena); stats.escena.push(w);
    if (w < 90 || w > 145) errs.push(at('escena') + ': ' + w + ' palabras (tienen que ser 90–145)');
  } else errs.push(at('escena') + ': tiene que ser un texto');

  const paras = (f, min, max, tmin, tmax) => {
    const a = d[f];
    if (!Array.isArray(a) || a.length < min || a.length > max || !a.every(isStr)) {
      errs.push(at(f) + ': tiene que ser una lista de ' + (min === max ? min : min + ' o ' + max) + ' párrafos'); return;
    }
    const t = a.reduce((s, p) => s + words(p), 0); stats[f].push(t);
    if (t < tmin || t > tmax) errs.push(at(f) + ': ' + t + ' palabras en total (tienen que ser ' + tmin + '–' + tmax + ')');
    a.forEach((p, i) => { const w = words(p); if (w < 45) errs.push(at(f) + '[' + i + ']: párrafo demasiado corto (' + w + ' palabras, mínimo 45)'); });
  };
  paras('derecho', 2, 2, 150, 225);
  paras('invertida', 1, 2, 105, 175);

  ['amor', 'trabajo', 'espiritual'].forEach(f => {
    const a = d[f];
    if (!Array.isArray(a) || a.length !== 2 || !a.every(isStr)) { errs.push(at(f) + ': tiene que ser [al derecho, invertida]'); return; }
    a.forEach((p, i) => { const w = words(p); stats.aspectos.push(w); if (w < 28 || w > 70) errs.push(at(f) + '[' + i + ']: ' + w + ' palabras (tienen que ser 28–70)'); });
  });

  if (isStr(d.pregunta)) {
    const q = d.pregunta.trim(), w = words(q); stats.pregunta.push(w);
    if (!q.startsWith('¿') || !q.endsWith('?')) errs.push(at('pregunta') + ': tiene que empezar por ¿ y terminar en ?');
    if (w < 6 || w > 30) errs.push(at('pregunta') + ': ' + w + ' palabras (tienen que ser 6–30)');
  } else errs.push(at('pregunta') + ': tiene que ser un texto');

  // El significado va primero: la carta se nombra en las dos primeras frases.
  const nm = (NAMES[id] || '').toLowerCase();
  if (Array.isArray(d.derecho) && isStr(d.derecho[0]) && !firstTwo(d.derecho[0]).includes(nm))
    errs.push(at('derecho') + '[0]: nombra «' + NAMES[id] + '» y di qué significa en las dos primeras frases');
  if (Array.isArray(d.invertida) && isStr(d.invertida[0])) {
    const f2 = firstTwo(d.invertida[0]);
    if (!f2.includes(nm) && !/invertid/.test(f2)) errs.push(at('invertida') + '[0]: di qué significa la carta invertida en las dos primeras frases (nombrándola o diciendo «invertida»)');
  }

  // Estilo
  const all = [];
  FIELDS.forEach(f => { const v = d[f]; if (typeof v === 'string') all.push([f, v]); else if (Array.isArray(v)) v.forEach((p, i) => all.push([f + '[' + i + ']', p])); });
  all.forEach(([f, t]) => {
    if (typeof t !== 'string') return;
    BAN.forEach(([re, why]) => { const m = t.match(re); if (m) errs.push(at(f) + ': ' + why + ' («' + m[0] + '»)'); });
    if (f !== 'escena' && f !== 'pregunta' && START_BAN.test(t.trim())) errs.push(at(f) + ': no empieces con «' + t.trim().split(/[\s,]+/).slice(0, 3).join(' ') + '»; el título de la sección ya lo dice');
    if (/\s{2,}|^\s|\s$/.test(t)) errs.push(at(f) + ': espacios de más');
  });
  const joined = all.map(x => x[1]).filter(t => typeof t === 'string').join('\n');
  LIMITS.forEach(([re, max, why]) => { const n = (joined.match(re) || []).length; if (n > max) errs.push(id + ': ' + why + ' aparece ' + n + ' veces (máximo ' + max + ' por carta)'); });

  // Comienzos repetidos entre cartas del lote
  all.forEach(([f, t]) => {
    if (typeof t !== 'string') return;
    const k = f + '|' + t.trim().toLowerCase().replace(/[^\p{L}\s]/gu, '').split(/\s+/).slice(0, 3).join(' ');
    (starts[k] = starts[k] || []).push(id);
  });
}
Object.entries(starts).forEach(([k, list]) => {
  if (list.length > 3) { const [f, w] = k.split('|'); errs.push('El campo ' + f + ' empieza igual («' + w + '») en ' + list.length + ' cartas: ' + list.join(', ') + '. Varía los comienzos (máximo 3 por lote).'); }
});

const avg = a => a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length) : 0;
if (errs.length) {
  console.log(errs.length + ' problemas:');
  errs.slice(0, 120).forEach(e => console.log(' - ' + e));
  if (errs.length > 120) console.log(' … y ' + (errs.length - 120) + ' más');
  process.exit(1);
}
console.log('OK: ' + ids.length + ' cartas. Media de palabras: escena ' + avg(stats.escena) + ', derecho ' + avg(stats.derecho) + ', invertida ' + avg(stats.invertida) + ', aspectos ' + avg(stats.aspectos) + ', pregunta ' + avg(stats.pregunta) + '.');
