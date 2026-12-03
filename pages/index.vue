<script setup lang="ts">
// 🎮 La página del juego: junta el cerebro (useMemoryGame) con el tablero (Board).
// El tablero y el cerebro no se conocen: la página les pasa los datos y los avisos.
import cardsData from '~/assets/data/cards.json'
import { useSemaforoClase5 } from '~/curso/semaforo-clase-5'

// 🧩 MISIÓN 1 · ¡A jugar! (tipo A: huecos) — parte 1 de 2
// 1. Borrá la línea "provisoria".
// 2. Descomentá la línea de abajo y completá los 2 huecos ___ .
// ❓ ¿Qué le da el cerebro al tablero para dibujar? ¿Y qué función da vuelta una carta?
//    Mirá el return de composables/useMemoryGame.ts.
const { moves, restart } = useMemoryGame(cardsData.pares) // ⛔ provisoria: borrá esta línea
//
// const { ___, ___, moves, restart } = useMemoryGame(cardsData.pares)
//
// La parte 2 está abajo, en el <template>.

// 🛠️ El semáforo de misiones (herramienta del curso).
const { misiones, elegir, reiniciar } = useSemaforoClase5(moves)
</script>

<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12">
    <header class="text-center mb-6">
      <h1 class="text-4xl sm:text-5xl font-bold text-brand-700 mb-2">🧩 Mini Memory</h1>
      <p class="text-brand-500">Encontrá todos los pares</p>
    </header>

    <p class="mb-4 text-brand-700">Movimientos: <strong>{{ moves }}</strong></p>

    <!--
      🧩 MISIÓN 1 · parte 2 de 2
      Descomentá la línea del <Board> (Ctrl+/) y completá los 2 huecos ___ .
      ❓ :card-list le BAJA datos al tablero. @flip-card ESCUCHA su aviso: ¿qué función lo atiende?
      ✅ Lo lograste si: aparece el tablero con 12 cartas y al tocar una se da vuelta.
    -->
    <!-- <Board :card-list="___" @flip-card="___" /> -->

    <button type="button" class="btn-primary mt-6" @click="restart">🔄 Reiniciar partida</button>

    <CursoMisionSemaforo class="mt-8" :misiones="misiones" @elegir="elegir" @reiniciar="reiniciar" />
  </div>
</template>
