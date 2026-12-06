# Revisión: que primero se entienda qué significa la carta

Los textos de tu lote ya están escritos, pero tienen un problema de enfoque. Muchos párrafos empiezan con una escena cotidiana muy concreta (un mensaje, un turno de trabajo, una cena) y tardan en decir qué significa la carta, o no lo dicen nunca con claridad. Suenan a consejos de coaching más que a la explicación de una carta de tarot. Quien abre la ficha quiere entender la carta: qué representa en el tarot, por qué, y cómo se nota en su vida.

Reescribe desde cero `derecho`, `invertida`, `amor`, `trabajo` y `espiritual` de cada carta de tu lote siguiendo el patrón de abajo. Puedes reutilizar las ideas buenas de la versión actual. `escena` y `pregunta` se quedan como están, salvo que encuentres un error. Escribe solo en `detalle-src/<lote>.json`.

## Patrón

**derecho[0]**: en la primera o la segunda frase, nombra la carta y di qué significa al derecho en términos de tarot: qué representa, qué tema o energía trae (apóyate en kw y up de `js/data-mayores.js` o `js/data-menores.js`). Después explica de dónde le viene ese sentido (un detalle de la imagen, el número, el elemento, el rango de la corte o su lugar en el viaje del Loco) y cómo se nota en la vida, con uno o dos ejemplos breves y reconocibles presentados como posibilidades («puede ser…», «suele aparecer cuando…»).

**derecho[1]**: matices que ayuden a leerla bien. Elige lo que más aporte a esa carta: su sombra incluso al derecho, en qué se diferencia de cartas parecidas, cómo cambia en el pasado o en el futuro de una tirada, el momento o el ritmo que marca, qué te pide.

**invertida[0]**: en las dos primeras frases, di qué significa esta carta invertida (su energía bloqueada, en exceso, retrasada o vivida hacia dentro; apóyate en kwr y rev), nombrándola o diciendo que sale invertida. Luego un ejemplo breve. **invertida[1]**, si lo escribes: qué hacer con eso.

**amor**, **trabajo**, **espiritual**: la primera frase dice qué indica la carta en ese ámbito; la segunda o la tercera añade un matiz o un consejo. Si tu versión actual es solo un consejo práctico, reescríbela.

## Ejemplo del cambio

Antes (El Mago, derecho[0]): «Si llevas semanas pensando en ofrecer un servicio y ya sabes hacer la parte más difícil, El Mago te pide que elijas a quién se lo vas a proponer y le muestres una primera versión.»

Después: «El Mago es la voluntad puesta en marcha: tienes lo que hace falta para convertir una idea en algo real. Sobre su mesa están los símbolos de los cuatro palos, la pasión, las emociones, la mente y los recursos materiales, y con una mano apunta al cielo y con la otra a la tierra, como quien baja una intención al mundo concreto. Cuando sale en una tirada, suele marcar el momento de empezar algo por iniciativa propia: presentar un proyecto, pedir lo que quieres o mostrar un talento que tenías guardado.»

`detalle-src/ejemplos.json` (El Loco y el Tres de Espadas) sigue este orden.

## Qué conservar

- El tono cálido y cercano, el tuteo y las observaciones finas que ya tenías.
- Las reglas de estilo y las extensiones de `ENCARGO.md`; `check.js` las comprueba, además de que la carta se nombre al principio.
- Ejemplos sencillos que cualquiera reconozca. Evita los rebuscados o con detalles muy específicos (horarios, trámites, chats concretos), y no encadenes varias anécdotas seguidas.

## Verificación

Ejecuta `node detalle-src/check.js detalle-src/<lote>.json` hasta que diga OK. Después relee cada carta y comprueba que alguien que no sabe tarot entendería qué significa leyendo solo la primera frase de `derecho` y la primera de `invertida`.

Al final responde con un resumen corto.
