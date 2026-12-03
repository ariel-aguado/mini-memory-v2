# 💡 Pistas — Clase 8

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · Tus colores

1. `brand` es el nombre que usa todo el juego (`bg-brand-600`, `text-brand-700`…). No le cambies el nombre: cambiá qué paleta tiene.
2. Las paletas que hay están en `paletas.js`: `paletas.verde`, `paletas.celeste`…
3. `brand: paletas.verde,` (o la que elijas). Si no cambia el color, recargá la página.

**Los colores no cambian.** ¿Cambiaste el nombre `brand`? Tiene que seguir llamándose `brand`.

## Misión 2 · Tus cartas

1. Cada par es `{ "id": "…", "valor": "…" }`, y entre par y par va una coma. Después del último, no.
2. Si la página se rompe al guardar, leé el error: dice en qué línea falta una coma o una comilla.
3. Copiá un par que ande y cambiale solo lo que está entre comillas.

**El semáforo dice que un emoji está en dos pares.** Cada par necesita su propio `valor`. Si se repite, el juego deja juntar cartas de pares distintos.

## Misión 3 · La fuente que faltaba

1. `tailwind.config.js` pide la fuente en `fontFamily`. ¿Cómo se llama?
2. El link de Google Fonts lleva el nombre de la fuente después de `family=`.
3. `family=Inter:wght@400;600;700`. Cuando guardes `nuxt.config.ts`, el servidor se reinicia solo: esperá unos segundos.

**Quiero otra fuente.** Elegila en [Google Fonts](https://fonts.google.com) y poné su nombre en 3 lugares: el link de `nuxt.config.ts` (los espacios van con `+`, por ejemplo `Comic+Neue`), `fontFamily` en `tailwind.config.js` y `font-family` en `assets/css/tailwind.css`.

## Misión 4 · El reloj que no vuelve a 0

1. ¿Cuántas variables `seconds` hay? Una en la página y otra adentro de `Timer.vue`. Reiniciar pone en 0 la de la página, pero no la del reloj.
2. Si la `key` de un componente cambia, Vue lo tira y arma uno nuevo, que empieza de cero. `partida` es un número que sube en cada partida.
3. `partida.value += 1` en `handlePlayAgain` y `<Timer :key="partida" …>`.

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-8-solucion
