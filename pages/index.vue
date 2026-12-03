<script setup lang="ts">
// 🎮 La página del juego: junta el cerebro (useMemoryGame) con el tablero,
// el marcador, el reloj y la ventana de victoria.
import { onMounted, ref } from 'vue'
import cardsData from '~/assets/data/cards.json'
import { launchConfetti } from '~/utils/confetti'
import { useSemaforoClase8 } from '~/curso/semaforo-clase-8'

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
// 📌 Clase 7 · Va adentro de onMounted: en el servidor no hay localStorage.
onMounted(() => {
  const guardado = localStorage.getItem(STORAGE_KEY)
  if (guardado !== null) bestScore.value = Number(guardado)
})

// 📌 Clase 7 · El festejo: onWin(() => { … }) es "avisame cuando ganes".
onWin(() => {
  timerRunning.value = false
  launchConfetti()
  modalOpen.value = true
})

// 📌 Clase 7 · El récord: primero se guarda el anterior, después se actualiza.
onWin(() => {
  recordAnterior.value = bestScore.value
  if (bestScore.value === null || seconds.value < bestScore.value) {
    bestScore.value = seconds.value
    localStorage.setItem(STORAGE_KEY, String(seconds.value))
  }
})

// 🧩 MISIÓN 4 · El reloj que no vuelve a 0 (tipo C: bug)
// Jugá un rato y apretá "Reiniciar partida": el reloj se queda con el tiempo viejo.
// ❓ ¿Cuántas variables seconds hay? Una en esta página… ¿y otra dónde?
// El arreglo: darle al reloj una key que cambie en cada partida. Si la key cambia,
// Vue tira el reloj viejo y arma uno nuevo, que empieza de 0.
// 1. Descomentá la línea de abajo.
// 2. En handlePlayAgain, descomentá la línea de partida y completá el hueco ___ .
// 3. En el <template>, completá el hueco ___ de la key del <Timer>.
//
// const partida = ref(0)
//
// ✅ Lo lograste si: al reiniciar, el reloj vuelve a 00:00.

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
  // partida.value += ___
  restart()
  seconds.value = 0
  timerRunning.value = false
}

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, reiniciar } = useSemaforoClase8(moves)
</script>

<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12">
    <header class="text-center mb-8">
      <h1 class="text-4xl sm:text-5xl font-bold text-brand-700 mb-2">🧩 Mini Memory</h1>
      <p class="text-brand-500">Encontrá todos los pares</p>
    </header>

    <div class="flex flex-wrap justify-center gap-4 mb-6">
      <ScoreBoard :moves="moves" :matches-found="matchesFound" :total-pairs="totalPairs" :is-win="isWin" />
      <Timer :key="___" :running="timerRunning" @tick="handleTick" />
    </div>

    <Board :card-list="cardList" @flip-card="handleFlipCard" />

    <button type="button" class="btn-primary mt-6" @click="handlePlayAgain">🔄 Reiniciar partida</button>

    <!-- 📌 Clase 7 · La ventana de victoria. Compara tu tiempo con el récord ANTERIOR. -->
    <ResultsModal
      :open="modalOpen"
      :moves="moves"
      :seconds="seconds"
      :best-score="recordAnterior"
      @play-again="handlePlayAgain"
      @close="modalOpen = false"
    />


    <CursoMisionSemaforo
      class="mt-8"
      :misiones="misiones"
      @reiniciar="reiniciar"
    />
  </div>
</template>
