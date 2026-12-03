# 💡 Pistas — Clase 9

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.

---

## Misión 1 · Armar el sitio

1. Primero elegí tu predicción en el semáforo.
2. Mientras programás, Nuxt arma la página cada vez que la pedís. Para publicar, la arma una sola vez y la guarda.
3. `pnpm generate` crea `.output/public` con `index.html` y una carpeta `_nuxt` con el CSS y el JavaScript.

## Misión 2 · Publicarlo

- **La URL muestra "Page not found".** ¿Subiste la carpeta `.output/public` o el proyecto entero? Va solo `public`.
- **El sitio desapareció al rato.** Se publicó sin cuenta: hay que reclamarlo o volver a subirlo con la cuenta.
- **Netlify o Vercel dicen que falló el build.** Revisá el comando (`pnpm generate`) y la carpeta (`.output/public`).

## Misión 3 · Revisá a la IA

1. `moves` viene de `useMemoryGame`. ¿Qué es: un número o un `ref`?
2. Es un `ref`: una caja. En el script, ¿cómo se abre la caja? (Clase 4)
3. `computed(() => moves.value > 20)`. En el template no hace falta: ahí Vue abre la caja solo.

**"La IA dice que está bien".** Leelo vos: ¿dónde va `.value`? El editor también te avisa: pasá el mouse por el subrayado rojo de `moves > 20`.
