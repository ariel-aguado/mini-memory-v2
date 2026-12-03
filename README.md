# 🧩 Mini Memory — Clase 6: Marcador y reloj

Hoy el juego te dice cómo vas: un **marcador** que cambia entre "Jugando" y "¡Victoria!" (`v-if` / `v-else`)
y un **reloj** que cuenta cada segundo (`setInterval`, `watch` de una prop, `onUnmounted`).

> **Idea clave:** un componente también tiene que limpiar lo que deja abierto.

## Cómo se trabaja

1. Cada **🧩 MISIÓN** es un bloque de código comentado (o un hueco `___` a la vista).
   Borrá las líneas **⛔ provisorias**, seleccioná el bloque y apretá **Ctrl+/** (Cmd+/ en Mac).
2. Resolvé el desafío, guardá (**Ctrl+S**) y mirá el **🚦 semáforo** debajo del juego.
3. ¿Te trabaste? Abrí [`PISTAS.md`](./PISTAS.md) y usá las pistas **en orden**.

## Las misiones

| # | Tipo | Dónde | Qué hacés |
|---|---|---|---|
| 1 | Huecos | `components/ScoreBoard.vue` | Las props del marcador y el `v-if` de la victoria |
| 2 | Huecos | `components/Timer.vue` | `start`: un `setInterval` que suma un segundo |
| 3 | Bug a propósito | `components/Timer.vue` | El reloj no arranca: encontrá el error del `watch` |
| 4 | Predecí | `components/Timer.vue` | ¿Qué pasa con dos relojes a la vez? |

**Para cerrar:** jugá una partida completa y anotá tu tiempo.

> 📝 Vas a notar que al reiniciar, el reloj no vuelve a 00:00. No es un error tuyo: lo arreglamos en la Clase 8.

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: el festejo (confeti, ventana de victoria y récord).
