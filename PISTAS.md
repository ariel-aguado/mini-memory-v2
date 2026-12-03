# 💡 Pistas — Clase 7

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · La ventana de victoria

**Ves un error que dice `Unresolvable type`.** Quedan huecos `___` en la interface de `ResultsModal.vue`.

1. `open` responde sí o no. `seconds` es una cantidad.
2. En la página: ¿qué variable dice si la ventana está abierta? ¿Dónde se guardan los segundos? ¿Qué función arranca otra partida?
3. `open: boolean`, `seconds: number`. En la página: `:open="modalOpen"`, `:seconds="seconds"` y `@play-again="handlePlayAgain"`.

**La ventana no aparece al ganar.** ¿Quién pone `modalOpen` en `true`? Mirá la Misión 2.

## Misión 2 · El festejo

1. `onWin(() => {` abre el bloque y `})` lo cierra. Lo demás va adentro.
2. Adentro van las tres cosas que pasan al ganar: parar el reloj, tirar confeti y abrir la ventana.
3. `onWin(() => {` · `timerRunning.value = false` · `launchConfetti()` · `modalOpen.value = true` · `})`.

## Misión 3 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. Nuxt arma la página dos veces: primero en el servidor y después en el navegador. ¿Hay `localStorage` en el servidor?
3. Afuera de `onMounted`, la línea corre en el servidor y falla: error 500. Según la computadora, el mensaje dice `localStorage is not defined` o `Cannot read properties of undefined (reading 'getItem')`. Los dos quieren decir lo mismo: en el servidor no hay `localStorage`. `onMounted` corre solo en el navegador.


**La página quedó en "500" y no vuelve.** Devolvé la línea adentro de `onMounted`, guardá y recargá (F5).

## Misión 4 · El récord que nunca aparece

1. La ventana dice "nuevo récord" si tu tiempo es menor que `recordAnterior`. Leé el `onWin` del récord: ¿cuándo se guarda `recordAnterior`?
2. Para cuando se guarda `recordAnterior`, `bestScore` ya cambió: ya es tu tiempo nuevo. Tu tiempo nunca es menor que sí mismo.
3. La línea `recordAnterior.value = bestScore.value` tiene que ir **primera**, antes del `if`.

**Para probar sin jugar mil partidas:** F12 → Application → Local Storage → `mini-memory:best-score` → poné `999`. Recargá y ganá.

**El récord se pierde al recargar.** ¿Lo guardaste o solo lo leíste? Hace falta `localStorage.setItem`.

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-7-solucion
