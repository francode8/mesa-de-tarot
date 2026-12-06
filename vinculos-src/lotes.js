// Qué claves lleva cada lote de textos de Vínculos. Lo usan check.js y build.js.
'use strict';
const PLANETAS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const NOMBRES = { sun: 'Sol', moon: 'Luna', mercury: 'Mercurio', venus: 'Venus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno', uranus: 'Urano', neptune: 'Neptuno', pluto: 'Plutón' };
const SIGNOS = ['aries', 'tauro', 'geminis', 'cancer', 'leo', 'virgo', 'libra', 'escorpio', 'sagitario', 'capricornio', 'acuario', 'piscis'];
const FAMILIAS = ['conjuncion', 'armonia', 'tension'];
// Urano, Neptuno y Plutón entre sí son aspectos de generación: la pantalla no los muestra.
const LENTOS = new Set(['uranus', 'neptune', 'pluto']);
const LARGO = { signos: [40, 65], casas: [40, 70], compuesta: [40, 65], compsignos: [35, 60] };

const pares = a => PLANETAS.slice(PLANETAS.indexOf(a)).filter(b => !(LENTOS.has(a) && LENTOS.has(b))).map(b => a + '-' + b);
const TODOS_PARES = PLANETAS.flatMap(pares);
const porSigno = list => list.flatMap(p => SIGNOS.map(s => p + '.' + s));
const porCasa = list => list.flatMap(p => Array.from({ length: 12 }, (_, i) => p + '.' + (i + 1)));
const RAPIDOS = PLANETAS.slice(0, 5), DESPACIO = PLANETAS.slice(5);

const EJEMPLOS = {
  pares: ['sun-moon', 'venus-mars'],
  signos: ['venus.acuario', 'moon.cancer'],
  casas: ['venus.7', 'saturn.4'],
  compuesta: ['sun.10', 'moon.4']
};
const sin = (kind, keys) => keys.filter(k => !EJEMPLOS[kind].includes(k));

const LOTES = {
  ejemplos: EJEMPLOS,
  'pares-sol': { kind: 'pares', keys: sin('pares', pares('sun')) },
  'pares-luna': { kind: 'pares', keys: sin('pares', pares('moon')) },
  'pares-mercurio': { kind: 'pares', keys: sin('pares', pares('mercury')) },
  'pares-venus': { kind: 'pares', keys: sin('pares', pares('venus')) },
  'pares-marte': { kind: 'pares', keys: sin('pares', pares('mars')) },
  'pares-lentos': { kind: 'pares', keys: sin('pares', [...pares('jupiter'), ...pares('saturn')]) },
  'signos-a': { kind: 'signos', keys: sin('signos', porSigno(RAPIDOS)) },
  'signos-b': { kind: 'signos', keys: sin('signos', porSigno(DESPACIO)) },
  'casas-a': { kind: 'casas', keys: sin('casas', porCasa(RAPIDOS)) },
  'casas-b': { kind: 'casas', keys: sin('casas', porCasa(DESPACIO)) },
  'compuesta-a': { kind: 'compuesta', keys: sin('compuesta', porCasa(RAPIDOS)) },
  'compuesta-b': { kind: 'compuesta', keys: sin('compuesta', porCasa(DESPACIO)) },
  // Planetas de la compuesta por signo: hablan de la relación, no de una persona.
  'compsignos-a': { kind: 'compsignos', keys: porSigno(RAPIDOS) },
  'compsignos-b': { kind: 'compsignos', keys: porSigno(DESPACIO) }
};

module.exports = { PLANETAS, NOMBRES, SIGNOS, FAMILIAS, LENTOS, LARGO, TODOS_PARES, porSigno, porCasa, LOTES, EJEMPLOS };
