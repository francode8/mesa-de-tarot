# Encargo: textos de Vínculos (sinastría y carta compuesta)

La app es una mesa de tarot con una sección de astrología en español. En **Vínculos** se comparan las cartas natales de dos personas (sinastría) y se calcula la carta compuesta de la relación. Hasta ahora cada aspecto se explicaba con una sola frase genérica. Ahora queremos lecturas largas y concretas que tengan en cuenta el planeta, el aspecto, el signo y la casa.

La pantalla arma cada lectura juntando piezas. Para «Venus de Martina en trígono con Marte de Joaquín» muestra:

1. el texto del par Venus–Marte en su versión de **armonía** (archivo `pares-*`);
2. una frase sobre el tipo de aspecto y su orbe (la escribe el código);
3. «La Venus de Martina está en Acuario» + el texto de Venus en Acuario (archivo `signos-*`);
4. «Cae en la casa 5 de Joaquín» + el texto de Venus en la casa 5 de otra persona (archivo `casas-*`);
5. lo mismo para el Marte de Joaquín;
6. la pregunta «Para conversar» del par.

En la carta compuesta, cada planeta muestra su texto de signo propio de la compuesta (archivo `compsignos-*`) y el de su casa en la compuesta (archivo `compuesta-*`).

## Tu lote

El encargo te dice qué lote escribir. Escribe **solo** el archivo `vinculos-src/<lote>.json` y no toques ningún otro archivo. Antes de terminar, comprueba tu lote con:

```
node vinculos-src/check.js vinculos-src/<lote>.json
```

y corrige hasta que diga «ok». Lee primero `vinculos-src/ejemplos.json`: tiene un ejemplo de cada tipo de texto con el tono y la extensión que buscamos. Esas claves ya están escritas: no las repitas en tu lote.

Planetas (clave → nombre): sun Sol, moon Luna, mercury Mercurio, venus Venus, mars Marte, jupiter Júpiter, saturn Saturno, uranus Urano, neptune Neptuno, pluto Plutón.
Signos (clave): aries, tauro, geminis, cancer, leo, virgo, libra, escorpio, sagitario, capricornio, acuario, piscis.
Casas: 1 la identidad y el cuerpo, 2 el dinero y lo que se valora, 3 la comunicación y el entorno cercano, 4 el hogar y las raíces, 5 la creatividad, el juego y el romance, 6 la rutina, el trabajo diario y la salud, 7 la pareja y los socios, 8 la intimidad, lo compartido y las crisis, 9 los viajes, los estudios y las creencias, 10 la vocación y la imagen pública, 11 las amistades y los proyectos, 12 lo oculto, el descanso y lo que no se dice.

## Formato de cada lote

**pares-*** (aspectos entre un planeta de cada persona). Clave `planetaA-planetaB` en el orden de la lista de planetas (`sun-moon`, `venus-mars`, `venus-venus`). `{1}` es el nombre de la persona dueña del primer planeta y `{2}` el de la dueña del segundo; en los pares de un mismo planeta (`venus-venus`) son simplemente las dos personas. Cada par tiene tres versiones:

```json
"venus-mars": {
  "conjuncion": { "texto": ["párrafo 1", "párrafo 2"], "pregunta": "¿...?" },
  "armonia":    { "texto": ["párrafo 1", "párrafo 2"], "pregunta": "¿...?" },
  "tension":    { "texto": ["párrafo 1", "párrafo 2"], "pregunta": "¿...?" }
}
```

- `conjuncion`: los dos planetas en el mismo punto, se funden y se potencian.
- `armonia`: vale para trígono y sextil (fluye, se apoyan). No nombres «trígono» ni «sextil».
- `tension`: vale para cuadratura y oposición (fricción, polaridad, atracción por contraste). No nombres «cuadratura» ni «oposición».
- Párrafo 1: en la primera o la segunda frase nombra los dos planetas con su dueño («la Venus de {1} y el Marte de {2}») y di qué pasa entre ellos con este contacto. Explica por qué: qué representa cada planeta y cómo se combinan.
- Párrafo 2: cómo se vive el contacto. Describe dos o tres formas típicas en que aparece (en las decisiones, el dinero, la casa, la intimidad, las discusiones, los reencuentros, el trabajo en común), qué suele sentir o hacer cada persona cuando los planetas son distintos, el riesgo y qué les ayuda. Sin escenas inventadas: nada de historias con aficiones, objetos o planes concretos («hacer mermelada para regalar», «un taller de cerámica», «un club de lectura»).
- Las tres versiones de un par tienen que ser claramente distintas, no la misma idea con otro adjetivo.
- `pregunta`: una pregunta para que las dos personas conversen.

**signos-*** (un planeta en un signo). Clave `planeta.signo` (`venus.acuario`). Un párrafo sobre el planeta de una persona (la compuesta tiene sus propios textos en `compsignos-*`), así que no nombres personas ni hables de «la relación» como dueña: empieza por lo esencial, qué busca ese planeta en ese signo y con qué estilo se expresa (nombra con palabras simples las cualidades del signo que se notan), y sigue con lo que aporta en un vínculo y lo que le cuesta. Urano, Neptuno y Plutón pasan años en cada signo: di en media frase que lo comparte una generación y céntrate en cómo se nota en los vínculos.

