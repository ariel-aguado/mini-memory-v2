<script setup lang="ts">
// 🧱 Board — el tablero del juego.
// Recibe la lista de cartas (prop) y dibuja una GameCard por cada una.
// Cuando una carta avisa, el tablero le pasa el aviso a la página.

// Así es cada carta de la lista (mirá cartasDePrueba en pages/index.vue).
interface CardItem {
  value: string
  variant: 1 | 2
  visible: boolean
  position: number
  matched: boolean
}

interface Props {
  cardList: CardItem[]
}

// 🧩 MISIÓN 1 · El tablero recibe la lista (tipo A: huecos) — parte 1 de 2
// Descomentá la línea de abajo (Ctrl+/) y completá el hueco ___ .
// ❓ ¿Cómo se llama la interface que dice qué recibe el tablero?
//
// defineProps<___>()
//
// La parte 2 está abajo, en el <template>.

// 🧩 MISIÓN 2 · El tablero pasa el aviso (tipo B: ordenar)
// 1. Borrá la línea "provisoria" (la que no está comentada).
// 2. Descomentá el bloque. Las 6 líneas están MEZCLADAS: ordenalas.
// ❓ Primero se declara el evento del tablero (emit), después la función que lo usa.
//    Fijate qué línea abre cada bloque { y cuál lo cierra }.
const onSelectCard = (_payload: unknown): void => {} // ⛔ provisoria: borrá esta línea
//
//   emit('flip-card', payload)
// const emit = defineEmits<{
// }
//   (e: 'flip-card', payload: { position: number; faceValue: string }): void
// const onSelectCard = (payload: { position: number; faceValue: string }): void => {
// }>()
//
// ✅ Lo lograste si: al tocar una carta boca abajo, la Misión 2 se pone en verde
//    y en la consola (F12) aparece "flip-card".
</script>

<template>
  <section
    class="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto p-4 sm:p-6"
    aria-label="Tablero de juego"
  >
    <!--
      🧩 MISIÓN 1 · parte 2 de 2
      Seleccioná el bloque de abajo (las 11 líneas: también la que abre
      y la que cierra el comentario) y apretá Ctrl+/.
      Completá los 2 huecos ___ .
      ❓ v-for repite la etiqueta una vez por cada carta de cardList.
         ¿Qué nombre le da a cada carta? Mirá cómo se usa en las líneas de abajo.
      ❓ La key es el documento de identidad de cada carta: no se puede repetir.
         En cartasDePrueba, ¿qué dato es distinto en las 6 cartas?
      ✅ Lo lograste si: se ven 6 cartas y en el semáforo la Misión 1 está en verde.
    -->
    <!--
    <GameCard
      v-for="___ in cardList"
      :key="___"
      :value="card.value"
      :visible="card.visible"
      :matched="card.matched"
      :position="card.position"
      @select-card="onSelectCard"
    />
    -->
  </section>
</template>
