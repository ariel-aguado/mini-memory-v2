<script setup lang="ts">
// 🃏 GameCard — una carta del juego.
// Recibe datos de su padre (props) y le avisa cuando la tocan (evento).
// Regla de oro: los datos bajan por props, los avisos suben por eventos.

// 🧩 MISIÓN 1 · La carta recibe datos (tipo A: huecos)
// 1. Seleccioná el bloque de abajo y apretá Ctrl+/ (Cmd+/ en Mac) para descomentarlo.
// 2. Completá los 3 huecos ___ .
// ❓ "visible" responde a una pregunta de sí o no. ¿Qué tipo de dato es?
//    ¿Y "position", que es un lugar en el tablero (0, 1, 2…)?
//
// interface Props {
//   value: string
//   visible: ___
//   matched: boolean
//   position: ___
// }
// const props = defineProps<___>()
//
// ✅ Lo lograste si: en el semáforo, la Misión 1 está en verde.

// 🧩 MISIÓN 2 · La carta avisa (tipo C: bug a propósito)
// 1. Borrá la línea "provisoria" (la que no está comentada).
// 2. Descomentá el bloque. Tiene UN error a propósito: encontralo y arreglalo.
// ❓ Pregunta guía: ¿cuándo NO tiene que avisar la carta?
const handleClick = (): void => {} // ⛔ provisoria: borrá esta línea
//
// const emit = defineEmits<{
//   (e: 'select-card', payload: { position: number; faceValue: string }): void
// }>()
//
// const handleClick = (): void => {
//   if (!props.matched) return
//   emit('select-card', { position: props.position, faceValue: props.value })
// }
//
// ✅ Lo lograste si: al tocar la primera carta, la Misión 2 se pone en verde
//    y en la consola (F12) aparece "click en carta".
</script>

<template>
  <button
    type="button"
    :class="[
      'card-base group',
      visible && 'card-flipped',
      matched && 'card-matched animate-pop',
    ]"
    :disabled="matched"
    :aria-label="`Carta ${position + 1}`"
    @click="handleClick"
  >
    <div class="absolute inset-0 flex items-center justify-center">
      <span
        v-if="!visible && !matched"
        class="text-3xl sm:text-4xl text-brand-400 transition-transform group-hover:scale-110"
        aria-hidden="true"
      >
        ?
      </span>
      <span
        v-else
        class="text-4xl sm:text-5xl select-none"
        :class="matched ? 'animate-flip-in' : ''"
      >
        {{ value }}
      </span>
    </div>

    <span
      v-if="matched"
      class="absolute top-1 right-1 text-green-500 text-lg"
      aria-hidden="true"
    >
      ✓
    </span>
  </button>
</template>
