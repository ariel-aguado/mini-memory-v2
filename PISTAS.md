# 💡 Pistas — Clase 2

Usalas **en orden**: primero la 1. Si con esa no alcanza, la 2. La 3 casi es la respuesta.
Si después de la 3 seguís trabado, levantá la mano: pedir ayuda también es programar.

---

## Misión 1 · La carta recibe datos

**Ves un error que dice `Unresolvable type`.** Es normal: todavía quedan huecos `___` sin completar.

1. Cada prop responde a una pregunta: "¿qué emoji?" es un texto; "¿está boca arriba?" es un sí o no; "¿en qué lugar está?" es un número.
2. Mirá las props que ya están completas: `value: string` y `matched: boolean`. ¿Cuál se parece a `visible`?
3. `visible` es del mismo tipo que `matched`. `position` es un `number`. Y `defineProps` recibe el nombre de la `interface` que escribiste arriba.

## Misión 2 · La carta avisa

1. Leé el `if` en voz alta, palabra por palabra: "si la carta NO está encontrada, salí de la función".
2. ¿Qué cartas tienen que avisar: las encontradas o las no encontradas? ¿Qué hace el `if` hoy?
3. Sobra un símbolo: el `!` significa "no". Borralo.

**Ves un error que dice `has already been declared`.** Te quedó la línea "provisoria": hay dos `handleClick`. Borrá la que dice ⛔.

## Misión 3 · Predecí

1. Primero elegí tu predicción en el semáforo. No hay respuesta "mala": se predice para aprender.
2. Sin los dos puntos, Vue no evalúa lo que está entre comillas: lo pasa como texto.
3. El texto `"false"` no está vacío, y un texto que no está vacío cuenta como verdadero.

---

## 🆘 Me quedé muy atrás

Abrí la solución y seguí desde ahí:
https://stackblitz.com/github/ariel-aguado/mini-memory-v2/tree/clase-2-solucion
