# 💡 Pistas — Clase 4

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Antes de empezar: los errores que vas a ver

- **Pantalla "500" que dice `___ is not defined`.** Te quedó un hueco sin completar. Cuando lo completes y guardes, la página vuelve sola.
- **`has already been declared`.** Te quedó una línea ⛔ provisoria: hay dos variables con el mismo nombre. Borrá la provisoria.

## Misión 1 · La memoria del juego

1. `useMemoryGame` recibe los pares cuando lo llaman. Mirá la primera línea de la función: `useMemoryGame = (pares: CardSeed[])`.
2. `buildDeck` necesita los pares para armar el mazo. Y una partida nueva empieza sin movimientos.
3. `buildDeck(pares)` y `ref(0)`.

## Misión 2 · Lo que se calcula solo

1. Un par son 2 cartas. Una carta encontrada tiene `matched: true`.
2. `totalPairs` es la cantidad de cartas dividida por 2. `matchesFound` cuenta las cartas con `matched` y divide por 2. `isWin` compara lo encontrado con el total.
3. `/ 2`, `card.matched` y `totalPairs.value`.

**"Pares" muestra `NaN` o un número raro.** ¿Por cuánto estás dividiendo? Un par son 2 cartas.

## Misión 3 · Dar vuelta una carta

1. Tocá un botón: no pasa nada. Leé `flipCard` línea por línea. ¿Qué línea busca la carta?
2. `cardList` es un `ref`: una caja. En el script, para usar lo que hay adentro, hay que abrirla.
3. Falta `.value`: `cardList.value[payload.position]`.

**¿Por qué no dio error?** La caja cerrada no tiene una carta en el lugar `payload.position`: da `undefined`, y la línea siguiente dice "si no hay carta, salí". Por eso no pasa nada.

## Misión 4 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. `isWin` es un `computed`. ¿Qué datos usa para calcularse?
3. Un `computed` se recalcula solo cuando cambian los datos que usa. Nadie tiene que "actualizarlo".

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-4-solucion
