<script setup lang="ts">
// ⏱️ Timer — el reloj. Cuenta los segundos mientras la prop running es verdadera,
// y cada segundo le avisa a la página cuántos van (evento tick).
import { onUnmounted, ref, watch } from 'vue'

interface Props {
  running: boolean
}
const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'tick', seconds: number): void
}>()

const seconds = ref(0)
// El número del reloj que está andando. Es let y no ref: la pantalla no lo muestra.
let intervalId: ReturnType<typeof setInterval> | null = null

const formatted = (): string => {
  const m = Math.floor(seconds.value / 60).toString().padStart(2, '0')
  const s = (seconds.value % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

const stop = (): void => {
  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
}

// 🧩 MISIÓN 2 · Arrancar el reloj (tipo A: huecos)
// 1. Borrá la línea "provisoria".
// 2. Descomentá el bloque y completá los 2 huecos ___ .
// ❓ ¿De a cuánto sube el reloj cada vez? ¿Cada cuántos milisegundos? (1 segundo = 1000 ms)
const start = (): void => {} // ⛔ provisoria: borrá esta línea
//
// const start = (): void => {
//   if (intervalId !== null) return // 🛡️ la guarda: si ya hay un reloj andando, no arranca otro
//   intervalId = setInterval(() => {
//     seconds.value += ___
//     emit('tick', seconds.value)
//   }, ___)
// }
//
// ✅ Lo vas a ver andando después de la Misión 3.

// 🧩 MISIÓN 3 · El reloj no arranca (tipo C: bug a propósito)
// Este watch NO está comentado: ya está funcionando… mal. Tiene UN error a propósito.
// ❓ ¿Vue está vigilando la prop, o una foto de cómo estaba la prop al empezar?
//    Compará con el watch de useMemoryGame.ts: ¿qué le pasamos ahí?
// ✅ Lo lograste si: el reloj empieza a contar con el primer clic de la partida.
watch(
  props.running,
  (running) => {
    if (running) {
      start()
    } else {
      stop()
    }
  },
  { immediate: true },
)

// Cuando el reloj desaparece de la página, apaga su setInterval.
// Si no, quedaría contando "en el aire".
onUnmounted(() => {
  stop()
})
</script>

<template>
  <div
    role="timer"
    aria-label="Tiempo"
    class="flex flex-col items-center px-4 py-3 bg-white/60 backdrop-blur rounded-2xl shadow-sm border border-brand-100"
  >
    <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Tiempo</span>
    <span class="text-2xl sm:text-3xl font-bold text-brand-700 tabular-nums">{{ formatted() }}</span>
  </div>
</template>
