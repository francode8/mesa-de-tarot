#!/usr/bin/env node
// Genera js/data-ciudades.js: las ciudades que se suman a la lista corta del motor (js/astro-engine.js).
// Por ahora, todos los municipios, áreas no municipalizadas e islas de Colombia.
// Fuente: DANE, «DIVIPOLA - Códigos municipios» (https://www.datos.gov.co/d/gdxc-w37w), licencia CC BY-SA 4.0.
// Para actualizarla, descarga de nuevo el CSV en ciudades-src/colombia-divipola.csv y corre: node ciudades-src/build.js
'use strict';
const fs = require('fs'), path = require('path');

const root = path.join(__dirname, '..');
const source = path.join(__dirname, 'colombia-divipola.csv');

// CSV con comillas: los nombres de departamento y las coordenadas ("-75,58") llevan comas.
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(Boolean)) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

// Mayúsculas del DANE a la forma de siempre: «SAN PEDRO DE LOS MILAGROS» → «San Pedro de los Milagros».
const SMALL = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y']);
function nice(upper) {
  return upper.toLocaleLowerCase('es').split(' ').map((word, i) =>
    i > 0 && SMALL.has(word) ? word : word.charAt(0).toLocaleUpperCase('es') + word.slice(1)).join(' ');
}

// El nombre con que se la conoce cuando el oficial es más largo.
const COMMON = {
  '11001': 'Bogotá',
  '76001': 'Cali',
  '54001': 'Cúcuta',
  '52835': 'Tumaco',
  '76111': 'Buga',
  '73443': 'Mariquita',
  '13468': 'Mompox',
  '25843': 'Ubaté',
  '70820': 'Tolú'
};
const DEPARTMENT = {
  'ARCHIPIÉLAGO DE SAN ANDRÉS, PROVIDENCIA Y SANTA CATALINA': 'San Andrés y Providencia',
  'BOGOTÁ, D.C.': 'Bogotá'
};
// Estas ya estaban en la lista corta: conservan su id para no perder lo que cada persona guardó.
const LEGACY = { '11001': 'bogota-co', '05001': 'medellin-co', '76001': 'cali-co', '08001': 'barranquilla-co' };
// Las capitales de departamento (código terminado en 001, salvo Cundinamarca, cuya capital es Bogotá) y estas
// ciudades grandes salen primero en el buscador: llevan un 1 al final de su fila.
const MAJOR = new Set([
  '25754', '05088', '08758', '05360', '76520', '76109', '68276', '05266', '76834', '66170', '68081', '68307',
  '68547', '05045', '05615', '25269', '25899', '25290', '25175', '08433', '44430', '44847', '52835', '05837',
  '15759', '15238', '76892', '76364', '76147', '47189', '13430', '54498', '52356', '54874', '25473', '25307',
  '05154', '41551', '20011', '19698', '76111', '23660', '23162', '08638', '05631', '25126', '25286', '25430',
  '13836', '23417'
]);
const isMajor = code => (code.endsWith('001') && !code.startsWith('25')) || MAJOR.has(code);

const [header, ...rows] = parseCsv(fs.readFileSync(source, 'utf8'));
if (header.length !== 7 || !/Código Municipio/.test(header[2])) throw new Error('El CSV no tiene las columnas esperadas: ' + header.join(' | '));
const number = text => Number(String(text).replace(',', '.'));
const places = rows.map(([, dpto, code, name, , lon, lat]) => {
  const place = {
    code, name: COMMON[code] || nice(name), dept: DEPARTMENT[dpto] || nice(dpto),
    lat: Math.round(number(lat) * 100) / 100, lon: Math.round(number(lon) * 100) / 100
  };
  if (!/^\d{5}$/.test(code) || !place.name || !(Math.abs(place.lat) <= 90) || !(Math.abs(place.lon) <= 180)) throw new Error('Fila rara: ' + [dpto, code, name, lon, lat].join(' | '));
  if (place.lat < -5 || place.lat > 14 || place.lon < -82 || place.lon > -66) throw new Error('Fuera de Colombia: ' + place.name + ' ' + place.lat + ' ' + place.lon);
  return place;
});

// Un nombre que se repite en varios departamentos lleva el departamento entre paréntesis.
const count = new Map();
places.forEach(p => count.set(p.name, (count.get(p.name) || 0) + 1));
const ids = new Set();
const out = places.map(p => {
  const id = LEGACY[p.code] || 'co-' + p.code;
  if (ids.has(id)) throw new Error('Id repetido: ' + id);
  ids.add(id);
  const row = [id, count.get(p.name) > 1 ? p.name + ' (' + p.dept + ')' : p.name, 'Colombia', p.lat, p.lon, 'America/Bogota'];
  return isMajor(p.code) ? row.concat(1) : row;
});
const labels = new Set(out.map(c => c[1]));
if (labels.size !== out.length) throw new Error('Quedan nombres repetidos');
const codes = new Set(places.map(p => p.code));
for (const code of MAJOR) if (!codes.has(code)) throw new Error('Ciudad grande que no está en el CSV: ' + code);

const js = '/* Generado por ciudades-src/build.js. No editar a mano.\n'
  + '   Municipios de Colombia: DANE, DIVIPOLA - Códigos municipios (datos.gov.co), licencia CC BY-SA 4.0. */\n'
  + 'window.ASTRO_CIUDADES = [\n' + out.map(c => JSON.stringify(c)).join(',\n') + '\n];\n';
fs.writeFileSync(path.join(root, 'js/data-ciudades.js'), js);
console.log('ok: ' + out.length + ' lugares de Colombia (' + out.filter(c => c.length > 6).length + ' capitales o ciudades grandes), '
  + [...count.values()].filter(n => n > 1).length + ' nombres repetidos con su departamento, ' + Math.round(js.length / 1024) + ' KB');
