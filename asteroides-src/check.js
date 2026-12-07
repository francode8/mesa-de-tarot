// Compara el motor con los datos de NASA/JPL Horizons que baja fetch.sh.
//
//   node asteroides-src/check.js
//
// 1. Distancia y posición de la Luna con el ejemplo 47.a de Meeus.
// 2. Posiciones aparentes de los asteroides (Horizons, «ObsEcLon/ObsEcLat»: eclíptica de
//    la fecha, con tiempo de luz y aberración) contra positions() del motor.
// 3. Nodo verdadero y Lilith verdadera contra la órbita osculante de la Luna de Horizons.
// 4. Júpiter y Saturno: el motor guarda una época al año; en todas las épocas de 30 días de
//    Horizons, su posición heliocéntrica tiene que coincidir con la de los elementos.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'horizons');

// El motor guarda estas funciones dentro de makeAstro(); aquí se exponen solo para probarlas.
const engine = fs.readFileSync(path.join(ROOT, 'js', 'astro-engine.js'), 'utf8')
  .replace('  const api = {', '  globalThis.__probe = { moonAt, frameAt, osculatingMoon, ttCenturies, precessEcliptic, asteroidVector };\n  const api = {');
const context = { window: {}, Intl, Date, Math, console };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'data-asteroides.js'), 'utf8'), context);
vm.runInNewContext(engine + '\nthis.astro = makeAstro();', context);
const { astro, __probe: probe } = context;

const rad = Math.PI / 180;
const arcsec = x => (x * 3600).toFixed(1) + '″';
const wrap = x => ((x + 540) % 360) - 180;
let failures = 0;
function expect(ok, text) {
  console.log((ok ? 'ok   ' : 'MAL  ') + text);
  if (!ok) failures++;
}

function between(text) {
  return text.slice(text.indexOf('$$SOE') + 5, text.indexOf('$$EOE')).trim().split('\n');
}

const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function utcDay(label) {
  const [, y, mon, d, hh, mi] = /(\d{4})-(\w{3})-(\d{2}) (\d{2}):(\d{2})/.exec(label);
  return astro.jd(new Date(Date.UTC(+y, months[mon], +d, +hh, +mi)));
}

// 1. Meeus, ejemplo 47.a: 1992-04-12 0h TD.
{
  const t = (2448724.5 - 2451545) / 36525;
  const frame = probe.frameAt(t);
  const moon = probe.moonAt(t, frame.meanLunarLon, 0, true, true);
  expect(Math.abs(moon.lon - 133.162655) < 2e-6, 'Luna, Meeus 47.a: λ ' + moon.lon.toFixed(6) + '° (133,162655°)');
  expect(Math.abs(moon.lat + 3.229126) < 2e-6, 'Luna, Meeus 47.a: β ' + moon.lat.toFixed(6) + '° (−3,229126°)');
  expect(Math.abs(moon.dist - 368409.7) < 0.1, 'Luna, Meeus 47.a: Δ ' + moon.dist.toFixed(1) + ' km (368 409,7 km)');
}

// 2. Asteroides.
const ids = ['ceres', 'pallas', 'juno', 'vesta', 'psyche', 'eros', 'icarus', 'chiron', 'pholus', 'nessus', 'chariklo', 'eris'];
for (const id of ids) {
  const rows = between(fs.readFileSync(path.join(DIR, 'posiciones-' + id + '.txt'), 'utf8'));
  let worstLon = 0;
  let worstLat = 0;
  let sum = 0;
  let count = 0;
  let missing = 0;
  for (const row of rows) {
    const f = row.split(',').map(s => s.trim());
    const day = utcDay(f[0]);
    const pos = astro.positions(day, { ids: [id] })[id];
    if (!pos) { missing++; continue; }
    const dLon = Math.abs(wrap(pos.lon - +f[3])) * Math.cos(+f[4] * rad);
    const dLat = Math.abs(pos.lat - +f[4]);
    worstLon = Math.max(worstLon, dLon);
    worstLat = Math.max(worstLat, dLat);
    sum += dLon * dLon;
    count++;
  }
  const rms = Math.sqrt(sum / count);
  // Lo que queda viene sobre todo de la posición aproximada de la Tierra (JPL, «Keplerian
  // elements for approximate positions»): pesa más en Eros e Ícaro, que pasan cerca.
  expect(missing === 0 && worstLon < 20 / 3600 && worstLat < 20 / 3600,
    id.padEnd(9) + count + ' fechas: longitud máx ' + arcsec(worstLon) + ' (rms ' + arcsec(rms) + '), latitud máx ' + arcsec(worstLat)
    + (missing ? ', ' + missing + ' sin dato' : ''));
}

