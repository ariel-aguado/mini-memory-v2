<script setup lang="ts">
// 🎮 La página del juego: junta el cerebro (useMemoryGame) con el tablero,
// el marcador, el reloj y la ventana de victoria.
import { onMounted, ref } from 'vue'
import cardsData from '~/assets/data/cards.json'
import { launchConfetti } from '~/utils/confetti'
import { useSemaforoClase7 } from '~/curso/semaforo-clase-7'

const { cardList, moves, matchesFound, totalPairs, isWin, flipCard, restart, onWin } = useMemoryGame(cardsData.pares)

// ⏱️ El reloj: la página guarda los segundos y si está andando.
const seconds = ref(0)
const timerRunning = ref(false)

// 🏆 La ventana de victoria y el récord (el mejor tiempo, en segundos).
const modalOpen = ref(false)
const bestScore = ref<number | null>(null)
const recordAnterior = ref<number | null>(null) // el récord que había ANTES de esta partida
const STORAGE_KEY = 'mini-memory:best-score'

// 💾 Leer el récord guardado en el navegador (localStorage).
// 🧩 MISIÓN 3 · Predecí (está en el semáforo): ¿qué pasa si esto se hace afuera de onMounted?
onMounted(() => {
  const guardado = localStorage.getItem(STORAGE_KEY)
  if (guardado !== null) bestScore.value = Number(guardado)
})

// 🧩 MISIÓN 2 · El festejo (tipo B: ordenar)
// Descomentá el bloque (Ctrl+/). Las 5 líneas están MEZCLADAS: ordenalas.
// ❓ onWin(() => { … }) es "avisame cuando ganes": lo de adentro pasa al ganar.
//    ¿Qué línea abre el bloque y cuál lo cierra?
//
//   launchConfetti()
// })
//   modalOpen.value = true
// onWin(() => {
//   timerRunning.value = false
//
// ✅ Lo lograste si: al ganar, el reloj se detiene, hay confeti y se abre la ventana.

// 🧩 MISIÓN 4 · El récord que nunca aparece (tipo C: bug a propósito)
// Este bloque NO está comentado: ya funciona… casi. Ganá más rápido que tu récord:
// el cartel "¡Nuevo récord personal!" no aparece nunca. Tiene UN error a propósito.
// ❓ La ventana compara tu tiempo con recordAnterior. Cuando compara, ¿qué valor tiene?
// ✅ Lo lograste si: al ganar más rápido que tu récord aparece "¡Nuevo récord personal!".
onWin(() => {
  if (bestScore.value === null || seconds.value < bestScore.value) {
    bestScore.value = seconds.value
    localStorage.setItem(STORAGE_KEY, String(seconds.value))
  }
  recordAnterior.value = bestScore.value
})

// El reloj arranca con el primer clic de la partida.
const handleFlipCard = (payload: { position: number; faceValue: string }): void => {
  if (!timerRunning.value && moves.value === 0) {
    timerRunning.value = true
  }
  flipCard(payload)
}

// Cada segundo, el reloj avisa cuántos van.
const handleTick = (value: number): void => {
  seconds.value = value
}

const handlePlayAgain = (): void => {
  modalOpen.value = false
  restart()
  seconds.value = 0
  timerRunning.value = false
}

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, elegir, confirmar, reiniciar } = useSemaforoClase7({ isWin, moves, seconds, timerRunning })
</script>

<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12">
    <header class="text-center mb-8">
      <h1 class="text-4xl sm:text-5xl font-bold text-brand-700 mb-2">🧩 Mini Memory</h1>
      <p class="text-brand-500">Encontrá todos los pares</p>
    </header>

    <div class="flex flex-wrap justify-center gap-4 mb-6">
      <ScoreBoard :moves="moves" :matches-found="matchesFound" :total-pairs="totalPairs" :is-win="isWin" />
      <Timer :running="timerRunning" @tick="handleTick" />
    </div>

    <Board :card-list="cardList" @flip-card="handleFlipCard" />

    <button type="button" class="btn-primary mt-6" @click="handlePlayAgain">🔄 Reiniciar partida</button>

    <!--
      🧩 MISIÓN 1 · parte 2 de 2
      Descomentá el bloque de abajo (todas sus líneas) y completá los 3 huecos ___ .
      ❓ ¿Qué variable dice si la ventana está abierta? ¿Cuántos segundos tardaste?
         Y cuando aprietan "Jugar otra vez", ¿qué función de esta página arranca otra partida?
      ✅ Lo lograste si: al ganar aparece la ventana con tus movimientos y tu tiempo.
    -->
    <!--
    <ResultsModal
      :open="___"
      :moves="moves"
      :seconds="___"
      :best-score="recordAnterior"
      @play-again="___"
      @close="modalOpen = false"
    />
    -->

    <CursoMisionSemaforo
      class="mt-8"
      :misiones="misiones"
      @elegir="elegir"
      @confirmar="confirmar"
      @reiniciar="reiniciar"
    />
  </div>
</template>
