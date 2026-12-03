# 🧩 Mini Memory — Clase 9: Publicalo

Tu juego está listo. Hoy lo **publicás** con una URL propia para que lo juegue cualquiera,
y aprendés a **revisar código que propone una IA** antes de usarlo.

> **Idea clave:** mi juego está en internet y lo entiendo línea por línea.

Trabajá en **tu propio proyecto** (el fork que guardaste en la Clase 8). Esta rama es solo de respaldo.

## Las misiones

| # | Tipo | Dónde | Qué hacés |
|---|---|---|---|
| 1 | Predecí | Terminal | ¿Qué crea `pnpm generate`? Lo ejecutás y buscás `.output/public` |
| 2 | Publicar | Netlify (o Vercel) | Subís tu juego y lo abrís en el celular |
| 3 | Bug | `IA-RESPUESTA.md` y `pages/index.vue` | Una IA propuso código con un error: encontralo |

## Misión 1 · Armar el sitio

1. En la terminal, frená el servidor con **Ctrl+C**.
2. Escribí `pnpm generate` y apretá Enter.
3. Buscá la carpeta `.output/public`: ahí está tu juego listo, con su `index.html`.

## Misión 2 · Publicarlo

Tu docente te dice cuál de los dos caminos usar.

**Camino A: Netlify Drop (arrastrar la carpeta)**

1. Descargá la carpeta `.output/public` a tu computadora.
2. Abrí https://app.netlify.com/drop y arrastrá la carpeta `public` adentro.
3. Copiá tu URL y abrila en un celular.
   ⚠️ Si lo subiste sin cuenta, el sitio dura una hora: hay que reclamarlo con la cuenta.

**Camino B: desde GitHub (Netlify o Vercel)**

1. En StackBlitz, conectá tu proyecto a GitHub.
2. En Netlify o Vercel, importá ese repositorio con estos datos:
   - Comando de build: `pnpm generate`
   - Carpeta para publicar: `.output/public`
3. Cuando termine, abrí tu URL en un celular.

> El 🚦 semáforo no aparece en el juego publicado: solo se ve mientras programás.

## Misión 3 · Revisá a la IA

Leé [`IA-RESPUESTA.md`](./IA-RESPUESTA.md). El código de la IA ya está pegado en `pages/index.vue`.
Antes de probar, predecí si funciona.

## Para después del curso

El método para usar una IA: **pedir, leer, probar, ajustar**. Y si querés seguir aprendiendo:
varias páginas (`pages/`), traer datos de internet (`useFetch`) y estado compartido (Pinia).
