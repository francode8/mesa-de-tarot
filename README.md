# Mesa de Tarot

Una mesa para leer y aprender el tarot Rider-Waite-Smith: baraja, saca cartas del abanico, colócalas en una tirada y lee lo que significan.

**Abrir la app:** https://francode8.github.io/mesa-de-tarot/

## Qué tiene

- **Mesa:** ocho tiradas (una carta; pasado, presente y futuro; situación, obstáculo y consejo; sí o no con hasta cuatro opciones; relación; herradura; cruz celta y mesa libre). Cada carta puede salir al derecho o invertida.
- **Biblioteca:** las 78 cartas. Cada ficha describe la escena, explica con ejemplos qué significa la carta al derecho e invertida, qué dice del amor, el trabajo y lo espiritual, y termina con una pregunta para pensar. También trae su elemento, astrología, numerología y simbolismo.
- **Aprender:** carta del día, tarjetas de estudio que repiten más las que te cuestan y un quiz.
- **Guías:** cómo está hecho el mazo, los palos y sus elementos, los números, la corte, las invertidas y cómo leer cada tirada.
- **Historial:** tus tiradas guardadas, con la pregunta y tus notas.
- **Astrología:** el cielo de hoy, la carta natal con tránsitos y revolución solar, vínculos (sinastría y carta compuesta), una biblioteca de signos, planetas, casas y aspectos, y ejercicios para aprender. Se abre con el botón Astrología, junto al nombre.

El progreso, el historial y la carta del día se guardan en el navegador. No hay servidor ni cuentas.

## Usarla en tu ordenador

Es una página estática, sin dependencias. Sirve la carpeta con cualquier servidor local, por ejemplo:

```
python3 -m http.server 8765
```

y abre http://localhost:8765.

Las pantallas de astrología se escriben en `astro-src/boards` y se generan con `node astro-src/build.js`, que actualiza `js/astro-boards.js` y `css/astro-boards.css`.

Los significados largos de las cartas se escriben en `detalle-src/*.json`, un archivo por grupo de cartas. `node detalle-src/check.js detalle-src/<archivo>.json` revisa la extensión y el estilo de un archivo, y `node detalle-src/build.js` los junta en `js/data-detalle.js`. Las pautas de redacción están en `detalle-src/ENCARGO.md` y `detalle-src/REVISION.md`.

Las lecturas de Vínculos (aspectos entre dos personas, planetas por signo y por casa, y la carta compuesta) se escriben en `vinculos-src/*.json`, un archivo por lote. `node vinculos-src/check.js vinculos-src/<lote>.json` revisa la extensión y el estilo de un lote, y `node vinculos-src/build.js` los junta en `js/data-vinculos.js`. Las pautas de redacción están en `vinculos-src/ENCARGO.md`.

Las ciudades que se suman a la lista corta del motor salen de `ciudades-src/`. Por ahora son todos los municipios de Colombia, tomados del CSV oficial del DANE (`ciudades-src/colombia-divipola.csv`). `node ciudades-src/build.js` genera `js/data-ciudades.js`.

## Créditos

- Cartas: mazo Rider-Waite-Smith de 1909, ilustrado por Pamela Colman Smith. Escaneos de dominio público de [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Rider-Waite-Smith_tarot_deck_(TaionWC)).
- Tipografías: Inter Tight, Big Shoulders Display, Space Mono y Noto Sans Symbols, de Google Fonts.
- Cálculos astronómicos: fórmulas de Jean Meeus (*Astronomical Algorithms*), las posiciones aproximadas de los planetas publicadas por el JPL y los polinomios de ΔT de Espenak y Meeus.
- Municipios de Colombia: DANE, [DIVIPOLA - Códigos municipios](https://www.datos.gov.co/d/gdxc-w37w), con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). La lista adaptada (`ciudades-src/colombia-divipola.csv` y `js/data-ciudades.js`) se comparte con la misma licencia.
