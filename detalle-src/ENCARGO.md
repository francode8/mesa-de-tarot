# Encargo: textos ampliados de las cartas

La app es una mesa de tarot Rider-Waite-Smith en español que tutea a quien la usa. Cada carta ya tiene textos cortos en `js/data-mayores.js` y `js/data-menores.js` (kw, kwr, up, rev, love, work, spirit, symbols, advice). Ahora queremos una explicación mucho más larga y con más contexto, para la ficha de cada carta y para el panel de lectura.

## Tu lote

El encargo te dice qué lote escribir. Escribe **solo** el archivo `detalle-src/<lote>.json`. No toques ningún otro archivo del proyecto.

| Lote | Cartas | Ids |
|---|---|---|
| mayores-a | El Mago a La Rueda de la Fortuna | m01 … m10 |
| mayores-b | La Justicia a El Mundo | m11 … m21 |
| bastos | As a Rey de Bastos | bastos01 … bastos14 |
| copas | As a Rey de Copas | copas01 … copas14 |
| espadas | As a Rey de Espadas, sin el Tres | espadas01, espadas02, espadas04 … espadas14 |
| oros | As a Rey de Oros | oros01 … oros14 |

Ids: los mayores son `m` + el número con dos cifras (`m08` es La Fuerza, `m11` La Justicia: numeración Rider-Waite). En los menores, el número es la posición dentro del palo en `js/data-menores.js`: 01 As, 02 a 10, 11 Sota, 12 Caballero, 13 Reina, 14 Rey.

## Formato

Un objeto JSON con una entrada por id, en orden, con estos siete campos y ningún otro:

```json
{
  "m01": {
    "escena": "un párrafo",
    "derecho": ["párrafo 1", "párrafo 2"],
    "invertida": ["párrafo 1", "párrafo 2 (opcional)"],
    "amor": ["al derecho", "invertida"],
    "trabajo": ["al derecho", "invertida"],
    "espiritual": ["al derecho", "invertida"],
    "pregunta": "¿…?"
  }
}
```

JSON válido en UTF-8, sangría de dos espacios, cada texto en una sola línea.

## Modelo

`detalle-src/ejemplos.json` tiene El Loco (`m00`) y el Tres de Espadas (`espadas03`) escritos completos. Son el modelo de tono, extensión y estructura. No copies sus frases ni sus giros.

## Qué va en cada campo

**escena** (un párrafo de 90 a 140 palabras). Qué se ve en la carta Rider-Waite-Smith (personajes, gestos, objetos, paisaje, colores) y qué lugar ocupa en la historia del mazo.
- Arcanos mayores: la etapa del viaje del Loco. Qué deja atrás la carta anterior y qué prepara la siguiente.
- Menores numeradas: qué significa el número dentro del palo (`NUM_MEAN` en `js/app.js`) y el elemento del palo (Bastos, Fuego; Copas, Agua; Espadas, Aire; Oros, Tierra). Cómo continúa la carta anterior del mismo palo. Puedes nombrar su decanato (`DECANS` en `js/app.js`) en una frase, sin extenderte.
- Cartas de la corte: el rango (`COURT` en `js/app.js`: la Sota aprende y trae mensajes, el Caballero actúa y busca, la Reina domina por dentro, el Rey domina por fuera) combinado con el palo, y qué tipo de persona o actitud puede representar en una tirada.
- Los detalles de la imagen tienen que ser los de la carta original de Rider-Waite-Smith. Apóyate en el campo `symbols` de la carta. Si no estás seguro de un detalle, no lo menciones.

**derecho** (dos párrafos, 150 a 220 palabras en total). Qué significa al derecho. Primer párrafo: la idea central y cómo se nota en situaciones cotidianas concretas (una conversación, una decisión, una relación, el trabajo) y qué te pide. Segundo párrafo: matices, eligiendo lo que más aporte a esa carta: la sombra que puede tener incluso al derecho, cómo se lee en el pasado o en el futuro, en qué se diferencia de cartas parecidas, el ritmo o el momento que señala.

**invertida** (uno o dos párrafos, 105 a 170 palabras en total). La misma energía bloqueada, en exceso, retrasada o vuelta hacia dentro, con ejemplos concretos y qué hacer con ella. Invertida no quiere decir mala: nada de catastrofismo.

**amor**, **trabajo**, **espiritual** (`[al derecho, invertida]`, de 30 a 65 palabras cada texto). Dos o tres frases concretas. En amor, piensa en quien tiene pareja y en quien no. Trabajo incluye el dinero.

**pregunta** (una frase de 8 a 25 palabras que empieza por ¿ y termina en ?). Una pregunta para reflexionar, dirigida a quien lee.

## Coherencia

Lo que escribas tiene que cuadrar con kw, kwr, up, rev, love, work, spirit, symbols y advice de la carta en los archivos de datos. Amplíalo; no lo contradigas.

## Estilo

- Español neutro de Latinoamérica, con tuteo. Nada de usted ni vosotros.
- Escribe como alguien que sabe de tarot y se lo explica a una amiga: claro, cálido, concreto. Mezcla frases cortas y largas.
- Texto original: no copies ni parafrasees de cerca libros o webs.
- Sin guion largo (—) ni medio (–), sin puntos suspensivos, sin signos de exclamación, sin comillas rectas (usa «»), sin markdown, listas ni emojis.
- Evita las muletillas de texto generado: «en definitiva», «cabe destacar», «es importante», «en resumen», «en conclusión», «sumérgete», «tapiz», «no es casualidad», «empoderar». «Invita» como mucho una vez por carta y «esta carta» como mucho dos. La estructura «no es X, sino Y» como mucho una vez por carta. No encadenes enumeraciones de tres en tres.
- No empieces los textos con «En el amor», «En el trabajo», «En lo espiritual», «Al derecho», «Al revés» ni «Invertida»: el título de la sección ya lo dice. Varía cómo empiezan los párrafos de una carta a otra.
- No marques el género de quien lee (preparado o preparada, tú mismo o tú misma, listo o lista): reformula la frase.
- Nada de predicciones fatalistas ni de consejos médicos, legales o financieros tajantes. La Muerte habla de transformación y La Torre de un derrumbe que libera. En temas delicados (duelo, salud mental, deudas) sugiere apoyo con naturalidad.
- Nombra las cartas como en los datos: El Mago, La Sacerdotisa, el Ocho de Copas.

## Verificación

Cuando termines, ejecuta `node detalle-src/check.js detalle-src/<lote>.json` y corrige hasta que diga OK. Después relee tus textos buscando detalles de la imagen inventados y frases que se repitan entre cartas.

Al final responde con un resumen corto: cartas escritas y cualquier duda que te haya quedado.
