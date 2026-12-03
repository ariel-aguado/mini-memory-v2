<script setup lang="ts">
// 🧪 Banco de pruebas de la Clase 3.
// Un mazo de prueba fijo (3 pares) para ver si Board.vue dibuja una carta
// por cada elemento de la lista. En la Clase 5 este mazo va a salir del juego.
import { useSemaforoClase3 } from '~/curso/semaforo-clase-3'

// 🛠️ El semáforo de misiones (herramienta del curso).
const { tablero, misiones, registrarAviso, elegir, reiniciar } = useSemaforoClase3()

// Cada objeto es una carta. Las dos cartas de un par tienen el mismo value
// y distinta variant (1 y 2).
const cartasDePrueba = [
  { value: '🐶', variant: 1 as const, visible: false, position: 0, matched: false },
  { value: '🐶', variant: 2 as const, visible: true, position: 1, matched: false },
  { value: '🐱', variant: 1 as const, visible: false, position: 2, matched: false },
  { value: '🐱', variant: 2 as const, visible: true, position: 3, matched: true },
  { value: '🦁', variant: 1 as const, visible: false, position: 4, matched: false },
  { value: '🦁', variant: 2 as const, visible: false, position: 5, matched: false },
  { value: '🐸', variant: 1 as const, visible: false, position: 6, matched: false },
  { value: '🐸', variant: 2 as const, visible: false, position: 7, matched: false },
]

// Esta función se ejecuta cuando el tablero avisa que tocaron una carta.
const logFlip = (payload: { position: number; faceValue: string }): void => {
  console.log('flip-card', payload)
  registrarAviso()
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
    <h1 class="text-2xl font-bold text-brand-700">🧩 Probando Board.vue</h1>

    <div ref="tablero" class="w-full">
      <Board :card-list="cartasDePrueba" @flip-card="logFlip" />
    </div>

    <CursoMisionSemaforo :misiones="misiones" @elegir="elegir" @reiniciar="reiniciar" />

    <p class="text-sm text-brand-400">Abrí la consola del navegador (F12) para ver los avisos del tablero.</p>
  </div>
</template>
