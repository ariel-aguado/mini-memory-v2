# 🧩 Mini Memory — Clase 8: Hacelo tuyo

El juego ya funciona completo. Hoy lo hacés **tuyo**: tus colores, tus cartas y tu fuente.
Y arreglás el último error que quedó pendiente: el reloj que no vuelve a 0.

> **Idea clave:** el mismo código, con otros datos, es otro juego.

⚠️ **Guardá tu proyecto (fork) en StackBlitz:** es el que vas a publicar en la Clase 9.

## Dónde vive cada decisión

| Qué | Archivo |
|---|---|
| Colores | `tailwind.config.js` (y las paletas en `paletas.js`) |
| Cartas | `assets/data/cards.json` |
| Fuente | `nuxt.config.ts` |

## Las misiones

| # | Tipo | Dónde | Qué hacés |
|---|---|---|---|
| 1 | Huecos | `tailwind.config.js` | Cambiás la paleta `brand` por la tuya |
| 2 | Huecos | `assets/data/cards.json` | Cambiás los 6 pares por los de tu tema |
| 3 | Huecos | `nuxt.config.ts` | Descargás la fuente que el juego pedía y nunca llegaba |
| 4 | Bug a propósito | `pages/index.vue` | Al reiniciar, el reloj vuelve a 00:00 |

### Misión 2 · Tus cartas

En `assets/data/cards.json` cada par tiene un `id` (un nombre corto, sin espacios) y un `valor` (el emoji
o un texto corto). Cambiá los 6. Cuidado con las comas y las comillas: JSON no perdona.

**Reto extra:** un selector para elegir entre 2 o 3 temas, con `v-for` y pasándole otro mazo a `useMemoryGame`.

## Si trabajás en tu compu

```bash
pnpm install
pnpm dev
```

Siguiente clase: publicalo para que lo juegue todo el mundo.
