# 💡 Pistas — Clase 6

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · El marcador

**Ves un error que dice `Unresolvable type`.** Quedan huecos `___` en la interface.

1. `moves` es una cantidad: ¿texto, número o sí/no? `isWin` responde sí o no.
2. Mirá las props que ya están completas: `matchesFound: number`.
3. `moves: number` e `isWin: boolean`. Y en el template: `v-if="isWin"`.

**`v-else` da error.** ¿Qué hay entre el `v-if` y el `v-else`? Tienen que ir pegados, sin nada en el medio.

## Misión 2 · Arrancar el reloj

1. El reloj sube de a un segundo. `setInterval` recibe qué hacer y cada cuánto, en milisegundos.
2. Un segundo son 1000 milisegundos.
3. `seconds.value += 1` y `}, 1000)`.

## Misión 3 · El reloj no arranca

1. Tocá una carta: el reloj no se mueve. Mirá la terminal (donde corre `pnpm dev`): ¿dice `Invalid watch source: false`?

2. `props.running` es un valor (`true` o `false`) en el momento en que se escribe: una foto. Vue necesita algo que pueda volver a mirar.
3. Pasale una función que lea la prop cada vez: `watch(() => props.running, …)`.

## Misión 4 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. Cada `start()` sin guarda crea un `setInterval` nuevo. ¿Cuántos quedan sumando a la vez?
3. Dos relojes suman 2 por segundo. La guarda `if (intervalId !== null) return` evita el segundo.

**Volví a poner la guarda y el reloj sigue raro.** Quedó un reloj viejo andando "en el aire". Recargá la página (F5).

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-6-solucion
