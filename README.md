# Mesa de Tarot

Una mesa para leer y aprender el tarot Rider-Waite-Smith: baraja, saca cartas del abanico, colócalas en una tirada y lee lo que significan.

**Abrir la app:** https://francode8.github.io/mesa-de-tarot/

## Qué tiene

- **Mesa:** ocho tiradas (una carta; pasado, presente y futuro; situación, obstáculo y consejo; sí o no con hasta cuatro opciones; relación; herradura; cruz celta y mesa libre). Cada carta puede salir al derecho o invertida.
- **Biblioteca:** las 78 cartas con su significado al derecho e invertidas, su elemento, astrología, numerología y simbolismo.
- **Aprender:** carta del día, tarjetas de estudio que repiten más las que te cuestan y un quiz.
- **Guías:** cómo está hecho el mazo, los palos y sus elementos, los números, la corte, las invertidas y cómo leer cada tirada.
- **Historial:** tus tiradas guardadas, con la pregunta y tus notas.

El progreso, el historial y la carta del día se guardan en el navegador. No hay servidor ni cuentas.

## Usarla en tu ordenador

Es una página estática, sin dependencias. Sirve la carpeta con cualquier servidor local, por ejemplo:

```
python3 -m http.server 8765
```

y abre http://localhost:8765.

## Créditos

- Cartas: mazo Rider-Waite-Smith de 1909, ilustrado por Pamela Colman Smith. Escaneos de dominio público de [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Rider-Waite-Smith_tarot_deck_(TaionWC)).
- Tipografías: Inter Tight, Big Shoulders Display y Space Mono, de Google Fonts.
