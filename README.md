# 🧩 Mini Memory — Clase 4: La memoria del juego

Hoy el juego aprende a **recordar** (el mazo y los movimientos, con `ref`),
a **calcular solo** (pares encontrados y victoria, con `computed`) y a **dar vuelta una carta**.

> **Idea clave:** cambiás el dato y la pantalla se entera sola.
> **Regla del `.value`:** en el script se abre la caja (`moves.value`); en el template, Vue la abre solo (`{{ moves }}`).

## Cómo se trabaja

1. Abrí `composables/useMemoryGame.ts`. Cada **🧩 MISIÓN** es un bloque de código comentado.
2. Borrá las líneas **⛔ provisorias** de la misión, seleccioná el bloque y apretá **Ctrl+/** (Cmd+/ en Mac).
3. Resolvé el desafío: completar huecos `___`, encontrar un error o predecir.
4. Guardá (**Ctrl+S**) y mirá el **🚦 semáforo** de la página.
5. ¿Te trabaste? Abrí [`PISTAS.md`](./PISTAS.md) y usá las pistas **en orden**.

## Las misiones

| # | Tipo | Qué hacés |
|---|---|---|
| 1 | Huecos | El juego guarda el mazo y los movimientos (`ref`) |
| 2 | Huecos | Pares, pares encontrados y victoria se calculan solos (`computed`) |
| 3 | Bug a propósito | `flipCard` no da vuelta ninguna carta: encontrá por qué |
| 4 | Predecí | ¿Qué pasa con `isWin` si marcás todas las cartas como encontradas? |

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: las reglas (comparar pares y volver a tapar) y ¡a jugar!
