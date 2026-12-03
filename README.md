# 🧩 Mini Memory — Clase 5: Las reglas y ¡a jugar!

Hoy las piezas sueltas se convierten en un juego: la página conecta el **cerebro** con el **tablero**,
el juego **compara pares** y **tapa** los distintos (`watch` y `setTimeout`), y se puede **reiniciar**.

> **Idea clave:** `computed` calcula, `watch` reacciona.

## Cómo se trabaja

1. Cada **🧩 MISIÓN** es un bloque de código comentado. Borrá las líneas **⛔ provisorias**,
   seleccioná el bloque y apretá **Ctrl+/** (Cmd+/ en Mac).
2. Resolvé el desafío, guardá (**Ctrl+S**) y mirá el **🚦 semáforo** debajo del juego.
3. ¿Te trabaste? Abrí [`PISTAS.md`](./PISTAS.md) y usá las pistas **en orden**.

## Las misiones

| # | Tipo | Dónde | Qué hacés |
|---|---|---|---|
| 1 | Huecos | `pages/index.vue` | Conectás el cerebro con el tablero |
| 2 | Ordenar | `composables/useMemoryGame.ts` | Ordenás los pasos del turno: bloquear, contar, sacar las cartas, comparar |
| 3 | Predecí | `composables/useMemoryGame.ts` | ¿Qué pasa si el `watch` no mira "a fondo" (`deep`)? |
| 4 | Huecos | `composables/useMemoryGame.ts` | Completás `restart` |

**Para cerrar:** ¡jugá partidas completas! ¿En cuántos movimientos ganás?

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: marcador y reloj.
