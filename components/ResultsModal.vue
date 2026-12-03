<script setup lang="ts">
// 🏆 ResultsModal — la ventana que aparece al ganar: movimientos, tiempo y récord.

// 🧩 MISIÓN 1 · La ventana de victoria (tipo A: huecos) — parte 1 de 2
// Descomentá el bloque (Ctrl+/) y completá los 2 huecos ___ .
// ❓ open responde "¿se ve la ventana?". seconds es una cantidad de segundos.
//    bestScore es un número… o null, si todavía no hay récord.
//
// interface Props {
//   open: ___
//   moves: number
//   seconds: ___
//   bestScore: number | null
// }
// const props = defineProps<Props>()
//
// La parte 2 está en pages/index.vue.

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'play-again'): void
}>()

const formatTime = (s: number): string => {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

// Es récord si había una marca anterior y esta vez tardaste menos.
const isNewRecord = (): boolean => {
  return props.bestScore !== null && props.seconds < props.bestScore
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    @click.self="emit('close')"
  >
    <div class="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full">
      <div class="text-center mb-6">
        <div class="text-6xl mb-2" aria-hidden="true">🏆</div>
        <h2 class="text-3xl font-bold text-brand-700 mb-2">¡Ganaste!</h2>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="flex flex-col items-center p-4 bg-brand-50 rounded-xl">
          <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Movimientos</span>
          <span class="text-3xl font-bold text-brand-700">{{ moves }}</span>
        </div>
        <div class="flex flex-col items-center p-4 bg-brand-50 rounded-xl">
          <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Tiempo</span>
          <span class="text-3xl font-bold text-brand-700 tabular-nums">{{ formatTime(seconds) }}</span>
        </div>
      </div>

      <div v-if="isNewRecord()" class="mb-6 p-3 bg-amber-100 border border-amber-300 rounded-xl text-center">
        <p class="text-amber-700 font-semibold">⭐ ¡Nuevo récord personal!</p>
      </div>
      <div v-else-if="bestScore !== null" class="mb-6 text-center text-sm text-brand-500">
        Tu mejor marca: <span class="font-semibold text-brand-700">{{ formatTime(bestScore) }}</span>
      </div>

      <button type="button" class="btn-primary w-full text-lg" @click="emit('play-again')">Jugar otra vez 🎮</button>
    </div>
  </div>
</template>
