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
  // 📌 Clase 4 · La memoria del juego (ref): el mazo y los movimientos.
  const cardList = ref<CardItem[]>(buildDeck(pares))
  const moves = ref(0)

  // Las cartas dadas vuelta en este turno (0, 1 o 2) y si se puede tocar otra.
  const selection = ref<{ position: number; faceValue: string }[]>([])
  const canFlip = ref(true)
  const winCallbacks: (() => void)[] = []

  // 📌 Clase 4 · Lo que se calcula solo (computed).
  const totalPairs = computed(() => cardList.value.length / 2)
  const matchesFound = computed(() => cardList.value.filter((card) => card.matched).length / 2)
  const isWin = computed(() => matchesFound.value === totalPairs.value && totalPairs.value > 0)

  // 📌 Clase 4 · Dar vuelta una carta. En el script, un ref se abre con .value.
  const flipCard = (payload: { position: number; faceValue: string }): void => {
    if (!canFlip.value) return
    const card = cardList.value[payload.position]
    if (!card || card.matched || card.visible) return
    card.visible = true
    selection.value.push(payload)
  }

  // 🧩 MISIÓN 2 · Las reglas del turno (tipo B: ordenar)
  // Descomentá el bloque (Ctrl+/). Adentro hay 4 pasos marcados con 👉: están MEZCLADOS.
  // Ordenalos moviendo cada paso con su línea 👉 (Alt+↑ / Alt+↓ mueve una línea).
  // ❓ Para comparar las dos cartas, primero hay que sacarlas del turno: a y b.
  // ❓ Mientras se espera para taparlas, nadie puede tocar otra carta.
  //
  // watch(
  //   selection,
  //   (current) => {
  //     if (current.length !== 2) return
  //
  //     // 👉 comparar: si son iguales quedan encontradas; si no, se tapan al segundo
  //     if (a.faceValue === b.faceValue) {
  //       cardList.value[a.position].matched = true
  //       cardList.value[b.position].matched = true
  //       selection.value = []
  //       canFlip.value = true
  //     } else {
  //       setTimeout(() => {
  //         cardList.value[a.position].visible = false
  //         cardList.value[b.position].visible = false
  //         selection.value = []
  //         canFlip.value = true
  //       }, 1000)
  //     }
  //     // 👉 contar el movimiento
  //     moves.value += 1
  //     // 👉 sacar las dos cartas del turno
  //     const [a, b] = current
  //     // 👉 bloquear: nadie puede tocar otra carta
  //     canFlip.value = false
  //   },
  //   { deep: true },
  // )
  //
  // ✅ Lo lograste si: dos cartas iguales quedan con ✓ y dos distintas se tapan al segundo.

  // 🧩 MISIÓN 4 · Reiniciar la partida (tipo A: huecos)
  // 1. Borrá la línea "provisoria".
  // 2. Descomentá el bloque y completá los 4 huecos ___ : todo vuelve a como estaba al empezar.
  // ❓ Mirá arriba cómo se crean cardList, moves, selection y canFlip.
  const restart = (): void => {} // ⛔ provisoria: borrá esta línea
  //
  // const restart = (): void => {
  //   cardList.value = buildDeck(___)
  //   moves.value = ___
  //   selection.value = ___
  //   canFlip.value = ___
  // }
  //
  // ✅ Lo lograste si: después de jugar, "Reiniciar partida" tapa todo, baraja y pone 0 movimientos.

  // Avisa a quien se haya anotado con onWin cuando isWin pasa a true.
  watch(isWin, (won) => {
    if (won) winCallbacks.forEach((cb) => cb())
  })

  const onWin = (callback: () => void): void => {
    winCallbacks.push(callback)
  }

  return { cardList, moves, totalPairs, matchesFound, isWin, flipCard, restart, onWin }
}
