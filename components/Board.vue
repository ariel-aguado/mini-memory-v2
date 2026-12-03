<script setup lang="ts">
// 🧱 Board — el tablero del juego.
// Recibe la lista de cartas (prop) y dibuja una GameCard por cada una.
// Cuando una carta avisa, el tablero le pasa el aviso a la página.

// Así es cada carta de la lista.
interface CardItem {
  value: string
  variant: 1 | 2
  visible: boolean
  position: number
  matched: boolean
}

// 📌 Clase 3 · Lo que recibe el tablero (props)
interface Props {
  cardList: CardItem[]
}
defineProps<Props>()

// 📌 Clase 3 · El tablero pasa el aviso: la carta dice "select-card"
// y el tablero se lo cuenta a la página como "flip-card".
const emit = defineEmits<{
  (e: 'flip-card', payload: { position: number; faceValue: string }): void
}>()
const onSelectCard = (payload: { position: number; faceValue: string }): void => {
  emit('flip-card', payload)
}
</script>

<template>
  <section
    class="grid w-full grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto p-4 sm:p-6"
    aria-label="Tablero de juego"
  >
    <!-- 📌 Clase 3 · Una GameCard por cada carta de la lista. La key no se repite. -->
    <GameCard
      v-for="card in cardList"
      :key="card.position"
      :value="card.value"
      :visible="card.visible"
      :matched="card.matched"
      :position="card.position"
      @select-card="onSelectCard"
    />
  </section>
</template>
