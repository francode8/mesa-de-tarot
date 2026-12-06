#!/usr/bin/env node
// Comprueba un lote de textos de Vínculos (sinastría y carta compuesta).
// Uso: node vinculos-src/check.js vinculos-src/<lote>.json
'use strict';
const fs = require('fs'), path = require('path');
const L = require('./lotes');

const file = process.argv[2];
if (!file) { console.error('Uso: node vinculos-src/check.js vinculos-src/<lote>.json'); process.exit(2); }
const lote = path.basename(file, '.json');
if (!L.LOTES[lote]) { console.error('Lote desconocido: ' + lote + '. Lotes: ' + Object.keys(L.LOTES).join(', ')); process.exit(2); }

let data;
try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
catch (e) { console.error('El archivo no es JSON válido: ' + e.message); process.exit(1); }

const errs = [];
const words = s => s.trim().split(/\s+/).filter(Boolean).length;
const isStr = s => typeof s === 'string' && s.trim().length > 0;
const LET = '\\p{L}';
const word = src => new RegExp('(?<!' + LET + ')(?:' + src + ')(?!' + LET + ')', 'iu');
const firstTwo = t => t.split(/(?<=[.?:;])\s+/).slice(0, 2).join(' ').toLowerCase();

const BAN = [
  [/[—–]/u, 'guion largo o medio (usa comas, dos puntos o punto)'],
  [/…|\.\.\./u, 'puntos suspensivos'],
  [/[!¡]/u, 'signo de exclamación'],
  [/["“”]/u, 'comillas rectas o inglesas (usa «»)'],
  [/[*#_`]/u, 'marcas de markdown'],
  [word('usted'), '«usted» (para las dos personas usa «ustedes»)'],
  [word('vosotros|vosotras|vuestro|vuestra|vuestros|vuestras|os'), 'vosotros (usa «ustedes»)'],
  [/en definitiva|cabe destacar|es importante|en resumen|en conclusión|sumérgete|tapiz|no es casualidad|empoder/iu, 'muletilla de texto generado'],
  [word('ambos|ambas|juntos|juntas|los dos|el uno al otro|la una a la otra|uno del otro|una de la otra|el uno del otro'), 'marca el género de las dos personas (usa «las dos personas», «en compañía», «mutuamente»)'],
  [/(?<!\p{L})las dos(?! personas)(?!\p{L})/iu, '«las dos» sin «personas» (escribe «las dos personas»)'],
  [/(?<!\p{L})(?:el|al|del) otro(?! (?:lado|extremo|polo|planeta|signo|punto|día))(?!\p{L})/iu, '«el otro» marca el género (usa «la otra persona»)'],
  [word('tú mismo|tú misma|ti mismo|ti misma|preparado|preparada|preparados|preparadas|dispuesto a|dispuesta a|listo para|lista para|enamorado|enamorada|celoso|celosa|posesivo|posesiva'), 'marca el género de una persona (reformula)']
];
// Tras el nombre de una persona, un adjetivo con género: «{2} se siente segura», «{1} queda herido».
const GENDER = /\{([12pc])\}(?:,?\s+que)?(?:\s+\p{L}+){0,2}?\s+(?:se siente|se queda|queda|está|se pone|se vuelve|se muestra|parece|termina|acaba|anda|vive)\s+(?:muy\s+|más\s+|menos\s+|tan\s+|algo\s+|demasiado\s+)?(\p{L}{3,})(?!\p{L})/giu;
const NEUTRAL = new Set(['cerca', 'nada', 'alerta', 'fuera', 'dentro', 'encima', 'afuera', 'adentro', 'arriba', 'abajo', 'casa', 'calma', 'pausa', 'mucha', 'mucho', 'poco', 'poca', 'toda', 'todo', 'otra', 'otro', 'esta', 'esto', 'para']);
const ADJ = /(?:ado|ada|ados|adas|ido|ida|idos|idas|oso|osa|osos|osas|ivo|iva|ivos|ivas|ero|era|eros|eras|ento|enta|o|a|os|as)$/u;
// Vocabulario típico de escenas inventadas (aficiones, objetos y planes concretos) que desplaza la interpretación.
const ESCENAS = word('mermeladas?|cerámica|tazas?|huertas?|semilleros?|semillas|club de lectura|ferias?|talleres?|conciertos?|ensayos?|maquetas?|biblioteca de intercambio|bicicletas?|recetas?|balcón|macetas?|plantas|guisos?|pasteles?|tortas?|chat del equipo|grupo de música|banda|podcast|mudanzas?|excursión|excursiones|campamento|picnic|karaoke|museos?|visita guiada|clases de|torneo|dibujos?');
const LIMITS = [
  [/energía/giu, 2, '«energía»'],
  [/invit/giu, 1, '«invita»'],
  [/(?<!\p{L})no (es|son|se trata de|significa|habla de)(?!\p{L})[^.;:]{0,90}(?<!\p{L})sino(?!\p{L})/giu, 1, 'la estructura «no es X, sino Y»']
];

function style(at, t, holes) {
  BAN.forEach(([re, why]) => { const m = t.match(re); if (m) errs.push(at + ': ' + why + ' («' + m[0] + '»)'); });
  if (/\s{2,}|^\s|\s$/.test(t)) errs.push(at + ': espacios de más');
  { const m = t.match(ESCENAS); if (m) errs.push(at + ': escena inventada («' + m[0] + '»). Explica el significado con situaciones generales (discusiones, decisiones, dinero, intimidad, la casa), no con aficiones ni objetos concretos'); }
  const found = t.match(/\{[^}]*\}/g) || [];
  found.forEach(h => { if (!holes.includes(h)) errs.push(at + ': marcador desconocido ' + h + (holes.length ? ' (aquí solo valen ' + holes.join(' y ') + ')' : ' (aquí no van nombres)')); });
  for (const m of t.matchAll(GENDER)) {
    const w = m[2].toLowerCase();
    if (!NEUTRAL.has(w) && ADJ.test(w)) errs.push(at + ': puede marcar el género de {' + m[1] + '} («' + m[0] + '»). Reformula con un sustantivo o con «le»');
  }
  if (/(^|[.?:;]\s+)(?:se siente|siente)\s+(?:muy\s+)?\p{L}+(?:ado|ada|ido|ida|oso|osa)(?!\p{L})/iu.test(t)) errs.push(at + ': «se siente» + adjetivo con género. Reformula');
}
function limits(at, t) {
  LIMITS.forEach(([re, max, why]) => { const n = (t.match(re) || []).length; if (n > max) errs.push(at + ': ' + why + ' aparece ' + n + ' veces (máximo ' + max + ')'); });
}

const starts = {};
const grams = {};
let texts = 0;
function remember(field, key, t) {
  const k = field + '|' + t.trim().toLowerCase().replace(/\{[^}]*\}/g, 'x').replace(/[^\p{L}\s]/gu, '').split(/\s+/).slice(0, 3).join(' ');
  (starts[k] = starts[k] || []).push(key);
  texts += 1;
  const ws = t.toLowerCase().replace(/\{[^}]*\}/g, 'x').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const seen = new Set();
  for (let i = 0; i + 4 <= ws.length; i++) seen.add(ws.slice(i, i + 4).join(' '));
  seen.forEach(g => { grams[g] = (grams[g] || 0) + 1; });
}

function checkPair(key, d) {
  const [a, b] = key.split('-');
  if (!d || typeof d !== 'object' || Array.isArray(d)) { errs.push(key + ': tiene que ser un objeto con conjuncion, armonia y tension'); return; }
  const extra = Object.keys(d).filter(k => !L.FAMILIAS.includes(k));
  if (extra.length) errs.push(key + ': campos de más: ' + extra.join(', '));
  const names = [L.NOMBRES[a].toLowerCase(), L.NOMBRES[b].toLowerCase()];
  for (const fam of L.FAMILIAS) {
    const v = d[fam];
    const at = key + '.' + fam;
    if (!v || typeof v !== 'object') { errs.push(at + ': falta'); continue; }
    const sobra = Object.keys(v).filter(k => k !== 'texto' && k !== 'pregunta');
    if (sobra.length) errs.push(at + ': campos de más: ' + sobra.join(', '));
    const tx = v.texto;
    if (!Array.isArray(tx) || tx.length !== 2 || !tx.every(isStr)) errs.push(at + '.texto: tienen que ser dos párrafos');
    else {
      const total = tx.reduce((s, p) => s + words(p), 0);
      if (total < 120 || total > 180) errs.push(at + '.texto: ' + total + ' palabras en total (tienen que ser 120–180)');
      tx.forEach((p, i) => { const w = words(p); if (w < 45) errs.push(at + '.texto[' + i + ']: párrafo corto (' + w + ' palabras, mínimo 45)'); });
      const f2 = firstTwo(tx[0]);
      if (!names.every(n => f2.includes(n)) || !f2.includes('{1}') || !f2.includes('{2}'))
        errs.push(at + '.texto[0]: nombra en las dos primeras frases los dos planetas con su dueño («' + (a === 'venus' ? 'la ' : a === 'moon' ? 'la ' : 'el ') + L.NOMBRES[a] + ' de {1}» y «' + L.NOMBRES[b] + ' de {2}»)');
      const joined = tx.join(' ');
      if (!joined.includes('{1}') || !joined.includes('{2}')) errs.push(at + '.texto: usa {1} y {2}');
      if (fam === 'armonia' && /trígono|sextil/iu.test(joined)) errs.push(at + '.texto: no nombres «trígono» ni «sextil» (la armonía vale para los dos)');
      if (fam === 'tension' && /cuadratura|oposición/iu.test(joined)) errs.push(at + '.texto: no nombres «cuadratura» ni «oposición» (la tensión vale para las dos)');
      tx.forEach((p, i) => { style(at + '.texto[' + i + ']', p, ['{1}', '{2}']); remember(fam + '.texto[' + i + ']', key, p); });
      if (/^(?:Tal vez|Quizá|Quizás|Imagina|Puede que|Pongamos|Supongamos|Un día|Si un día)(?!\p{L})/u.test(tx[1])) errs.push(at + '.texto[1]: empieza con una escena hipotética. Describe cómo se vive el contacto, no una anécdota inventada');
      limits(at, joined);
    }
    const q = v.pregunta;
    if (!isStr(q)) errs.push(at + '.pregunta: tiene que ser un texto');
    else {
      const w = words(q);
      if (!q.startsWith('¿') || !q.endsWith('?')) errs.push(at + '.pregunta: tiene que empezar por ¿ y terminar en ?');
      if (w < 8 || w > 25) errs.push(at + '.pregunta: ' + w + ' palabras (tienen que ser 8–25)');
      style(at + '.pregunta', q, ['{1}', '{2}']);
      remember(fam + '.pregunta', key, q);
    }
  }
}

function checkShort(kind, key, t) {
  const [min, max] = L.LARGO[kind];
  if (!isStr(t)) { errs.push(key + ': tiene que ser un texto'); return; }
  const w = words(t);
  if (w < min || w > max) errs.push(key + ': ' + w + ' palabras (tienen que ser ' + min + '–' + max + ')');
  const holes = kind === 'casas' ? ['{p}', '{c}'] : [];
  style(key, t, holes);
  limits(key, t);
  if (kind === 'casas' && (!t.includes('{p}') || !t.includes('{c}'))) errs.push(key + ': usa {p} (dueña del planeta) y {c} (dueña de la casa)');
  const [pl] = key.split('.');
  const start = t.trim().toLowerCase();
  if ((kind === 'signos' || kind === 'compsignos') && (/^en (aries|tauro|géminis|cáncer|leo|virgo|libra|escorpio|sagitario|capricornio|acuario|piscis)\b/u.test(start) || start.startsWith(L.NOMBRES[pl].toLowerCase() + ' en ')))
    errs.push(key + ': no empieces repitiendo el título («' + t.split(/\s+/).slice(0, 3).join(' ') + '»)');
  if (kind === 'casas' && /cae en (la|tu|su) casa/iu.test(t)) errs.push(key + ': no repitas «cae en la casa», ya es el título');
  if (kind === 'compuesta' && /compuest[oa]s? en la casa|en la casa \d/iu.test(t)) errs.push(key + ': no repitas la casa, ya es el título');
  if (kind === 'compsignos' && /\bcasa \d|compuest[oa]/iu.test(t)) errs.push(key + ': habla del signo, sin casas ni «compuesto»');
  remember(kind, key, t);
}

const spec = L.LOTES[lote];
function checkGroup(kind, keys, obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) { errs.push(kind + ': tiene que ser un objeto'); return; }
  const extra = Object.keys(obj).filter(k => !keys.includes(k));
  if (extra.length) errs.push('Claves que no son de este lote: ' + extra.join(', '));
  const missing = keys.filter(k => !(k in obj));
  if (missing.length) errs.push('Faltan: ' + missing.join(', '));
  keys.forEach(k => { if (k in obj) (kind === 'pares' ? checkPair(k, obj[k]) : checkShort(kind, k, obj[k])); });
}
if (lote === 'ejemplos') Object.entries(spec).forEach(([kind, keys]) => checkGroup(kind, keys, data[kind]));
else checkGroup(spec.kind, spec.keys, data);

Object.entries(starts).forEach(([k, list]) => {
  if (list.length > 3) { const [f, w] = k.split('|'); errs.push('El campo ' + f + ' empieza igual («' + w + '») en ' + list.length + ' claves: ' + list.join(', ') + '. Varía los comienzos (máximo 3 por lote).'); }
});
const maxGram = Math.max(5, Math.ceil(texts * 0.25));
Object.entries(grams).filter(([g, n]) => n > maxGram && !/^(?:x|de|la|el|que|y|en|lo|a|los|las|se|un|una|con|por|para|del|al|le|les)( (?:x|de|la|el|que|y|en|lo|a|los|las|se|un|una|con|por|para|del|al|le|les)){3}$/.test(g))
  .forEach(([g, n]) => errs.push('La expresión «' + g + '» se repite en ' + n + ' de ' + texts + ' textos (máximo ' + maxGram + '). Varía la redacción.'));

if (errs.length) {
  console.log(errs.length + ' problemas:');
  errs.slice(0, 120).forEach(e => console.log(' - ' + e));
  if (errs.length > 120) console.log(' … y ' + (errs.length - 120) + ' más');
  process.exit(1);
}
console.log('ok: ' + lote + ', ' + texts + ' textos');
