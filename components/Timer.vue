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

// 📌 Clase 6 · Arrancar el reloj: un setInterval que suma 1 cada 1000 ms.
// La guarda 🛡️ evita que arranquen dos relojes a la vez.
const start = (): void => {
  if (intervalId !== null) return
  intervalId = setInterval(() => {
    seconds.value += 1
    emit('tick', seconds.value)
  }, 1000)
}

// 📌 Clase 6 · Vigilar una prop: se le pasa una función que la lee cada vez.
watch(
  () => props.running,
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
