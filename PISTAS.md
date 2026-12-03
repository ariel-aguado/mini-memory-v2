# 💡 Pistas — Clase 5

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · ¡A jugar!

**Ves un error que dice `'___' has already been declared`.** Es normal: quedan los dos huecos `___` del `const { … }`.

1. El tablero necesita la lista de cartas para dibujar. Cuando una carta avisa, alguien tiene que darla vuelta.
2. Mirá el `return` de `useMemoryGame.ts`: ahí están los nombres de todo lo que da el cerebro.
3. `const { cardList, flipCard, moves, restart } = …` y `<Board :card-list="cardList" @flip-card="flipCard" />`.

**`useMemoryGame is not defined`.** El archivo tiene que estar en la carpeta `composables/`: así Nuxt lo encuentra solo.

## Misión 2 · Las reglas del turno

1. Leé el paso "comparar": usa `a` y `b`. ¿En qué paso se crean `a` y `b`?
2. "Bloquear" tiene que pasar antes de comparar: mientras se espera para tapar, nadie puede tocar otra carta.
3. Un orden que funciona: bloquear → contar → sacar las dos cartas → comparar.

**Ves `Cannot access 'a' before initialization` en la consola.** Estás comparando antes de sacar las cartas del turno.

**Después de encontrar un par, no puedo tocar más cartas.** "Bloquear" quedó después de "comparar": el juego desbloquea al encontrar el par y enseguida vuelve a bloquear.

**Se pueden dar vuelta 3 cartas.** ¿Quién bloquea mientras se espera? `canFlip.value = false` va antes de comparar.

## Misión 3 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. `flipCard` no reemplaza la lista `selection`: le agrega una carta con `push`. La lista por fuera sigue siendo la misma.
3. Sin `deep`, el `watch` solo se entera si cambiás la lista entera. Con `deep: true` mira también lo de adentro.

**Las cartas no se tapan nunca.** ¿Se dispara el `watch`? Poné un `console.log('watch')` adentro y mirá la consola. Si no aparece, falta `{ deep: true }`.

**Volví a poner `deep` y el juego quedó raro.** Recargá la página (F5): empieza una partida nueva.

## Misión 4 · Reiniciar la partida

1. Reiniciar es volver a como estaba todo al empezar.
2. Mirá cómo se crean arriba: `buildDeck(pares)`, `ref(0)`, `ref([])` y `ref(true)`. Acá no se crean de nuevo: se cambia lo que hay adentro con `.value`.
3. `buildDeck(pares)`, `0`, `[]` y `true`.

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-5-solucion
