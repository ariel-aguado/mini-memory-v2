# 💡 Pistas — Clase 3

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · El tablero recibe la lista

**Ves un error que dice `Unresolvable type`.** Es normal: queda el hueco `___` de `defineProps`.

**El tablero sigue vacío.**

1. ¿El tablero recibe la lista? Para recibir datos, un componente declara sus props.
2. Mirá la parte 1 de la misión, en el `<script>`: ¿la descomentaste?
3. `defineProps` recibe el nombre de la interface que dice qué recibe el tablero: `Props`.

**Ves una pantalla "500" que dice `Cannot read properties of undefined (reading 'value')`.** Te quedó el hueco del `v-for`. Cuando lo completes y guardes, la página vuelve sola.

1. ¿Dónde existe `card`? Solo dentro de la etiqueta que tiene el `v-for`.
2. En `v-for="___ in cardList"`, el hueco es el nombre que le das a cada carta. Las líneas de abajo ya lo usan.
3. `v-for="card in cardList"`.

**¿Qué va en la `key`?**

1. La key tiene que ser distinta en cada carta, como un documento de identidad.
2. Mirá `cartasDePrueba`: `value` se repite (hay dos 🐶) y `variant` también (hay tres 1). ¿Qué dato no se repite nunca?
3. `:key="card.position"`.

**Las cartas muestran el texto `card.value` en vez del emoji.** Falta algo delante de `value`: los dos puntos (lo viste en la Clase 2).

## Misión 2 · El tablero pasa el aviso

1. Son dos bloques: primero `const emit = defineEmits<{ … }>()` y después `const onSelectCard = (…) => { … }`.
2. Cada bloque empieza con su línea `const` y termina con la línea que cierra lo que abrió: `}>()` cierra el `defineEmits` y `}` cierra la función.
3. En el medio de cada bloque va la línea que tiene `flip-card`: en `defineEmits`, la que lo declara (`(e: 'flip-card', …): void`); en la función, la que lo avisa (`emit('flip-card', payload)`).

**Ves un error que dice `has already been declared`.** Te quedó la línea "provisoria": hay dos `onSelectCard`. Borrá la que dice ⛔.

**¿Por qué cambia el nombre?** La carta dice "me tocaron" (`select-card`). El tablero le cuenta a la página "hay que dar vuelta una carta" (`flip-card`). Cada componente habla con su padre en su propio idioma.

## Misión 3 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. El `v-for` repite la carta **una vez por cada elemento** de la lista. ¿Quién decide cuántos elementos hay?
3. Copiá dos líneas de `cartasDePrueba`, cambiá el emoji por uno nuevo y la `position` por 6 y 7.

**El semáforo dice que dos cartas son la misma.** Copiaste una línea y te quedó la `position` repetida. Cada carta necesita la suya. Como la `key` es la `position`, también se repite: por eso la Misión 1 vuelve a amarillo.

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-3-solucion
