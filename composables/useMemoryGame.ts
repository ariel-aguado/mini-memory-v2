// 🧠 useMemoryGame — el cerebro del juego.
// Guarda el estado (el mazo, los movimientos) y las reglas (dar vuelta una carta).
// No dibuja nada: los componentes leen de acá y llaman a sus funciones.
import { computed, ref, watch } from 'vue'

export interface CardItem {
  value: string
  variant: 1 | 2
  visible: boolean
  position: number
  matched: boolean
}

export interface CardSeed {
  id: string
  valor: string
}

// Baraja un array (algoritmo de Fisher-Yates). Te lo damos hecho:
// no es lo que enseña el curso, pero lo vas a usar.
const shuffle = <T>(array: T[]): T[] => {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Convierte cada par en 2 cartas (variant 1 y 2), las baraja y les da su position.
const buildDeck = (pares: CardSeed[]): CardItem[] => {
  const base: CardItem[] = pares.flatMap((par) => [
    { value: par.valor, variant: 1, visible: false, position: 0, matched: false },
    { value: par.valor, variant: 2, visible: false, position: 0, matched: false },
  ])
  return shuffle(base).map((card, index) => ({ ...card, position: index }))
}

export const useMemoryGame = (pares: CardSeed[]) => {
  // 🧩 MISIÓN 1 · La memoria del juego (tipo A: huecos)
  // 1. Borrá las 2 líneas "provisorias" (las que no están comentadas).
  // 2. Descomentá el bloque y completá los 2 huecos ___ .
  // ❓ buildDeck arma el mazo con los pares que recibe useMemoryGame. ¿Cómo se llaman?
  // ❓ Al empezar la partida, ¿cuántos movimientos hiciste?
  const cardList = ref<CardItem[]>([]) // ⛔ provisoria: borrá esta línea
  const moves = ref(-1) // ⛔ provisoria: borrá esta línea
  //
  // const cardList = ref<CardItem[]>(buildDeck(___))
  // const moves = ref(___)
  //
  // ✅ Lo lograste si: la página muestra 12 cartas y "Movimientos: 0".

  // Las cartas dadas vuelta en este turno (0, 1 o 2) y si se puede tocar.
  // Ya está resuelto: lo usamos en la Clase 5.
  const selection = ref<{ position: number; faceValue: string }[]>([])
  const canFlip = ref(true)
  const winCallbacks: (() => void)[] = []

  // 🧩 MISIÓN 2 · Lo que se calcula solo (tipo A: huecos)
  // 1. Borrá las 3 líneas "provisorias".
  // 2. Descomentá el bloque y completá los 3 huecos ___ .
  // ❓ ¿Cuántas cartas forman un par?
  // ❓ ¿Qué dato de la carta dice que ya encontraste su pareja?
  // ❓ Ganaste cuando encontraste… ¿cuántos pares?
  const totalPairs = computed(() => 0) // ⛔ provisoria: borrá esta línea
  const matchesFound = computed(() => 0) // ⛔ provisoria: borrá esta línea
  const isWin = computed(() => false) // ⛔ provisoria: borrá esta línea
  //
  // const totalPairs = computed(() => cardList.value.length / ___)
  // const matchesFound = computed(() => cardList.value.filter((card) => card.___).length / 2)
  // const isWin = computed(() => matchesFound.value === ___ && totalPairs.value > 0)
  //
  // ✅ Lo lograste si: la página muestra "Pares: 0 de 6".

  // 🧩 MISIÓN 3 · Dar vuelta una carta (tipo C: bug a propósito)
  // 1. Borrá la línea "provisoria".
  // 2. Descomentá el bloque. Tiene UN error a propósito: encontralo y arreglalo.
  // ❓ cardList es un ref: una caja. En el script, ¿cómo se abre la caja?
  const flipCard = (_payload: { position: number; faceValue: string }): void => {} // ⛔ provisoria: borrá esta línea
  //
  // const flipCard = (payload: { position: number; faceValue: string }): void => {
  //   if (!canFlip.value) return
  //   const card = cardList[payload.position]
  //   if (!card || card.matched || card.visible) return
  //   card.visible = true
  //   selection.value.push(payload)
  // }
  //
  // ✅ Lo lograste si: al tocar un botón, esa carta queda boca arriba.

  // Llega en la Clase 5: comparar las 2 cartas del turno y reiniciar la partida.
  const restart = (): void => {}

  // Avisa a quien se haya anotado con onWin cuando isWin pasa a true.
  watch(isWin, (won) => {
    if (won) winCallbacks.forEach((cb) => cb())
  })

  const onWin = (callback: () => void): void => {
    winCallbacks.push(callback)
  }

  return { cardList, moves, totalPairs, matchesFound, isWin, flipCard, restart, onWin }
}
