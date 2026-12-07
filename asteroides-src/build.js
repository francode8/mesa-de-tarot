// Genera js/data-asteroides.js a partir de los elementos orbitales de NASA/JPL Horizons
// que baja fetch.sh (asteroides-src/horizons/, no se sube al repositorio). Además de los
// asteroides, los centauros y Eris, trae Júpiter y Saturno: las fórmulas aproximadas que
// el motor usa para los demás planetas los desvían hasta 8′.
//
//   node asteroides-src/build.js          escribe js/data-asteroides.js
//   node asteroides-src/build.js --stats  además muestra cuánto ocupa cada cuerpo
//
// Horizons da elementos osculantes heliocéntricos (eclíptica J2000) cada 30 días.
// Se guarda uno de cada `paso` días, como elementos equinocciales (a, h, k, p, q, λ),
// que no se indefinen con órbitas casi circulares o casi planas. El motor propaga cada
// época con Kepler y corrige la diferencia con la época siguiente (ver astro-engine.js).
// Los pasos se eligieron midiendo el error contra las épocas que no se guardan: queda
// por debajo de 1,5″ salvo en Ícaro, que se acerca mucho a la Tierra y se guarda entero.

const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'horizons');
const OUT = path.join(__dirname, '..', 'js', 'data-asteroides.js');

// Días entre épocas guardadas (múltiplos de los 30 días de Horizons).
const STEPS = {
  ceres: 180, pallas: 180, juno: 180, vesta: 180, psyche: 180,
  eros: 60, icarus: 30,
  chiron: 480, pholus: 720, nessus: 720, chariklo: 720, eris: 1440,
  // Con una época al año, Júpiter queda por debajo de 0,6″ y Saturno de 0,4″.
  jupiter: 360, saturn: 360
};

// Horizons usa estos números para cada cuerpo (lo comprueba la cabecera de cada archivo).
const NAMES = {
  ceres: '1 Ceres', pallas: '2 Pallas', juno: '3 Juno', vesta: '4 Vesta', psyche: '16 Psyche',
  eros: '433 Eros', icarus: '1566 Icarus', chiron: '2060 Chiron', pholus: '5145 Pholus',
  nessus: '7066 Nessus', chariklo: '10199 Chariklo', eris: '136199 Eris',
  jupiter: 'Jupiter Barycenter', saturn: 'Saturn Barycenter'
};

// Cuantos: a en UA, h, k, p, q sin unidad, λ en grados. Con 1e-8 el error de redondeo
// queda por debajo de 0,01″ incluso para Ícaro cerca de la Tierra.
const QUANTA = [1e-8, 1e-8, 1e-8, 1e-8, 1e-8, 1e-6];
// Horizons calcula cada órbita con el GM del Sol más el del cuerpo. En los asteroides es
// el del Sol; Júpiter y Saturno pesan lo bastante para llevar el suyo.
const KEPLER_GM = '2.9591220828411951E-04';
const OWN_GM = { jupiter: '2.9619474286160611E-04', saturn: '2.9599680534422878E-04' };

// Números enteros con signo, sin separadores: cada carácter lleva 5 bits; los primeros
// 32 símbolos dicen «sigue» y los últimos 32 cierran el número.
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function encode(values) {
  let out = '';
  for (const value of values) {
    let z = value >= 0 ? 2 * value : -2 * value - 1;
    while (z >= 32) {
      out += ALPHABET[z % 32];
      z = Math.floor(z / 32);
    }
    out += ALPHABET[32 + z];
  }
  return out;
}

function decode(text) {
  const values = [];
  let value = 0;
  let scale = 1;
  for (const ch of text) {
    const digit = ALPHABET.indexOf(ch);
    if (digit < 32) {
      value += digit * scale;
      scale *= 32;
    } else {
      value += (digit - 32) * scale;
      values.push(value % 2 === 0 ? value / 2 : -(value + 1) / 2);
      value = 0;
      scale = 1;
    }
  }
  return values;
}

