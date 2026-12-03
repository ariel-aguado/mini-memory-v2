# 🧩 Mini Memory — Clase 3: El tablero

Hoy el tablero aprende a **dibujar una carta por cada elemento de una lista** (`v-for`)
y a **pasarle a la página el aviso** de la carta que tocaron.

> **Idea clave:** no escribís seis cartas. Escribís una regla, y los datos deciden cuántas hay.

## Cómo se trabaja

1. Abrí `components/Board.vue`. Cada **🧩 MISIÓN** es un bloque de código comentado.
2. Seleccioná el bloque y apretá **Ctrl+/** (Cmd+/ en Mac) para descomentarlo.
3. Resolvé el desafío del bloque: completar huecos `___`, ordenar líneas o predecir.
4. Guardá (**Ctrl+S**) y mirá el **🚦 semáforo** de la página:
   - ⚪ pendiente · 🟡 en curso · 🟢 ¡lograda!
5. ¿Te trabaste? Abrí [`PISTAS.md`](./PISTAS.md) y usá las pistas **en orden**.

## Las misiones

| # | Tipo | Qué hacés |
|---|---|---|
| 1 | Huecos | El tablero recibe la lista y repite la carta con `v-for` (en el script y en el template) |
| 2 | Ordenar | Ordenás las líneas que pasan el aviso de la carta a la página |
| 3 | Predecí | Adivinás qué hace falta para tener 8 cartas, y lo probás en `pages/index.vue` |

**Para cerrar:** cambiá los emojis de `cartasDePrueba` por los de tu tema.

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: la memoria del juego (qué cartas están dadas vuelta).