// 3. Órbita osculante de la Luna (Horizons: elementos geocéntricos, eclíptica J2000, TDB).
{
  const rows = between(fs.readFileSync(path.join(DIR, 'luna-elementos.txt'), 'utf8'));
  let worstNode = 0;
  let worstApogee = 0;
  let sumApogee = 0;
  for (const row of rows) {
    const f = row.split(',').map(s => s.trim());
    const jdTDB = +f[0];
    const i = +f[4] * rad;
    const node = +f[5] * rad;
    const w = +f[6] * rad;
    // Dirección del polo de la órbita y del perigeo, en J2000.
    const pole = [Math.sin(i) * Math.sin(node), -Math.sin(i) * Math.cos(node), Math.cos(i)];
    const perigee = [
      Math.cos(node) * Math.cos(w) - Math.sin(node) * Math.sin(w) * Math.cos(i),
      Math.sin(node) * Math.cos(w) + Math.cos(node) * Math.sin(w) * Math.cos(i),
      Math.sin(w) * Math.sin(i)
    ];
    const t = (jdTDB - 2451545) / 36525;
    const frame = probe.frameAt(t);
    const h = probe.precessEcliptic(pole, t);
    const p = probe.precessEcliptic(perigee, t);
    const nodeLon = Math.atan2(h[0], -h[1]) / rad + frame.nutation;
    const apogeeLon = Math.atan2(-p[1], -p[0]) / rad + frame.nutation;
    // El motor trabaja en UT: la misma época menos ΔT.
    let day = jdTDB;
    for (let k = 0; k < 3; k++) day = jdTDB - (probe.ttCenturies(day) * 36525 + 2451545 - day);
    const ours = probe.osculatingMoon(day, probe.frameAt(probe.ttCenturies(day)));
    const dNode = Math.abs(wrap(ours.node - nodeLon));
    const dApogee = Math.abs(wrap(ours.apogee.lon - apogeeLon));
    worstNode = Math.max(worstNode, dNode);
    worstApogee = Math.max(worstApogee, dApogee);
    sumApogee += dApogee * dApogee;
  }
  const rmsApogee = Math.sqrt(sumApogee / rows.length);
  // La serie de Meeus está truncada: el error de la velocidad de la Luna se nota en el nodo y
  // mucho más en el apogeo osculante, que es muy sensible (por eso Lilith verdadera baila).
  expect(worstNode < 1.5 / 60, 'Nodo verdadero, ' + rows.length + ' fechas: máx ' + arcsec(worstNode));
  expect(worstApogee < 15 / 60, 'Lilith verdadera, ' + rows.length + ' fechas: máx ' + (worstApogee * 60).toFixed(1) + '′ (rms '
    + (rmsApogee * 60).toFixed(1) + '′)');
}

// 4. Júpiter y Saturno. El error se mide como ángulo visto desde la Tierra en su mayor
//    acercamiento (3,9 UA Júpiter, 7,9 UA Saturno), el peor caso.
for (const [id, closest] of [['jupiter', 3.9], ['saturn', 7.9]]) {
  const rows = between(fs.readFileSync(path.join(DIR, 'elementos-' + id + '.txt'), 'utf8'));
  let worst = 0;
  for (const row of rows) {
    const f = row.split(',').map(s => s.trim());
    const e = +f[2];
    const i = +f[4] * rad;
    const node = +f[5] * rad;
    const w = +f[6] * rad;
    const M = +f[9] * rad;
    const a = +f[11];
    let E = M;
    for (let k = 0; k < 30; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const x = a * (Math.cos(E) - e);
    const y = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const u = [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
    const truth = [
      u[0] * Math.cos(node) - u[1] * Math.cos(i) * Math.sin(node),
      u[0] * Math.sin(node) + u[1] * Math.cos(i) * Math.cos(node),
      u[1] * Math.sin(i)
    ];
    const ours = probe.asteroidVector(id, +f[0]);
    worst = Math.max(worst, Math.hypot(ours[0] - truth[0], ours[1] - truth[1], ours[2] - truth[2]) / closest / rad);
  }
  expect(worst < 1 / 3600, (id === 'jupiter' ? 'Júpiter' : 'Saturno') + ', ' + rows.length + ' épocas: máx ' + arcsec(worst));
}

if (failures) {
  console.log(failures + ' comprobaciones fallaron');
  process.exit(1);
}
console.log('todo bien');
