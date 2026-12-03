<script setup lang="ts">
// 🧪 Banco de pruebas de la Clase 4.
// Todavía no usamos el tablero: probamos el cerebro del juego
// (composables/useMemoryGame.ts) con botones simples.
import cardsData from '~/assets/data/cards.json'
import { useSemaforoClase4 } from '~/curso/semaforo-clase-4'

const { cardList, moves, totalPairs, matchesFound, isWin, flipCard } = useMemoryGame(cardsData.pares)

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, elegir, reiniciar, puedeMarcar } = useSemaforoClase4({
  cardList,
  moves,
  totalPairs,
  matchesFound,
  isWin,
})

// 🧩 MISIÓN 4 · Predecí (está en el semáforo)
// Este botón marca todas las cartas como encontradas. No toca isWin.
const marcarTodas = (): void => {
  cardList.value.forEach((card) => {
    card.matched = true
  })
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
    <h1 class="text-2xl font-bold text-brand-700">🧠 Probando useMemoryGame.ts</h1>

    <p class="text-brand-700">
      Movimientos: <strong>{{ moves }}</strong> · Pares: <strong>{{ matchesFound }} de {{ totalPairs }}</strong> ·
      ¿Ganaste?: <strong>{{ isWin ? 'sí 🏆' : 'no' }}</strong>
    </p>

    <div class="flex gap-2 flex-wrap justify-center max-w-md">
      <button
        v-for="card in cardList"
        :key="card.position"
        type="button"
        class="btn-primary"
        @click="flipCard({ position: card.position, faceValue: card.value })"
      >
        {{ card.visible || card.matched ? card.value : '?' }}
      </button>
    </div>

    <button
      type="button"
      class="rounded-lg border border-brand-300 bg-white px-4 py-2 text-sm text-brand-700 disabled:opacity-40"
      :disabled="!puedeMarcar"
      @click="marcarTodas"
    >
      ✅ Marcar todas como encontradas
    </button>

    <CursoMisionSemaforo :misiones="misiones" @elegir="elegir" @reiniciar="reiniciar" />

    <p class="text-sm text-brand-400">Esto es solo para probar la lógica: el tablero de verdad vuelve en la Clase 5.</p>
  </div>
</template>
