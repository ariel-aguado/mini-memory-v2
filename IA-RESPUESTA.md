# 🤖 Lo que respondió la IA

> **Le pedimos:** "En mi juego de memoria hecho con Nuxt, quiero que el marcador se ponga en rojo
> después de 20 movimientos. `moves` viene de mi composable `useMemoryGame`."

---

¡Claro! Es muy fácil. Creá una propiedad computada que compare los movimientos con 20:

```ts
import { computed } from 'vue'

const muchosMovimientos = computed(() => moves > 20)
```

Y después usala para agregarle una clase al marcador:

```vue
<ScoreBoard
  :moves="moves"
  :matches-found="matchesFound"
  :total-pairs="totalPairs"
  :is-win="isWin"
  :class="{ 'ring-4 ring-red-400': muchosMovimientos }"
/>
```

¡Listo! Con esto, en cuanto pases los 20 movimientos el marcador va a tener un borde rojo. ✅

---

## Tu turno (Misión 3)

1. **Leé** el código. Ya está pegado en `pages/index.vue`.
2. **Predecí:** ¿funciona? Si no, ¿qué línea falla? Anotalo antes de probar.
3. **Probá:** jugá mal a propósito hasta pasar los 20 movimientos. ¿Se pone rojo?
4. **Corregí** el error y volvé a probar.

> La IA escribe rápido y con mucha seguridad. Vos sabés leer el código: usala, pero revisala.
