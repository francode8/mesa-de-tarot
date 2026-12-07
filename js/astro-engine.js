function makeAstro() {
  'use strict';

  const dayMs = 86400000;
  const unixJD = 2440587.5;
  const j2000 = 2451545;
  const minute = 1 / 1440;
  const returnTolerance = 1e-9;
  const radians = degrees => degrees * (Math.PI / 180);
  const degrees = radians => radians * (180 / Math.PI);
  const sinDeg = angle => Math.sin(radians(angle));
  const cosDeg = angle => Math.cos(radians(angle));
  const atan2Deg = (y, x) => degrees(Math.atan2(y, x));

  function norm(x) {
    const remainder = x % 360;
    const result = remainder < 0 ? remainder + 360 : remainder;
    return result === 0 || result === 360 ? 0 : result;
  }

  function delta(a, b) {
    const difference = norm(a - b);
    return difference > 180 ? difference - 360 : difference;
  }

  function jd(date) {
    return date.getTime() / dayMs + unixJD;
  }

  function fromJD(day) {
    return new Date(Math.round((day - unixJD) * dayMs));
  }

  function utcDate(y, m, d, hh = 0, mi = 0, ss = 0) {
    const date = new Date(0);
    date.setUTCFullYear(y, m - 1, d);
    date.setUTCHours(hh, mi, ss, 0);
    return date;
  }

  const zoneFormatters = new Map();

  function offsetMinutes(date, tz) {
    if (!zoneFormatters.has(tz)) {
      zoneFormatters.set(tz, new Intl.DateTimeFormat('en-GB-u-ca-gregory-nu-latn', {
        timeZone: tz, hourCycle: 'h23', era: 'short', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', second: 'numeric'
      }));
    }
    const parts = {};
    for (const { type, value } of zoneFormatters.get(tz).formatToParts(date)) {
      parts[type] = value;
    }
    const year = parts.era === 'BC' ? 1 - Number(parts.year) : Number(parts.year);
    const wall = utcDate(year, parts.month, parts.day, parts.hour, parts.minute, parts.second);
    return (wall.getTime() - Math.floor(date.getTime() / 1000) * 1000) / 60000;
  }

  function localToUTC({ y, m, d, hh = 0, mi = 0, tz }) {
    const wall = utcDate(y, m, d, hh, mi).getTime();
    const offsets = new Set();
    let guess = wall;
    for (let i = 0; i < 2; i++) {
      const offset = offsetMinutes(new Date(guess), tz);
      offsets.add(offset);
      guess = wall - Math.round(offset * 60000);
    }

    // Offsets on either side of the guessed instant expose both sides of a DST transition.
    offsets.add(offsetMinutes(new Date(guess - dayMs), tz));
    offsets.add(offsetMinutes(new Date(guess + dayMs), tz));
    let earliest = Infinity;
    let earliestMatch = Infinity;
    for (const offset of offsets) {
      const candidate = wall - Math.round(offset * 60000);
      earliest = Math.min(earliest, candidate);
      if (offsetMinutes(new Date(candidate), tz) === offset) {
        earliestMatch = Math.min(earliestMatch, candidate);
      }
    }
    // In a gap, the earlier offset-derived instant shifts the wall time backward by the gap.
    return new Date(earliestMatch === Infinity ? earliest : earliestMatch);
  }

  const cities = [
    ['buenos-aires-ar', 'Buenos Aires', 'Argentina', -34.60, -58.38, 'America/Argentina/Buenos_Aires'],
    ['rosario-ar', 'Rosario', 'Argentina', -32.95, -60.64, 'America/Argentina/Cordoba'],
    ['cordoba-ar', 'Córdoba', 'Argentina', -31.42, -64.18, 'America/Argentina/Cordoba'],
    ['mendoza-ar', 'Mendoza', 'Argentina', -32.89, -68.84, 'America/Argentina/Mendoza'],
    ['la-plata-ar', 'La Plata', 'Argentina', -34.92, -57.95, 'America/Argentina/Buenos_Aires'],
    ['mar-del-plata-ar', 'Mar del Plata', 'Argentina', -38.00, -57.56, 'America/Argentina/Buenos_Aires'],
    ['salta-ar', 'Salta', 'Argentina', -24.79, -65.41, 'America/Argentina/Salta'],
    ['san-miguel-de-tucuman-ar', 'San Miguel de Tucumán', 'Argentina', -26.82, -65.22, 'America/Argentina/Tucuman'],
    ['ushuaia-ar', 'Ushuaia', 'Argentina', -54.81, -68.31, 'America/Argentina/Ushuaia'],
    ['sucre-bo', 'Sucre', 'Bolivia', -19.02, -65.26, 'America/La_Paz'],
    ['la-paz-bo', 'La Paz', 'Bolivia', -16.50, -68.15, 'America/La_Paz'],
    ['santiago-cl', 'Santiago', 'Chile', -33.45, -70.67, 'America/Santiago'],
    ['valparaiso-cl', 'Valparaíso', 'Chile', -33.05, -71.62, 'America/Santiago'],
    ['concepcion-cl', 'Concepción', 'Chile', -36.83, -73.05, 'America/Santiago'],
    ['bogota-co', 'Bogotá', 'Colombia', 4.71, -74.07, 'America/Bogota'],
    ['medellin-co', 'Medellín', 'Colombia', 6.24, -75.58, 'America/Bogota'],
    ['cali-co', 'Cali', 'Colombia', 3.45, -76.53, 'America/Bogota'],
    ['barranquilla-co', 'Barranquilla', 'Colombia', 10.96, -74.80, 'America/Bogota'],
    ['san-jose-cr', 'San José', 'Costa Rica', 9.93, -84.08, 'America/Costa_Rica'],
    ['la-habana-cu', 'La Habana', 'Cuba', 23.11, -82.37, 'America/Havana'],
    ['quito-ec', 'Quito', 'Ecuador', -0.22, -78.51, 'America/Guayaquil'],
    ['guayaquil-ec', 'Guayaquil', 'Ecuador', -2.19, -79.89, 'America/Guayaquil'],
    ['san-salvador-sv', 'San Salvador', 'El Salvador', 13.69, -89.22, 'America/El_Salvador'],
    ['madrid-es', 'Madrid', 'España', 40.42, -3.70, 'Europe/Madrid'],
    ['barcelona-es', 'Barcelona', 'España', 41.39, 2.17, 'Europe/Madrid'],
    ['sevilla-es', 'Sevilla', 'España', 37.39, -5.98, 'Europe/Madrid'],
    ['valencia-es', 'Valencia', 'España', 39.47, -0.38, 'Europe/Madrid'],
    ['bilbao-es', 'Bilbao', 'España', 43.26, -2.93, 'Europe/Madrid'],
    ['zaragoza-es', 'Zaragoza', 'España', 41.65, -0.89, 'Europe/Madrid'],
    ['malaga-es', 'Málaga', 'España', 36.72, -4.42, 'Europe/Madrid'],
    ['las-palmas-es', 'Las Palmas de Gran Canaria', 'España', 28.12, -15.44, 'Atlantic/Canary'],
    ['ciudad-de-guatemala-gt', 'Ciudad de Guatemala', 'Guatemala', 14.63, -90.51, 'America/Guatemala'],
    ['ciudad-de-la-paz-gq', 'Ciudad de la Paz', 'Guinea Ecuatorial', 1.60, 10.82, 'Africa/Malabo'],
    ['malabo-gq', 'Malabo', 'Guinea Ecuatorial', 3.75, 8.78, 'Africa/Malabo'],
    ['tegucigalpa-hn', 'Tegucigalpa', 'Honduras', 14.08, -87.21, 'America/Tegucigalpa'],
    ['ciudad-de-mexico-mx', 'Ciudad de México', 'México', 19.43, -99.13, 'America/Mexico_City'],
    ['guadalajara-mx', 'Guadalajara', 'México', 20.66, -103.35, 'America/Mexico_City'],
    ['monterrey-mx', 'Monterrey', 'México', 25.69, -100.32, 'America/Monterrey'],
    ['puebla-mx', 'Puebla', 'México', 19.04, -98.20, 'America/Mexico_City'],
    ['merida-mx', 'Mérida', 'México', 20.97, -89.62, 'America/Merida'],
    ['tijuana-mx', 'Tijuana', 'México', 32.51, -117.04, 'America/Tijuana'],
    ['managua-ni', 'Managua', 'Nicaragua', 12.11, -86.24, 'America/Managua'],
    ['ciudad-de-panama-pa', 'Ciudad de Panamá', 'Panamá', 8.98, -79.52, 'America/Panama'],
    ['asuncion-py', 'Asunción', 'Paraguay', -25.29, -57.64, 'America/Asuncion'],
    ['lima-pe', 'Lima', 'Perú', -12.05, -77.04, 'America/Lima'],
    ['cusco-pe', 'Cusco', 'Perú', -13.52, -71.97, 'America/Lima'],
    ['san-juan-pr', 'San Juan', 'Puerto Rico', 18.47, -66.11, 'America/Puerto_Rico'],
    ['santo-domingo-do', 'Santo Domingo', 'República Dominicana', 18.49, -69.93, 'America/Santo_Domingo'],
    ['montevideo-uy', 'Montevideo', 'Uruguay', -34.90, -56.16, 'America/Montevideo'],
    ['punta-del-este-uy', 'Punta del Este', 'Uruguay', -34.96, -54.95, 'America/Montevideo'],
    ['caracas-ve', 'Caracas', 'Venezuela', 10.48, -66.90, 'America/Caracas'],
    ['nueva-york-us', 'Nueva York', 'Estados Unidos', 40.71, -74.01, 'America/New_York'],
    ['miami-us', 'Miami', 'Estados Unidos', 25.76, -80.19, 'America/New_York'],
    ['los-angeles-us', 'Los Ángeles', 'Estados Unidos', 34.05, -118.24, 'America/Los_Angeles'],
    ['londres-gb', 'Londres', 'Reino Unido', 51.51, -0.13, 'Europe/London'],
    ['paris-fr', 'París', 'Francia', 48.86, 2.35, 'Europe/Paris'],
    ['roma-it', 'Roma', 'Italia', 41.90, 12.50, 'Europe/Rome'],
    ['berlin-de', 'Berlín', 'Alemania', 52.52, 13.41, 'Europe/Berlin'],
    ['lisboa-pt', 'Lisboa', 'Portugal', 38.72, -9.14, 'Europe/Lisbon'],
    ['tokio-jp', 'Tokio', 'Japón', 35.68, 139.69, 'Asia/Tokyo'],
    ['sidney-au', 'Sídney', 'Australia', -33.87, 151.21, 'Australia/Sydney']
  ].map(([id, name, country, lat, lon, tz]) => ({ id, name, country, lat, lon, tz }));
  // Las ciudades de js/data-ciudades.js (por ahora, todos los municipios de Colombia) se suman sin repetir las de arriba.
  const extraCities = typeof window !== 'undefined' && Array.isArray(window.ASTRO_CIUDADES) ? window.ASTRO_CIUDADES : [];
  const knownCities = new Set(cities.map(city => city.id));
  // Un 1 al final de la fila marca una capital o una ciudad grande; las demás (minor) salen después en el buscador.
  for (const [id, name, country, lat, lon, tz, major] of extraCities) {
    if (!knownCities.has(id)) cities.push({ id, name, country, lat, lon, tz, minor: major !== 1 });
  }

  const SIGNS = [
    ['aries', 'Aries', 'mars', 'mars', '21 mar – 19 abr', 'iniciativa', 'valor', 'impulso'],
    ['tauro', 'Tauro', 'venus', 'venus', '20 abr – 20 may', 'constancia', 'placer', 'estabilidad'],
    ['geminis', 'Géminis', 'mercury', 'mercury', '21 may – 20 jun', 'curiosidad', 'diálogo', 'ingenio'],
    ['cancer', 'Cáncer', 'moon', 'moon', '21 jun – 22 jul', 'cuidado', 'memoria', 'refugio'],
    ['leo', 'Leo', 'sun', 'sun', '23 jul – 22 ago', 'creatividad', 'calidez', 'orgullo'],
    ['virgo', 'Virgo', 'mercury', 'mercury', '23 ago – 22 sep', 'detalle', 'método', 'servicio'],
    ['libra', 'Libra', 'venus', 'venus', '23 sep – 22 oct', 'equilibrio', 'belleza', 'acuerdo'],
    ['escorpio', 'Escorpio', 'pluto', 'mars', '23 oct – 21 nov', 'intensidad', 'profundidad', 'transformación'],
    ['sagitario', 'Sagitario', 'jupiter', 'jupiter', '22 nov – 21 dic', 'aventura', 'humor', 'sentido'],
    ['capricornio', 'Capricornio', 'saturn', 'saturn', '22 dic – 19 ene', 'ambición', 'paciencia', 'responsabilidad'],
    ['acuario', 'Acuario', 'uranus', 'saturn', '20 ene – 18 feb', 'originalidad', 'libertad', 'comunidad'],
    ['piscis', 'Piscis', 'neptune', 'jupiter', '19 feb – 20 mar', 'empatía', 'imaginación', 'entrega']
  ].map(([id, name, ruler, rulerTrad, dates, ...keywords], i) => ({
    i, id, name, glyph: String.fromCharCode(0x2648 + i) + '\uFE0E',
    element: ['fuego', 'tierra', 'aire', 'agua'][i % 4],
    modality: ['cardinal', 'fija', 'mutable'][i % 3],
    polarity: i % 2 === 0 ? 'activo' : 'receptivo',
    ruler, rulerTrad, dates, keywords
  }));

  const BODIES = [
    ['sun', 'Sol', '☉', 'Sol', 'un año'],
    ['moon', 'Luna', '☽', 'Luna', '27 días y un tercio'],
    ['mercury', 'Mercurio', '☿', 'Mer', 'un año, cerca del Sol'],
    ['venus', 'Venus', '♀', 'Ven', 'un año, cerca del Sol'],
    ['mars', 'Marte', '♂', 'Mar', 'unos dos años'],
    ['jupiter', 'Júpiter', '♃', 'Júp', '12 años'],
    ['saturn', 'Saturno', '♄', 'Sat', '29 años y medio'],
    ['uranus', 'Urano', '♅', 'Ura', '84 años'],
    ['neptune', 'Neptuno', '♆', 'Nep', '165 años'],
    ['pluto', 'Plutón', '♇', 'Plu', '248 años'],
    ['node', 'Nodo norte', '☊', 'Nodo', '18 años y medio']
  ].map(([id, name, glyph, short, period]) => ({ id, name, glyph: glyph + '\uFE0E', short, period }));

  // Everything a natal chart can show, by group. Points without a glyph that
  // phones draw reliably carry an empty glyph: the boards show `short` instead.
  const POINT_GROUPS = [
    { id: 'planetas', name: 'Planetas' },
    { id: 'puntos', name: 'Puntos' },
    { id: 'asteroides', name: 'Asteroides' },
    { id: 'centauros', name: 'Centauros y Eris' }
  ];
  const EXTRA_POINTS = [
    ['southnode', 'Nodo sur', '☋', 'NS', '18 años y medio', 'puntos'],
    ['lilith', 'Lilith', '⚸', 'Lil', '8 años y 10 meses', 'puntos'],
    ['fortune', 'Parte de la Fortuna', '⊗', 'PF', '', 'puntos'],
    ['misfortune', 'Parte del Infortunio', '', 'Inf', '', 'puntos'],
    ['vertex', 'Vértex', '', 'Vx', '', 'puntos'],
    ['ceres', 'Ceres', '⚳', 'Cer', '4 años y 7 meses', 'asteroides'],
    ['pallas', 'Palas', '⚴', 'Pal', '4 años y 7 meses', 'asteroides'],
    ['juno', 'Juno', '⚵', 'Jun', '4 años y 4 meses', 'asteroides'],
    ['vesta', 'Vesta', '⚶', 'Ves', '3 años y 8 meses', 'asteroides'],
    ['psyche', 'Psique', '', 'Psi', '5 años', 'asteroides'],
    ['eros', 'Eros', '', 'Ero', '1 año y 9 meses', 'asteroides'],
    ['icarus', 'Ícaro', '', 'Íca', '1 año y 1 mes', 'asteroides'],
    ['chiron', 'Quirón', '⚷', 'Qui', '50 años', 'centauros'],
    ['pholus', 'Pholus', '', 'Pho', '92 años', 'centauros'],
    ['nessus', 'Nessus', '', 'Nes', '122 años', 'centauros'],
    ['chariklo', 'Chariklo', '', 'Cha', '63 años', 'centauros'],
    ['eris', 'Eris', '', 'Eri', '559 años', 'centauros']
  ].map(([id, name, glyph, short, period, group]) => ({ id, name, glyph: glyph && glyph + '\uFE0E', short, period, group }));
  const POINTS = BODIES.map(body => ({ ...body, group: body.id === 'node' ? 'puntos' : 'planetas' }))
    .concat(EXTRA_POINTS);
  // Sensitive points never turn retrograde in the lists and only make conjunctions.
  const sensitivePoints = new Set(['node', 'southnode', 'lilith', 'fortune', 'misfortune', 'vertex']);

  const ASPECTS = [
    ['conjunction', 'Conjunción', 0, 8, 'neutro'],
    ['sextile', 'Sextil', 60, 4, 'armónico'],
    ['square', 'Cuadratura', 90, 7, 'tenso'],
    ['trine', 'Trígono', 120, 7, 'armónico'],
    ['quincunx', 'Quincuncio', 150, 2.5, 'ajuste'],
    ['opposition', 'Oposición', 180, 8, 'tenso']
  ].map(([id, name, angle, orb, nature]) => ({ id, name, angle, orb, nature }));

  function fmt(lon) {
    const totalMinutes = Math.floor(norm(lon) * 60);
    const sign = Math.floor(totalMinutes / 1800);
    const { name: signName, glyph } = SIGNS[sign];
    const deg = Math.floor(totalMinutes / 60) % 30;
    const min = totalMinutes % 60;
    const short = deg + '°' + String(min).padStart(2, '0') + '′';
    return { sign, signName, glyph, deg, min, text: short + ' ' + signName, short };
  }

  function positionRecord(id, lon, lat, speed) {
    const { sign, deg, min } = fmt(lon);
    return { id, lon, lat, speed, retro: !sensitivePoints.has(id) && speed < 0, sign, deg, min };
  }

  // Espenak–Meeus piecewise ΔT polynomials (seconds).
  function deltaT(year) {
    const u = (year - 1820) / 100;
    if (year < -500 || year >= 2150) return -20 + 32 * u ** 2;
    if (year >= 2050) return -20 + 32 * u ** 2 - 0.5628 * (2150 - year);
    if (year < 500) {
      const t = year / 100;
      return 10583.6 - 1014.41 * t + 33.78311 * t ** 2 - 5.952053 * t ** 3
        - 0.1798452 * t ** 4 + 0.022174192 * t ** 5 + 0.0090316521 * t ** 6;
    }
    if (year < 1600) {
      const t = (year - 1000) / 100;
      return 1574.2 - 556.01 * t + 71.23472 * t ** 2 + 0.319781 * t ** 3
        - 0.8503463 * t ** 4 - 0.005050998 * t ** 5 + 0.0083572073 * t ** 6;
    }
    if (year < 1700) {
      const t = year - 1600;
      return 120 - 0.9808 * t - 0.01532 * t ** 2 + t ** 3 / 7129;
    }
    if (year < 1800) {
      const t = year - 1700;
      return 8.83 + 0.1603 * t - 0.0059285 * t ** 2 + 0.00013336 * t ** 3 - t ** 4 / 1174000;
    }
    if (year < 1860) {
      const t = year - 1800;
      return 13.72 - 0.332447 * t + 0.0068612 * t ** 2 + 0.0041116 * t ** 3
        - 0.00037436 * t ** 4 + 0.0000121272 * t ** 5 - 0.0000001699 * t ** 6 + 0.000000000875 * t ** 7;
    }
    if (year < 1900) {
      const t = year - 1860;
      return 7.62 + 0.5737 * t - 0.251754 * t ** 2 + 0.01680668 * t ** 3
        - 0.0004473624 * t ** 4 + t ** 5 / 233174;
    }
    if (year < 1920) {
      const t = year - 1900;
      return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
    }
    if (year < 1941) {
      const t = year - 1920;
      return 21.20 + 0.84493 * t - 0.076100 * t ** 2 + 0.0020936 * t ** 3;
    }
    if (year < 1961) {
      const t = year - 1950;
      return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547;
    }
    if (year < 1986) {
      const t = year - 1975;
      return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718;
    }
    const t = year - 2000;
    if (year < 2005) {
      return 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3
        + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
    }
    return 62.92 + 0.32217 * t + 0.005589 * t ** 2;
  }

  function ttCenturies(day) {
    const date = fromJD(day);
    const year = date.getUTCFullYear();
    date.setUTCMonth(0, 1);
    date.setUTCHours(0, 0, 0, 0);
    const firstDay = jd(date);
    date.setUTCFullYear(year + 1);
    const decimalYear = year + (day - firstDay) / (jd(date) - firstDay);
    return (day - j2000 + deltaT(decimalYear) / 86400) / 36525;
  }

  // JPL approximate positions, Table 1 (1800–2050). Each pair of rows gives
  // a, e, I, L, longitude of perihelion and longitude of ascending node,
  // followed by their rates per Julian century.
  const orbitalElements = {
    mercury: [
      [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593],
      [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]
    ],
    venus: [
      [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255],
      [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]
    ],
    emb: [
      [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0],
      [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]
    ],
    mars: [
      [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
      [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]
    ],
    jupiter: [
      [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909],
      [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]
    ],
    saturn: [
      [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448],
      [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]
    ],
    uranus: [
      [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503],
      [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]
    ],
    neptune: [
      [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574],
      [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]
    ],
    pluto: [
      [39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684],
      [-0.00031596, 0.00005170, 0.00004818, 145.20780515, -0.04062942, -0.01183482]
    ]
  };
  const ephemerisIds = BODIES.map(body => body.id);
  const classicIds = new Set(ephemerisIds);
  const lightDaysPerAU = 0.005775518331436995;

  function heliocentricVector(id, time) {
    const [element, rate] = orbitalElements[id];
    const a = element[0] + rate[0] * time;
    const e = element[1] + rate[1] * time;
    const inclination = radians(element[2] + rate[2] * time);
    const meanLon = element[3] + rate[3] * time;
    const perihelion = element[4] + rate[4] * time;
    const node = element[5] + rate[5] * time;
    const argument = radians(perihelion - node);
    const meanAnomaly = radians(delta(meanLon, perihelion));
    let eccentricAnomaly = meanAnomaly + e * Math.sin(meanAnomaly);
    for (let i = 0; i < 10; i++) {
      const correction = (eccentricAnomaly - e * Math.sin(eccentricAnomaly) - meanAnomaly)
        / (1 - e * Math.cos(eccentricAnomaly));
      eccentricAnomaly -= correction;
      if (Math.abs(correction) < 1e-12) break;
    }
    const xOrbit = a * (Math.cos(eccentricAnomaly) - e);
    const yOrbit = a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);
    const alongNode = xOrbit * Math.cos(argument) - yOrbit * Math.sin(argument);
    const acrossNode = xOrbit * Math.sin(argument) + yOrbit * Math.cos(argument);
    const projected = acrossNode * Math.cos(inclination);
    const nodeCos = cosDeg(node);
    const nodeSin = sinDeg(node);
    return [
      alongNode * nodeCos - projected * nodeSin,
      alongNode * nodeSin + projected * nodeCos,
      acrossNode * Math.sin(inclination)
    ];
  }

  function sphericalPosition(x, y, z, longitudeCorrection, includeLatitude) {
    return {
      lon: norm(atan2Deg(y, x) + longitudeCorrection),
      lat: includeLatitude ? atan2Deg(z, Math.sqrt(x * x + y * y)) : 0
    };
  }

  function planetAt(id, time, earth, longitudeCorrection, includeLatitude) {
    const [x0, y0, z0] = heliocentricVector(id, time);
    const dx = x0 - earth[0];
    const dy = y0 - earth[1];
    const dz = z0 - earth[2];
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const [x, y, z] = heliocentricVector(id, time - distance * lightDaysPerAU / 36525);
    return sphericalPosition(x - earth[0], y - earth[1], z - earth[2], longitudeCorrection, includeLatitude);
  }

  // Meeus 47.A (longitude and distance) and 47.B (latitude). Argument
  // multipliers D, M, M′, F, then Σl and Σb in millionths of a degree
  // and Σr in metres.
  const lunarLongitudeTerms = [
    [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
    [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
    [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
    [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
    [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0],
    [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210],
    [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
    [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831],
    [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
    [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056],
    [1, 0, 1, 0, -2348, 6322], [2, -2, 0, 0, 2236, -9884], [0, 1, 2, 0, -2120, 5751],
    [0, 2, 0, 0, -2069, 0], [2, -2, -1, 0, 2048, -4950], [2, 0, 1, -2, -1773, 4130],
    [2, 0, 0, 2, -1595, 0], [4, -1, -1, 0, 1215, -3958], [0, 0, 2, 2, -1110, 0],
    [3, 0, -1, 0, -892, 3258], [2, 1, 1, 0, -810, 2616], [4, -1, -2, 0, 759, -1897],
    [0, 2, -1, 0, -713, -2117], [2, 2, -1, 0, -700, 2354], [2, 1, -2, 0, 691, 0],
    [2, -1, 0, -2, 596, 0], [4, 0, 1, 0, 549, -1423], [0, 0, 4, 0, 537, -1117],
    [4, -1, 0, 0, 520, -1571], [1, 0, -2, 0, -487, -1739], [2, 1, 0, -2, -399, 0],
    [0, 0, 2, -2, -381, -4421], [1, 1, 1, 0, 351, 0], [3, 0, -2, 0, -340, 0],
    [4, 0, -3, 0, 330, 0], [2, -1, 2, 0, 327, 0], [0, 2, 1, 0, -323, 1165],
    [1, 1, -1, 0, 299, 0], [2, 0, 3, 0, 294, 0], [2, 0, -1, -2, 0, 8752]
  ];
  const lunarLatitudeTerms = [
    [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693],
    [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271],
    [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266],
    [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
    [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463],
    [2, -1, 0, 1, 2211], [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870],
    [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794], [0, 0, 0, 3, -1749],
    [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
    [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335],
    [0, 0, 3, 1, 1107], [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
    [0, 0, 1, -3, 777], [4, 0, -2, 1, 671], [2, 0, 0, -3, 607],
    [2, 0, 2, -1, 596], [2, -1, 1, -1, 491], [2, 0, -2, 1, -451],
    [0, 0, 3, -1, 439], [2, 0, 2, 1, 422], [2, 0, -3, -1, 421],
    [2, 1, -1, 1, -366], [2, 1, 0, 1, -351], [4, 0, 0, 1, 331],
    [2, -1, 1, 1, 315], [2, -2, 0, -1, 302], [0, 0, 1, 3, -283],
    [2, 1, 1, -1, -229], [1, 1, 0, -1, 223], [1, 1, 0, 1, 223],
    [0, 1, -2, -1, -220], [2, 1, -1, -1, -220], [1, 0, 1, 1, -185],
    [2, -1, -2, -1, 181], [0, 1, 2, 1, -177], [4, 0, -2, -1, 176],
    [4, -1, -1, -1, 166], [1, 0, 1, -1, -164], [4, 0, 1, -1, 132],
    [1, 0, -1, -1, -119], [4, -1, 0, -1, 115], [2, -2, 0, 1, 107]
  ];

  function lunarSeries(terms, elongation, solarAnomaly, lunarAnomaly, latitudeArg, eccentricity, column = 4, wave = sinDeg) {
    const factors = [1, eccentricity, eccentricity * eccentricity];
    let sum = 0;
    for (const term of terms) {
      const coefficient = term[column];
      if (!coefficient) continue;
      const solarMultiple = term[1];
      const angle = term[0] * elongation + solarMultiple * solarAnomaly
        + term[2] * lunarAnomaly + term[3] * latitudeArg;
      sum += coefficient * factors[Math.abs(solarMultiple)] * wave(angle);
    }
    return sum;
  }

  // With includeDistance it also returns the distance from the Earth in km (Σr).
  function moonAt(t, meanLon, nutation, includeLatitude, includeDistance) {
    const elongation = norm(297.8501921 + 445267.1114034 * t - 0.0018819 * t ** 2
      + t ** 3 / 545868 - t ** 4 / 113065000);
    const solarAnomaly = norm(357.5291092 + 35999.0502909 * t - 0.0001536 * t ** 2 + t ** 3 / 24490000);
    const lunarAnomaly = norm(134.9633964 + 477198.8675055 * t + 0.0087414 * t ** 2
      + t ** 3 / 69699 - t ** 4 / 14712000);
    const latitudeArg = norm(93.2720950 + 483202.0175233 * t - 0.0036539 * t ** 2
      - t ** 3 / 3526000 + t ** 4 / 863310000);
    const eccentricity = 1 - 0.002516 * t - 0.0000074 * t ** 2;
    const a1 = 119.75 + 131.849 * t;
    const a2 = 53.09 + 479264.290 * t;
    const longitude = lunarSeries(lunarLongitudeTerms, elongation, solarAnomaly, lunarAnomaly, latitudeArg, eccentricity)
      + 3958 * sinDeg(a1) + 1962 * sinDeg(meanLon - latitudeArg) + 318 * sinDeg(a2);
    let latitude = 0;
    if (includeLatitude) {
      const a3 = 313.45 + 481266.484 * t;
      latitude = lunarSeries(lunarLatitudeTerms, elongation, solarAnomaly, lunarAnomaly, latitudeArg, eccentricity)
        - 2235 * sinDeg(meanLon) + 382 * sinDeg(a3)
        + 175 * sinDeg(a1 - latitudeArg) + 175 * sinDeg(a1 + latitudeArg)
        + 127 * sinDeg(meanLon - lunarAnomaly) - 115 * sinDeg(meanLon + lunarAnomaly);
    }
    const result = { lon: norm(meanLon + longitude / 1e6 + nutation), lat: latitude / 1e6 };
    if (includeDistance) {
      result.dist = 385000.56 + lunarSeries(lunarLongitudeTerms, elongation, solarAnomaly, lunarAnomaly,
        latitudeArg, eccentricity, 5, cosDeg) / 1000;
    }
    return result;
  }

  // What changes slowly with the date: the mean longitudes of the Moon and of
  // its node, the nutation in longitude and the shift from J2000 to the date.
  function frameAt(t) {
    const meanLunarLon = norm(218.3164477 + 481267.88123421 * t - 0.0015786 * t ** 2
      + t ** 3 / 538841 - t ** 4 / 65194000);
    const meanNode = norm(125.0445479 - 1934.1362891 * t + 0.0020754 * t ** 2
      + t ** 3 / 467441 - t ** 4 / 60616000);
    const meanSolarLon = 280.4665 + 36000.7698 * t;
    const nutation = (-17.20 * sinDeg(meanNode) - 1.32 * sinDeg(2 * meanSolarLon)
      - 0.23 * sinDeg(2 * meanLunarLon) + 0.21 * sinDeg(2 * meanNode)) / 3600;
    const precession = (5028.796 * t + 1.105 * t ** 2) / 3600;
    return { meanLunarLon, meanNode, nutation, precession, longitudeCorrection: precession + nutation };
  }

  // From the J2000 ecliptic to the mean ecliptic of the date, turning the whole
  // vector (IAU 2006 precession, Capitaine et al. 2003): objects far from the
  // ecliptic also shift in longitude when the ecliptic tilts.
  function precessEcliptic([x, y, z], t) {
    const tilt = radians((46.998973 * t - 0.0334926 * t ** 2 - 0.00012559 * t ** 3) / 3600);
    const axis = radians((629546.7936 - 867.95758 * t + 0.157992 * t ** 2) / 3600);
    const advance = radians((5028.796195 * t + 1.1054348 * t ** 2 + 0.00007964 * t ** 3) / 3600);
    const along = Math.cos(axis) * x + Math.sin(axis) * y;
    const across = -Math.sin(axis) * x + Math.cos(axis) * y;
    const raised = Math.cos(tilt) * across + Math.sin(tilt) * z;
    const turn = axis + advance;
    return [
      Math.cos(turn) * along - Math.sin(turn) * raised,
      Math.sin(turn) * along + Math.cos(turn) * raised,
      -Math.sin(tilt) * across + Math.cos(tilt) * z
    ];
  }

  // Mean Lilith: the Moon's mean apogee, 180° from the mean perigee L′ − M′,
  // carried from the plane of the mean lunar orbit onto the ecliptic, as Swiss
  // Ephemeris does.
  const lunarInclination = 5.1453964;
  function meanApogee(t, frame) {
    const lunarAnomaly = 134.9633964 + 477198.8675055 * t + 0.0087414 * t ** 2
      + t ** 3 / 69699 - t ** 4 / 14712000;
    const fromNode = radians(frame.meanLunarLon - lunarAnomaly + 180 - frame.meanNode);
    return {
      lon: norm(frame.meanNode + frame.nutation
        + atan2Deg(cosDeg(lunarInclination) * Math.sin(fromNode), Math.cos(fromNode))),
      lat: degrees(Math.asin(sinDeg(lunarInclination) * Math.sin(fromNode)))
    };
  }

  // The geocentric Moon in km, on the ecliptic of the date but with longitudes
  // counted from the J2000 equinox, so the axes barely turn.
  function moonVector(day) {
    const t = ttCenturies(day);
    const frame = frameAt(t);
    const { lon, lat, dist } = moonAt(t, frame.meanLunarLon, -frame.precession, true, true);
    const cosLat = cosDeg(lat);
    return [dist * cosLat * cosDeg(lon), dist * cosLat * sinDeg(lon), dist * sinDeg(lat)];
  }

  // True node and true Lilith: the node and the apogee of the Moon's osculating
  // orbit, the ellipse it would follow if only the Earth pulled on it from now on.
  const earthMoonGM = 403503.2356 * 86400 * 86400; // km³/day², Earth plus Moon (JPL)
  function osculatingMoon(day, frame) {
    const step = 0.005;
    const r = moonVector(day);
    const before = moonVector(day - step);
    const after = moonVector(day + step);
    const v = [0, 1, 2].map(i => (after[i] - before[i]) / (2 * step));
    const h = [r[1] * v[2] - r[2] * v[1], r[2] * v[0] - r[0] * v[2], r[0] * v[1] - r[1] * v[0]];
    const distance = Math.hypot(r[0], r[1], r[2]);
    const speed2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
    const radial = r[0] * v[0] + r[1] * v[1] + r[2] * v[2];
    // The eccentricity vector points to the perigee; the apogee is opposite.
    const e = [0, 1, 2].map(i => ((speed2 - earthMoonGM / distance) * r[i] - radial * v[i]) / earthMoonGM);
    return {
      node: norm(atan2Deg(h[0], -h[1]) + frame.longitudeCorrection),
      apogee: {
        lon: norm(atan2Deg(-e[1], -e[0]) + frame.longitudeCorrection),
        lat: degrees(Math.asin(-e[2] / Math.hypot(e[0], e[1], e[2])))
      }
    };
  }

  // Asteroids and centaurs from js/data-asteroides.js (NASA/JPL Horizons
  // osculating elements, see asteroides-src/build.js). The same file brings
  // Jupiter and Saturn, which the approximate elements put up to 8′ off.
  const asteroidIds = ['ceres', 'pallas', 'juno', 'vesta', 'psyche', 'eros', 'icarus',
    'chiron', 'pholus', 'nessus', 'chariklo', 'eris'];
  const asteroidSet = new Set(asteroidIds);
  const horizonsPlanets = new Set(['jupiter', 'saturn']);
  const asteroidSource = typeof window !== 'undefined' && window.ASTRO_ASTEROIDES ? window.ASTRO_ASTEROIDES : null;
  const asteroidOrbits = new Map();
  const lightSpeed = 1 / lightDaysPerAU; // AU per day
  const kmPerAU = 149597870.7;
  const moonMassShare = 1 / 82.30057; // Moon / (Earth + Moon)

  function asteroidOrbit(id) {
    if (asteroidOrbits.has(id)) return asteroidOrbits.get(id);
    const body = asteroidSource && asteroidSource.bodies[id];
    let orbit = null;
    if (body) {
      const { alphabet, quanta } = asteroidSource;
      const digits = new Map(Array.from(alphabet, (ch, i) => [ch, i]));
      const values = [];
      let value = 0;
      let scale = 1;
      for (const ch of body.data) {
        const digit = digits.get(ch);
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
      const count = body.count;
      const columns = [];
      for (let c = 0; c < 6; c++) {
        const column = values.slice(c * count, (c + 1) * count);
        if (body.order[c] === '2') for (let i = 2; i < count; i++) column[i] += column[i - 1];
        for (let i = 1; i < count; i++) column[i] += column[i - 1];
        columns.push(column.map(v => v * quanta[c]));
      }
      if (values.length === 6 * count) {
        orbit = { start: asteroidSource.start, step: body.step, count, end: body.end, gm: body.gm || asteroidSource.gm, columns };
      }
    }
    asteroidOrbits.set(id, orbit);
    return orbit;
  }

  function orbitEpoch(orbit, i) {
    return i < orbit.count - 1 ? orbit.start + i * orbit.step : orbit.end;
  }

  // Two-body position and velocity from the equinoctial elements of epoch i.
  function orbitState(orbit, i, time) {
    const [as, hs, ks, ps, qs, lambdas] = orbit.columns;
    const a = as[i];
    const h = hs[i];
    const k = ks[i];
    const p = ps[i];
    const q = qs[i];
    const motion = Math.sqrt(orbit.gm / (a * a * a));
    const meanLon = radians(lambdas[i]) + motion * (time - orbitEpoch(orbit, i));
    let F = meanLon + k * Math.sin(meanLon) - h * Math.cos(meanLon);
    for (let n = 0; n < 50; n++) {
      const correction = (F + h * Math.cos(F) - k * Math.sin(F) - meanLon) / (1 - h * Math.sin(F) - k * Math.cos(F));
      F -= correction;
      if (Math.abs(correction) < 1e-14) break;
    }
    const sinF = Math.sin(F);
    const cosF = Math.cos(F);
    const beta = 1 / (1 + Math.sqrt(1 - h * h - k * k));
    const x = a * ((1 - h * h * beta) * cosF + h * k * beta * sinF - k);
    const y = a * ((1 - k * k * beta) * sinF + h * k * beta * cosF - h);
    const rate = motion * a / (1 - h * sinF - k * cosF);
    const vx = rate * (h * k * beta * cosF - (1 - h * h * beta) * sinF);
    const vy = rate * ((1 - k * k * beta) * cosF - h * k * beta * sinF);
    const s2 = 1 + p * p + q * q;
    const f = [(1 - p * p + q * q) / s2, 2 * p * q / s2, -2 * p / s2];
    const g = [2 * p * q / s2, (1 + p * p - q * q) / s2, 2 * q / s2];
    return {
      r: [x * f[0] + y * g[0], x * f[1] + y * g[1], x * f[2] + y * g[2]],
      v: [vx * f[0] + vy * g[0], vx * f[1] + vy * g[1], vx * f[2] + vy * g[2]]
    };
  }

  // Heliocentric J2000 position at a TDB date. Kepler from the epoch before,
  // plus a cubic Hermite correction that reaches the next epoch's real position
  // and velocity: the perturbations between epochs are smooth.
  function asteroidVector(id, time) {
    const orbit = asteroidOrbit(id);
    if (!orbit || !(time >= orbit.start && time <= orbit.end)) return null;
    const i = Math.min(Math.floor((time - orbit.start) / orbit.step), orbit.count - 2);
    const t0 = orbitEpoch(orbit, i);
    const span = orbitEpoch(orbit, i + 1) - t0;
    const s = (time - t0) / span;
    const here = orbitState(orbit, i, time).r;
    const guess = orbitState(orbit, i, t0 + span);
    const truth = orbitState(orbit, i + 1, t0 + span);
    const grow = s * s * (3 - 2 * s);
    const bend = span * s * s * (s - 1);
    return [0, 1, 2].map(c => here[c] + (truth.r[c] - guess.r[c]) * grow + (truth.v[c] - guess.v[c]) * bend);
  }

  // The Earth's centre (not the Earth–Moon barycentre) and its velocity, J2000.
  function earthAt(t, frame) {
    const barycentre = heliocentricVector('emb', t);
    const moon = moonAt(t, frame.meanLunarLon, -frame.precession, true, true);
    const reach = moonMassShare * moon.dist / kmPerAU;
    const cosLat = cosDeg(moon.lat);
    const later = heliocentricVector('emb', t + 0.5 / 36525);
    const earlier = heliocentricVector('emb', t - 0.5 / 36525);
    return {
      position: [
        barycentre[0] - reach * cosLat * cosDeg(moon.lon),
        barycentre[1] - reach * cosLat * sinDeg(moon.lon),
        barycentre[2] - reach * sinDeg(moon.lat)
      ],
      velocity: [later[0] - earlier[0], later[1] - earlier[1], later[2] - earlier[2]]
    };
  }

  // Apparent geocentric position: light-time, annual aberration, precession
  // and nutation.
  function asteroidAt(id, t, frame, earth, includeLatitude) {
    const time = j2000 + t * 36525;
    const [ex, ey, ez] = earth.position;
    let target = asteroidVector(id, time);
    for (let pass = 0; pass < 2 && target; pass++) {
      const distance = Math.hypot(target[0] - ex, target[1] - ey, target[2] - ez);
      target = asteroidVector(id, time - distance * lightDaysPerAU);
    }
    if (!target) return null;
    const dx = target[0] - ex;
    const dy = target[1] - ey;
    const dz = target[2] - ez;
    const distance = Math.hypot(dx, dy, dz);
    const [vx, vy, vz] = earth.velocity;
    const [x, y, z] = precessEcliptic([
      dx / distance + vx / lightSpeed,
      dy / distance + vy / lightSpeed,
      dz / distance + vz / lightSpeed
    ], t);
    return sphericalPosition(x, y, z, frame.nutation, includeLatitude);
  }

  // opts.node and opts.lilith: 'true' for the osculating (true) node and Lilith,
  // anything else for the mean ones. Asteroids outside the data come back null.
  function ephemerisAt(day, ids, includeLatitude = true, opts) {
    const t = ttCenturies(day);
    const frame = frameAt(t);
    const { meanLunarLon, meanNode, nutation, longitudeCorrection } = frame;
    const result = {};
    let earth;
    let osculating;
    let geocentre;
    const osculatingOrbit = () => osculating || (osculating = osculatingMoon(day, frame));
    for (const id of ids) {
      if (id === 'moon') {
        result[id] = moonAt(t, meanLunarLon, nutation, includeLatitude);
      } else if (id === 'node' || id === 'southnode') {
        const lon = opts && opts.node === 'true' ? osculatingOrbit().node : meanNode;
        result[id] = { lon: id === 'node' ? lon : norm(lon + 180), lat: 0 };
      } else if (id === 'lilith') {
        result[id] = opts && opts.lilith === 'true' ? osculatingOrbit().apogee : meanApogee(t, frame);
      } else if (asteroidSet.has(id)) {
        if (!geocentre) geocentre = earthAt(t, frame);
        result[id] = asteroidAt(id, t, frame, geocentre, includeLatitude);
      } else if (id === 'sun' || orbitalElements[id]) {
        // Jupiter and Saturn as the asteroids while the Horizons data covers the date.
        if (horizonsPlanets.has(id) && asteroidOrbit(id)) {
          if (!geocentre) geocentre = earthAt(t, frame);
          const precise = asteroidAt(id, t, frame, geocentre, includeLatitude);
          if (precise) {
            result[id] = precise;
            continue;
          }
        }
        if (!earth) earth = heliocentricVector('emb', t);
        if (id === 'sun') {
          const [x, y, z] = earth;
          const aberration = -20.4898 / (3600 * Math.sqrt(x * x + y * y + z * z));
          result[id] = sphericalPosition(-x, -y, -z, longitudeCorrection + aberration, includeLatitude);
        } else {
          result[id] = planetAt(id, t, earth, longitudeCorrection, includeLatitude);
        }
      }
    }
    return result;
  }

  function speedAt(day, id) {
    const ids = [id];
    const earlier = ephemerisAt(day - 0.25, ids, false);
    const later = ephemerisAt(day + 0.25, ids, false);
    return delta(later[id].lon, earlier[id].lon) / 0.5;
  }

  // opts.ids picks the bodies (the classic ten and the node by default);
  // opts.node and opts.lilith as in ephemerisAt.
  function positions(date, opts) {
    const day = typeof date === 'number' ? date : jd(date);
    const ids = opts && opts.ids ? opts.ids : ephemerisIds;
    const current = ephemerisAt(day, ids, true, opts);
    const earlier = ephemerisAt(day - 0.25, ids, false, opts);
    const later = ephemerisAt(day + 0.25, ids, false, opts);
    const result = {};
    for (const id of ids) {
      if (!current[id] || !earlier[id] || !later[id]) continue;
      const { lon, lat } = current[id];
      const speed = delta(later[id].lon, earlier[id].lon) / 0.5;
      result[id] = positionRecord(id, lon, lat, speed);
    }
    return result;
  }

  function obliquity(day) {
    const t = (day - j2000) / 36525;
    return (84381.448 + t * (-46.815 + t * (-0.00059 + t * 0.001813))) / 3600;
  }

  function gmst(day) {
    const elapsed = day - j2000;
    const t = elapsed / 36525;
    return norm(280.46061837 + 360.98564736629 * elapsed
      + t * t * (0.000387933 - t / 38710000));
  }

  function lst(day, lonEast) {
    return norm(gmst(day) + lonEast);
  }

  function eclipticAtRA(ra, cosEps) {
    return norm(atan2Deg(sinDeg(ra), cosDeg(ra) * cosEps));
  }

  function ascAfterMC(asc, mc) {
    const arc = norm(asc - mc);
    return arc > 0 && arc < 180 ? asc : norm(asc + 180);
  }

  function angles(date, lat, lonEast) {
    const day = jd(date);
    const ramc = lst(day, lonEast);
    const eps = obliquity(day);
    const cosEps = cosDeg(eps);
    const mc = eclipticAtRA(ramc, cosEps);
    const horizon = -(sinDeg(ramc) * cosEps + Math.tan(radians(lat)) * sinDeg(eps));
    const asc = ascAfterMC(norm(atan2Deg(cosDeg(ramc), horizon)), mc);
    // The Vertex: where the prime vertical meets the ecliptic in the west
    // (Swiss Ephemeris: the ascendant of the co-latitude at RAMC − 90°). In the
    // tropics that point can fall east of the meridian; then it is the other one.
    let vertex = norm(atan2Deg(-cosDeg(ramc), cosEps * sinDeg(ramc) - sinDeg(eps) / Math.tan(radians(lat))));
    if (delta(vertex, mc) > 0) vertex = norm(vertex + 180);
    return { asc, mc, dsc: norm(asc + 180), ic: norm(mc + 180), ramc, vertex };
  }

  function porphyry(asc, ic, dsc, mc) {
    const axes = [asc, ic, dsc, mc];
    return axes.flatMap((start, i) => {
      const third = norm(axes[(i + 1) % 4] - start) / 3;
      return [start, norm(start + third), norm(start + 2 * third)];
    });
  }

  function bisect(low, high, atLow, evaluate, tolerance) {
    if (atLow === 0) return low;
    if (evaluate(high) === 0) return high;
    const negativeAtLow = atLow < 0;
    while (high - low > tolerance) {
      const mid = (low + high) / 2;
      const value = evaluate(mid);
      if (value === 0) return mid;
      if ((value < 0) === negativeAtLow) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  }

  function placidusCusps(axes, lat, eps) {
    const { asc, ic, dsc, mc, ramc } = axes;
    const cosEps = cosDeg(eps);
    const tangentProduct = Math.tan(radians(lat)) * Math.tan(radians(eps));

    function solve(fraction, nocturnal) {
      function residual(raOffset) {
        // On the ecliptic, tan(declination) = tan(obliquity) × sin(right ascension).
        const dsa = degrees(Math.acos(-tangentProduct * sinDeg(ramc + raOffset)));
        return raOffset - (nocturnal ? 180 - fraction * (180 - dsa) : fraction * dsa);
      }
      const low = residual(0);
      const high = residual(180);
      if (!(low < 0 && high > 0)) return NaN;
      const offset = bisect(0, 180, low, residual, 1e-8);
      if (!(Math.abs(residual(offset)) < 1e-7)) return NaN;
      return eclipticAtRA(ramc + offset, cosEps);
    }

    const h11 = solve(1 / 3, false);
    const h12 = solve(2 / 3, false);
    const h2 = solve(2 / 3, true);
    const h3 = solve(1 / 3, true);
    const cusps = [asc, h2, h3, ic, norm(h11 + 180), norm(h12 + 180),
      dsc, norm(h2 + 180), norm(h3 + 180), mc, h11, h12];
    let previous = 0;
    for (const cusp of cusps.slice(1)) {
      const offset = norm(cusp - asc);
      if (!(offset > previous)) return null;
      previous = offset;
    }
    return cusps;
  }

  function houses(date, lat, lonEast, system = 'placidus') {
    const axes = angles(date, lat, lonEast);
    const { asc, ic, dsc, mc } = axes;
    if (system === 'equal' || system === 'whole') {
      const start = system === 'equal' ? asc : Math.floor(asc / 30) * 30;
      const cusps = Array.from({ length: 12 }, (_, i) => norm(start + i * 30));
      return { cusps, system, fallback: false };
    }
    if (system === 'placidus' && Math.abs(lat) <= 66) {
      const cusps = placidusCusps(axes, lat, obliquity(jd(date)));
      if (cusps) return { cusps, system, fallback: false };
    }
    if (system === 'placidus' || system === 'porphyry') {
      return { cusps: porphyry(asc, ic, dsc, mc), system: 'porphyry', fallback: system === 'placidus' };
    }
    throw new RangeError('Sistema de casas desconocido: ' + system);
  }

  function houseOf(lon, cusps) {
    const offset = norm(lon - cusps[0]);
    for (let i = 11; i > 0; i--) {
      if (offset >= norm(cusps[i] - cusps[0])) return i + 1;
    }
    return 1;
  }

  function aspects(listA, listB, opts) {
    if (listB && !Array.isArray(listB)) {
      opts = listB;
      listB = undefined;
    }
    const scale = opts && opts.orbScale != null ? opts.orbScale : 1;
    const other = listB || listA;
    // The new points (asteroids, Lilith, parts, Vertex…) only aspect the classic
    // bodies, with 3° at most; sensitive points only by conjunction, as the node.
    const result = [];
    for (let i = 0; i < listA.length; i++) {
      const a = listA[i];
      for (let j = listB ? 0 : i + 1; j < other.length; j++) {
        const b = other[j];
        const separation = delta(a.lon, b.lon);
        const angle = Math.abs(separation);
        const extraA = !classicIds.has(a.id);
        const extraB = !classicIds.has(b.id);
        if (extraA && extraB) continue;
        const node = sensitivePoints.has(a.id) || sensitivePoints.has(b.id);
        const luminary = a.id === 'sun' || a.id === 'moon' || b.id === 'sun' || b.id === 'moon';
        for (const type of ASPECTS) {
          if (node && type.angle !== 0) continue;
          const allowed = node ? 3 : extraA || extraB ? Math.min(type.orb, 3) : type.orb + (luminary ? 1 : 0);
          const error = angle - type.angle;
          const orb = Math.abs(error);
          if (orb <= allowed * scale) {
            const angleRate = Math.sign(separation) * (a.speed - b.speed);
            result.push({ a: a.id, b: b.id, type: type.id, angle, orb, applying: error * angleRate < 0 });
          }
        }
      }
    }
    return result.sort((a, b) => a.orb - b.orb);
  }

  const phaseNames = [
    'Luna nueva', 'Creciente', 'Cuarto creciente', 'Gibosa creciente',
    'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Menguante'
  ];
  const phaseTypes = ['newmoon', 'firstquarter', 'fullmoon', 'lastquarter'];
  const sunOnly = ['sun'];
  const moonOnly = ['moon'];
  const luminaries = ['sun', 'moon'];
  const slowBodies = BODIES.filter(body => body.id !== 'node' && body.id !== 'moon');
  const slowIds = slowBodies.map(body => body.id);
  const planetIds = slowIds.slice(1);

  function moonPhase(date) {
    const { sun, moon } = ephemerisAt(jd(date), luminaries, false);
    const elong = norm(moon.lon - sun.lon);
    const name = phaseNames[Math.floor((elong + 22.5) / 45) % phaseNames.length];
    return { elong, illum: (1 - cosDeg(elong)) / 2, name, waxing: elong < 180 };
  }

  function angularCrossing(left, right, before, after, spacing, evaluate, visit, tolerance = minute) {
    const motion = delta(after, before);
    if (motion === 0) return;
    const forward = motion > 0;
    const boundary = spacing * (forward ? Math.floor(before / spacing) + 1 : Math.ceil(before / spacing) - 1);
    const end = before + motion;
    if (forward ? end < boundary : end > boundary) return;
    const time = bisect(left, right, delta(before, boundary), day => delta(evaluate(day), boundary), tolerance);
    visit(time, norm(boundary), forward);
  }

  function findEvents(dateStart, dateEnd, opts = {}) {
    const start = jd(dateStart);
    const end = jd(dateEnd);
    const result = [];

    function emit(day, type, body, sign, text, details) {
      result.push({ date: fromJD(day), jd: day, type, body, sign, text, ...details });
    }

    function phase(day, boundary) {
      const index = boundary / 90;
      const { moon } = ephemerisAt(day, moonOnly);
      const sign = Math.floor(moon.lon / 30);
      const inSign = ' en ' + SIGNS[sign].name;
      emit(day, phaseTypes[index], 'moon', sign, phaseNames[index * 2] + inSign);
      if (index === 0 && Math.abs(moon.lat) < 1.5) {
        emit(day, 'eclipse', 'sun', sign, 'Eclipse solar' + inSign);
      }
      if (index === 2 && Math.abs(moon.lat) < 1) {
        emit(day, 'eclipse', 'moon', sign, 'Eclipse lunar' + inSign);
      }
    }

    function ingress(body, day, boundary, forward) {
      const sign = (boundary / 30 + (forward ? 0 : 11)) % 12;
      const name = body.id === 'sun' ? 'El Sol' : body.id === 'moon' ? 'La Luna' : body.name;
      emit(day, 'ingress', body.id, sign, name + ' entra en ' + SIGNS[sign].name);
    }

    function moonSample(day) {
      const { sun, moon } = ephemerisAt(day, luminaries, false);
      return { elong: norm(moon.lon - sun.lon), lon: moon.lon };
    }

    function scanMoon() {
      let left = start;
      let before = moonSample(left);
      if (before.elong % 90 === 0) phase(left, before.elong);
      if (opts.moon && before.lon % 30 === 0) ingress(BODIES[1], left, before.lon, true);
      while (left < end) {
        const right = Math.min(left + 0.25, end);
        const after = moonSample(right);
        angularCrossing(left, right, before.elong, after.elong, 90, day => moonSample(day).elong, phase);
        if (opts.moon) {
          angularCrossing(left, right, before.lon, after.lon, 30,
            day => ephemerisAt(day, moonOnly, false).moon.lon,
            (day, boundary, forward) => ingress(BODIES[1], day, boundary, forward));
        }
        left = right;
        before = after;
      }
    }

    function dailySample(day) {
      const now = ephemerisAt(day, slowIds, false);
      const prev = ephemerisAt(day - 0.25, planetIds, false);
      const next = ephemerisAt(day + 0.25, planetIds, false);
      for (const id of planetIds) {
        now[id].speed = delta(next[id].lon, prev[id].lon) / 0.5;
      }
      return now;
    }

    function scanPlanets() {
      let left = start;
      let before = dailySample(left);
      while (left < end) {
        const right = Math.min(left + 1, end);
        const after = dailySample(right);
        for (const body of slowBodies) {
          const id = body.id;
          const read = day => ephemerisAt(day, [id], false)[id].lon;
          const report = (day, boundary, forward) => ingress(body, day, boundary, forward);
          const a = before[id];
          const b = after[id];
          if (left === start && a.lon % 30 === 0) {
            report(left, a.lon, a.speed == null || a.speed >= 0);
          }
          if ((a.speed < 0 && b.speed >= 0) || (a.speed > 0 && b.speed <= 0)) {
            const turn = bisect(left, right, a.speed, day => speedAt(day, id), minute);
            const lon = read(turn);
            const sign = Math.floor(lon / 30);
            const dir = a.speed > 0 ? 'R' : 'D';
            const suffix = dir === 'R' ? ' se pone retrógrado en ' + SIGNS[sign].name : ' retoma el movimiento directo';
            emit(turn, 'station', id, sign, body.name + suffix, { dir });
            angularCrossing(left, turn, a.lon, lon, 30, read, report);
            angularCrossing(turn, right, lon, b.lon, 30, read, report);
          } else {
            angularCrossing(left, right, a.lon, b.lon, 30, read, report);
          }
        }
        left = right;
        before = after;
      }
    }

    if (end >= start) {
      scanMoon();
      scanPlanets();
    }
    return result.sort((a, b) => a.jd - b.jd);
  }

  function returnDates(read, target, start, end, step) {
    const matches = [];
    let left = start;
    let before = norm(read(left) - target);
    if (before === 0) matches.push(fromJD(left));
    while (left < end) {
      const right = Math.min(left + step, end);
      const after = norm(read(right) - target);
      angularCrossing(left, right, before, after, 360, day => norm(read(day) - target),
        day => matches.push(fromJD(day)), returnTolerance);
      left = right;
      before = after;
    }
    return matches;
  }

  function solarReturn(natalSunLon, year, nearMonthDay) {
    const start = jd(utcDate(year, 1, 1));
    const end = jd(new Date(utcDate(year + 1, 1, 1).getTime() - 1));
    const matches = returnDates(day => ephemerisAt(day, sunOnly, false).sun.lon, natalSunLon, start, end, 5);
    if (matches.length < 2 || !nearMonthDay) return matches[0] || new Date(NaN);

    let monthDay = nearMonthDay;
    if (nearMonthDay instanceof Date) {
      monthDay = [nearMonthDay.getUTCMonth() + 1, nearMonthDay.getUTCDate()];
    } else if (typeof nearMonthDay === 'string') {
      monthDay = nearMonthDay.split('-').map(Number);
    } else if (!Array.isArray(nearMonthDay)) {
      monthDay = [nearMonthDay.m || nearMonthDay.month, nearMonthDay.d || nearMonthDay.day];
    }
    const [month, day] = monthDay;
    const hint = utcDate(year, month, day);
    return matches.reduce((best, date) => Math.abs(date - hint) < Math.abs(best - hint) ? date : best);
  }

  function lunarReturn(natalMoonLon, afterDate) {
    const start = jd(afterDate);
    const read = day => ephemerisAt(day, moonOnly, false).moon.lon;
    const matches = returnDates(read, natalMoonLon, start, start + 32, 1);
    for (let date of matches) {
      // Round to the first millisecond on or after the crossing so a subsequent search advances a cycle.
      if (delta(read(jd(date)), natalMoonLon) < 0) date = new Date(date.getTime() + 1);
      if (date > afterDate) return date;
    }
    return new Date(NaN);
  }

  function midpoint(a, b) {
    return norm(b + delta(a, b) / 2);
  }

  function composite(posA, posB) {
    const result = {};
    for (const id of Object.keys(posA)) {
      const a = posA[id];
      const b = posB[id];
      if (b) {
        result[id] = positionRecord(id, midpoint(a.lon, b.lon), (a.lat + b.lat) / 2, (a.speed + b.speed) / 2);
      }
    }
    return result;
  }

  function compositeAngles(angA, angB) {
    const mc = midpoint(angA.mc, angB.mc);
    const asc = ascAfterMC(midpoint(angA.asc, angB.asc), mc);
    const result = { asc, mc, dsc: norm(asc + 180), ic: norm(mc + 180) };
    if (Number.isFinite(angA.ramc) && Number.isFinite(angB.ramc)) {
      result.ramc = midpoint(angA.ramc, angB.ramc);
    }
    return result;
  }

  // Parts of Fortune and Misfortune. With mode 'reverse' (day ≠ night) they flip
  // when the Sun is below the horizon.
  function lots(pos, asc, mode) {
    const night = mode === 'reverse' && norm(pos.sun.lon - asc) < 180;
    return {
      night,
      fortune: norm(night ? asc + pos.sun.lon - pos.moon.lon : asc + pos.moon.lon - pos.sun.lon),
      misfortune: norm(night ? asc + pos.saturn.lon - pos.mars.lon : asc + pos.mars.lon - pos.saturn.lon)
    };
  }

  // opts.points: extra points to add (ids from POINTS); opts.node and opts.lilith
  // ('true' or 'mean'); opts.parts ('same' or 'reverse').
  function chartAt(date, lat, lon, system, opts = {}) {
    const wanted = new Set(opts.points || []);
    const ids = ephemerisIds.concat(Array.from(wanted).filter(id => !classicIds.has(id)
      && (id === 'southnode' || id === 'lilith' || asteroidSet.has(id))));
    const pos = positions(date, { ids, node: opts.node, lilith: opts.lilith });
    const chartAngles = angles(date, lat, lon);
    const chartHouses = houses(date, lat, lon, system);
    if (wanted.has('fortune') || wanted.has('misfortune')) {
      const parts = lots(pos, chartAngles.asc, opts.parts);
      if (wanted.has('fortune')) pos.fortune = positionRecord('fortune', parts.fortune, 0, 0);
      if (wanted.has('misfortune')) pos.misfortune = positionRecord('misfortune', parts.misfortune, 0, 0);
    }
    if (wanted.has('vertex')) pos.vertex = positionRecord('vertex', chartAngles.vertex, 0, 0);
    const list = Object.values(pos);
    const houseOfBody = Object.fromEntries(list.map(body => [body.id, houseOf(body.lon, chartHouses.cusps)]));
    return { date, jd: jd(date), positions: pos, angles: chartAngles, houses: chartHouses,
      aspects: aspects(list), houseOfBody };
  }

  function chart({ y, m, d, hh, mi, tz, lat, lon, system }, opts) {
    return chartAt(localToUTC({ y, m, d, hh, mi, tz }), lat, lon, system, opts);
  }

  // Dates the asteroid data covers (null without js/data-asteroides.js).
  const asteroidSpan = asteroidSource ? {
    from: fromJD(asteroidSource.start),
    to: fromJD(Math.min(...asteroidIds.filter(id => asteroidSource.bodies[id]).map(id => asteroidSource.bodies[id].end)))
  } : null;

  const api = {
    jd, fromJD, offsetMinutes, localToUTC, deltaT,
    cities, SIGNS, BODIES, POINTS, POINT_GROUPS, ASPECTS, positions,
    obliquity, gmst, lst, angles, houses, houseOf,
    aspects, moonPhase, findEvents, solarReturn, lunarReturn,
    midpoint, composite, compositeAngles, fmt, chart, chartAt, lots, asteroidSpan, norm, delta
  };
  return api;
}
