<script setup lang="ts">
// 🎮 La página del juego: junta el cerebro (useMemoryGame) con el tablero,
// el marcador y el reloj. Ninguno de ellos se conoce: la página los conecta.
import { ref } from 'vue'
import cardsData from '~/assets/data/cards.json'
import { useSemaforoClase6 } from '~/curso/semaforo-clase-6'

// 📌 Clase 5 · Todo lo que da el cerebro del juego.
const { cardList, moves, matchesFound, totalPairs, isWin, flipCard, restart } = useMemoryGame(cardsData.pares)

// ⏱️ El reloj: la página guarda los segundos y si está andando.
const seconds = ref(0)
const timerRunning = ref(false)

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
  restart()
  seconds.value = 0
  timerRunning.value = false
}

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, elegir, reiniciar } = useSemaforoClase6({ moves, matchesFound, totalPairs, isWin, seconds, timerRunning })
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

    <!-- 📌 Clase 5 · El tablero recibe el mazo y avisa cuando tocan una carta. -->
    <Board :card-list="cardList" @flip-card="handleFlipCard" />

    <button type="button" class="btn-primary mt-6" @click="handlePlayAgain">🔄 Reiniciar partida</button>

    <CursoMisionSemaforo class="mt-8" :misiones="misiones" @elegir="elegir" @reiniciar="reiniciar" />
  </div>
</template>
