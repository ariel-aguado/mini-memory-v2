# 🧩 Mini Memory — Clase 7: El festejo

Hoy ganar se festeja: una **ventana de victoria**, **confeti** cuando ganás (`onWin`) y un **récord**
que sobrevive aunque recargues la página (`localStorage` dentro de `onMounted`).

> **Idea clave:** tu código corre primero en el servidor, donde no hay navegador.

## Cómo se trabaja

1. Cada **🧩 MISIÓN** es un bloque de código comentado (o un bloque con un error a la vista).
   Seleccioná el bloque y apretá **Ctrl+/** (Cmd+/ en Mac).
2. Resolvé el desafío, guardá (**Ctrl+S**) y mirá el **🚦 semáforo** debajo del juego.
   Casi todo se comprueba **al ganar**: jugá partidas completas.
3. ¿Te trabaste? Abrí [`PISTAS.md`](./PISTAS.md) y usá las pistas **en orden**.

## Las misiones

| # | Tipo | Dónde | Qué hacés |
|---|---|---|---|
| 1 | Huecos | `components/ResultsModal.vue` y `pages/index.vue` | Las props de la ventana y la ventana en la página |
| 2 | Ordenar | `pages/index.vue` | Lo que pasa al ganar: parar el reloj, confeti, abrir la ventana |
| 3 | Predecí | `pages/index.vue` | ¿Qué pasa si `localStorage` se usa afuera de `onMounted`? |
| 4 | Bug a propósito | `pages/index.vue` | "¡Nuevo récord personal!" no aparece nunca |

**Para cerrar:** competencia: ¿quién tiene el mejor tiempo del aula?

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: hacelo tuyo (colores, fuente y tus propias cartas).