En `signos`, `casas` y `compuesta` no empieces repitiendo el título: la pantalla ya pone encima «Venus de Martina en Acuario», «Cae en la casa 7 de Joaquín» o «Sol compuesto en Libra, casa 10». Entra directo en lo que significa, y varía cómo terminas: no cierres todos los textos con la misma fórmula («En un vínculo pide…»).

**casas-*** (superposición: el planeta de una persona cae en una casa de la otra). Clave `planeta.casa` (`venus.7`). `{p}` es la dueña del planeta y `{c}` la dueña de la casa; usa los dos. Di qué despierta o activa {p} en ese ámbito de la vida de {c} (nombra de qué trata la casa), cómo lo vive {c}, con lo bueno y lo difícil, y qué les ayuda.

**compuesta-*** (planeta de la carta compuesta en una casa). Clave `planeta.casa` (`sun.10`). La carta compuesta es la carta de la relación misma: habla de «la relación», «el vínculo» o «ustedes», sin nombres. Di qué tema de la relación se juega en esa casa, qué aporta ese planeta allí, cuál es el riesgo y qué les conviene.

**compsignos-*** (planeta de la carta compuesta en un signo). Clave `planeta.signo` (`venus.acuario`). Igual que `compuesta`, habla de la relación y no de una persona: cómo vive la relación ese planeta con el estilo del signo, qué aporta, qué le cuesta y qué ayuda. No nombres casas ni repitas «compuesto». En Urano, Neptuno y Plutón di en media frase que es un rasgo que comparte su generación.

## Extensión

| Texto | Palabras |
|---|---|
| pares: `texto` | 120–180 en total, cada párrafo al menos 45 |
| pares: `pregunta` | 8–25, entre ¿ y ? |
| signos | 40–65 |
| casas | 40–70 |
| compuesta | 40–65 |
| compsignos | 35–60 |

## Estilo

- Español neutro y cercano. Para hablar de las dos personas a la vez usa «ustedes» o «les»; nunca «vosotros», «os» ni «usted».
- El vínculo puede ser de pareja, amistad, familia o trabajo. Escribe para que sirva a todos; cuando un contacto sea sobre todo romántico o sexual (Venus–Marte, Marte–Plutón), dilo con naturalidad sin dar por hecho que son pareja.
- **Sin marcar el género de nadie.** Las personas pueden ser de cualquier género. No uses adjetivos ni participios con género para describir a {1}, {2}, {p} o {c} («{2} se siente segura», «{1} queda herido»): reformula con sustantivos o con «le» («a {2} le da seguridad», «{1} siente seguridad»). Evita «los dos», «ambos», «juntos», «el otro», «el uno al otro»: usa «las dos personas», «cada quien», «en compañía», «la otra persona», «mutuamente».
- Nada de fatalismo ni de promesas: la astrología describe tendencias. Lo difícil se cuenta con respeto y con una salida.
- Primero el significado, después cómo se nota. Concreto pero general: nombra situaciones que reconoce cualquier vínculo (horarios, dinero, mensajes, la casa, la familia, el sexo, los proyectos, las discusiones), no escenas con aficiones, objetos o lugares inventados. Si das un ejemplo, que sea de una frase y típico, no una historia.
- Prohibido: guiones largos o medios, puntos suspensivos, signos de exclamación, comillas rectas o inglesas (usa «»), markdown, muletillas («es importante», «cabe destacar», «en definitiva», «en resumen», «sumérgete», «tapiz», «no es casualidad», «empoderar»).
- Varía los comienzos: dentro de un lote, el mismo campo no puede empezar con las mismas tres palabras en más de tres claves.
- Como mucho una vez por texto la estructura «no es X, sino Y», y como mucho dos veces la palabra «energía».

## Revisión (segunda pasada)

La primera versión de los lotes pasa el check, pero muchos textos fallan en lo principal: en lugar de explicar qué significa el contacto o la posición, gastan la mitad del texto en una escena inventada («Si {1} disfruta hacer mermelada para regalar, {2} quizá sugiera venderla en una feria…», «Si les dan ganas de aprender cerámica…», «Compartir con {p} el gusto por los libros puede darle a {c} ganas de organizar un club de lectura»). Esas escenas no sirven a quien lee: son arbitrarias, no valen para todos los vínculos y dejan sin explicar la astrología. Quien abre la lectura quiere entender qué significa, qué aporta, qué cuesta y qué hacer.

Al revisar un lote:

- Reescribe cada texto para que explique el significado con profundidad: qué representa cada planeta, cómo se combina con el otro planeta, signo o casa, qué se siente en el vínculo, lo bueno, lo difícil y qué ayuda. Mira el tono de `ejemplos.json`.
- Conserva las frases de la versión actual que ya explican bien el significado; elimina las escenas inventadas y sustitúyelas por situaciones generales reconocibles.
- Cada texto tiene que ser específico: Venus en Aries no puede servir para Marte en Aries, ni la casa 5 para la casa 11. Usa lo propio de cada planeta, signo y casa.
- En los pares, las tres versiones (`conjuncion`, `armonia`, `tension`) tienen que contar cosas distintas, y el párrafo 2 no empieza con «Tal vez», «Quizá», «Puede que» ni con una hipótesis del tipo «Si {1} propone…».
- Revisa también la `pregunta`: que se pueda conversar en cualquier tipo de vínculo y que salga del tema del texto.
