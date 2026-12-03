<script setup lang="ts">
// 🎮 La página del juego: junta el cerebro (useMemoryGame) con el tablero,
// el marcador, el reloj y la ventana de victoria.
import { onMounted, ref } from 'vue'
import cardsData from '~/assets/data/cards.json'
import { launchConfetti } from '~/utils/confetti'
import { useSemaforoClase1 } from '~/curso/semaforo-clase-1'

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

// 📌 Clase 8 · La key del reloj cambia en cada partida: Vue arma un reloj nuevo, que empieza de 0.
const partida = ref(0)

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
  partida.value += 1
  restart()
  seconds.value = 0
  timerRunning.value = false
}

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, elegir, confirmar, reiniciar } = useSemaforoClase1()
</script>

<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12">
    <!--
      🧩 MISIÓN 2 · Tu nombre en el juego (tipo A: huecos)
      Cambiá el texto "Mini Memory" del título (la línea h1 de abajo) por tu nombre.
      Por ejemplo: 🧩 El Memory de Sofi. Guardá con Ctrl+S y mirá la vista previa.
      ✅ Lo lograste si: el título del juego dice tu nombre.

      🧩 MISIÓN 3 · Rompelo a propósito (tipo C: bug)
      Primero elegí tu predicción en el semáforo. Después, en la línea del h1,
      borrá el signo > que está justo antes de tu nombre y guardá.
      Abajo a la derecha aparece un recuadro de error: tocá la flecha ↗ para verlo entero.
      Leé el error: ¿en qué archivo y en qué línea dice que está?
      Volvé a poner el > , guardá, y el juego vuelve a andar.
      ✅ Lo lograste si: viste el error, lo arreglaste y el juego anda otra vez.
    -->
    <header class="text-center mb-8">
      <h1 class="text-4xl sm:text-5xl font-bold text-brand-700 mb-2">🧩 El Memory de Sofi</h1>
      <p class="text-brand-500">Encontrá todos los pares</p>
    </header>

    <div class="flex flex-wrap justify-center gap-4 mb-6">
      <ScoreBoard
        :moves="moves"
        :matches-found="matchesFound"
        :total-pairs="totalPairs"
        :is-win="isWin"
      />
      <Timer :key="partida" :running="timerRunning" @tick="handleTick" />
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
      @elegir="elegir"
      @confirmar="confirmar"
      @reiniciar="reiniciar"
    />
  </div>
</template>