function readElements(id) {
  const text = fs.readFileSync(path.join(DIR, 'elementos-' + id + '.txt'), 'utf8');
  const target = /Target body name: (.+?) \(/.exec(text);
  if (!target || target[1].trim() !== NAMES[id]) throw new Error(id + ': el archivo es de ' + (target && target[1]));
  if (!text.includes('Reference frame : Ecliptic of J2000.0')) throw new Error(id + ': no está en la eclíptica J2000');
  if (!text.includes('Keplerian GM    : ' + (OWN_GM[id] || KEPLER_GM))) throw new Error(id + ': GM distinto del esperado');
  const body = text.slice(text.indexOf('$$SOE') + 5, text.indexOf('$$EOE'));
  return body.trim().split('\n').map(line => {
    const f = line.split(',').map(s => s.trim());
    return { jd: +f[0], e: +f[2], i: +f[4], node: +f[5], w: +f[6], n: +f[8], M: +f[9], a: +f[11] };
  });
}

function equinoctial(rows) {
  const rad = Math.PI / 180;
  let previous = null;
  return rows.map(row => {
    const varpi = row.node + row.w;
    const half = Math.tan(row.i * rad / 2);
    let lam = row.M + varpi;
    if (previous) {
      // λ sigue creciendo: se desenrolla hacia lo que predice el movimiento medio.
      const guess = previous.lam + row.n * (row.jd - previous.jd);
      lam += 360 * Math.round((guess - lam) / 360);
    }
    previous = { jd: row.jd, lam };
    return [row.a, row.e * Math.sin(varpi * rad), row.e * Math.cos(varpi * rad),
      half * Math.sin(row.node * rad), half * Math.cos(row.node * rad), lam];
  });
}

// Primera o segunda diferencia, la que salga más corta.
function column(values) {
  const first = values.map((v, i) => (i === 0 ? v : v - values[i - 1]));
  const second = first.map((v, i) => (i < 2 ? v : v - first[i - 1]));
  const a = encode(first);
  const b = encode(second);
  return a.length <= b.length ? { order: 1, text: a } : { order: 2, text: b };
}

// Lo inverso de column(): así decodifica también el motor.
function undo(stored, order) {
  const first = stored.slice();
  if (order === 2) for (let i = 2; i < first.length; i++) first[i] += first[i - 1];
  for (let i = 1; i < first.length; i++) first[i] += first[i - 1];
  return first;
}

const stats = process.argv.includes('--stats');
let start = null;
const bodies = {};
for (const [id, step] of Object.entries(STEPS)) {
  const rows = readElements(id);
  if (start === null) start = rows[0].jd;
  if (rows[0].jd !== start) throw new Error(id + ': empieza en otra fecha');
  if (step % 30 !== 0) throw new Error(id + ': el paso debe ser múltiplo de 30 días');
  rows.forEach((row, i) => {
    if (Math.abs(row.jd - (start + 30 * i)) > 1e-6) throw new Error(id + ': falta la época ' + i);
  });
  const every = step / 30;
  // La rejilla rara vez cae justo en la última época: esa se agrega al final, más cerca.
  const kept = equinoctial(rows).filter((_, i) => i % every === 0 || i === rows.length - 1);
  const end = rows[rows.length - 1].jd;
  let order = '';
  let data = '';
  for (let c = 0; c < 6; c++) {
    const ints = kept.map(row => Math.round(row[c] / QUANTA[c]));
    const { order: o, text } = column(ints);
    // Comprobación: lo que se guarda vuelve a dar los mismos enteros.
    if (undo(decode(text), o).some((v, i) => v !== ints[i])) throw new Error(id + ': la codificación no es reversible');
    order += o;
    data += text;
  }
  bodies[id] = { step, count: kept.length, end, gm: OWN_GM[id], order, data };
  if (stats) console.log(id.padEnd(9), String(kept.length).padStart(5), 'épocas', String(data.length).padStart(7), 'caracteres', order);
}

const lines = [
  '/* Generado por asteroides-src/build.js. No editar a mano.',
  '   Elementos orbitales osculantes heliocéntricos (eclíptica J2000) de NASA/JPL Horizons,',
  '   https://ssd.jpl.nasa.gov/horizons/ (efemérides DE441 con pequeños perturbadores).',
  '   Asteroides, centauros y Eris, y también Júpiter y Saturno (con su propio `gm`, el del Sol más el suyo).',
  '   Cada cuerpo: una época cada `step` días desde `start` (JD, TDB) y la última en `end`; `data` trae a, h, k, p, q, λ',
  '   como enteros (por `quanta`) en primeras o segundas diferencias según `order`. */',
  'window.ASTRO_ASTEROIDES = {',
  '  start: ' + start + ',',
  '  gm: ' + Number(KEPLER_GM) + ',',
  '  quanta: ' + JSON.stringify(QUANTA) + ',',
  "  alphabet: '" + ALPHABET + "',",
  '  bodies: {',
  Object.entries(bodies).map(([id, b]) => `    ${id}: { step: ${b.step}, count: ${b.count}, end: ${b.end}, `
    + (b.gm ? `gm: ${Number(b.gm)}, ` : '') + `order: '${b.order}',\n      data: '${b.data}' }`).join(',\n'),
  '  }',
  '};',
  ''
];
fs.writeFileSync(OUT, lines.join('\n'));
const size = fs.statSync(OUT).size;
const ends = Object.values(bodies).map(b => b.end);
console.log('ok: ' + Object.keys(bodies).length + ' cuerpos, ' + Math.round(size / 1024) + ' KB, de JD ' + start
  + ' a JD ' + Math.min(...ends));
