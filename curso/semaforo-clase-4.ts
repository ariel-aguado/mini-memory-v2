// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 4 mirando los datos del juego.
// Ahora que conocés ref y computed, ¡ya podés leer este archivo!
import { computed, type Ref } from 'vue'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

interface Juego {
  cardList: Ref<{ visible: boolean; matched: boolean }[]>
  moves: Ref<number>
  totalPairs: Ref<number>
  matchesFound: Ref<number>
  isWin: Ref<boolean>
}

const PREDICCIONES = ['isWin sigue en false', 'isWin pasa a true', 'Aparece un error']
const ACIERTO = 'isWin pasa a true'

export const useSemaforoClase4 = (juego: Juego) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-4', () => ({
    prediccion: null as string | null,
  }))

  const cartas = computed(() => juego.cardList.value ?? [])
  const cantidad = computed(() => cartas.value.length)
  const encontradas = computed(() => cartas.value.filter((card) => card.matched).length)

  const memoriaOk = computed(() => cantidad.value === 12 && juego.moves.value === 0)
  // Los computed están bien si dan lo mismo que la cuenta hecha acá.
  const calculosOk = computed(
    () =>
      cantidad.value > 0 &&
      juego.totalPairs.value === cantidad.value / 2 &&
      juego.matchesFound.value === encontradas.value / 2 &&
      juego.isWin.value === (encontradas.value === cantidad.value),
  )
  const algunaVisible = computed(() => cartas.value.some((card) => card.visible))
  const todasEncontradas = computed(() => cantidad.value > 0 && encontradas.value === cantidad.value)

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }
  const puedeMarcar = computed(() => memoriaOk.value && calculosOk.value && !!progreso.value.prediccion)

  const misiones = computed<Mision[]>(() => {
    const m1: Mision = memoriaOk.value
      ? { id: 1, titulo: 'La memoria del juego', estado: 'ok', mensaje: 'Hay 12 cartas y 0 movimientos.' }
      : cantidad.value === 0
        ? { id: 1, titulo: 'La memoria del juego', estado: 'pendiente', mensaje: 'El mazo está vacío.' }
        : {
            id: 1,
            titulo: 'La memoria del juego',
            estado: 'en-curso',
            mensaje: `Hay ${cantidad.value} cartas y ${juego.moves.value} movimientos. Tienen que ser 12 y 0.`,
          }

    let m2: Mision
    if (!memoriaOk.value) {
      m2 = { id: 2, titulo: 'Lo que se calcula solo', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
    } else if (calculosOk.value) {
      m2 = { id: 2, titulo: 'Lo que se calcula solo', estado: 'ok', mensaje: 'totalPairs, matchesFound e isWin calculan bien.' }
    } else if (juego.totalPairs.value === 0) {
      m2 = { id: 2, titulo: 'Lo que se calcula solo', estado: 'pendiente', mensaje: 'Todavía dice "0 de 0": faltan los computed.' }
    } else {
      m2 = {
        id: 2,
        titulo: 'Lo que se calcula solo',
        estado: 'en-curso',
        mensaje: 'Algún computed da un número que no corresponde. Revisá los 3 huecos.',
      }
    }

    const m3: Mision = !memoriaOk.value
      ? { id: 3, titulo: 'Dar vuelta una carta', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
      : algunaVisible.value || todasEncontradas.value
        ? { id: 3, titulo: 'Dar vuelta una carta', estado: 'ok', mensaje: 'Las cartas se dan vuelta al tocarlas.' }
        : {
            id: 3,
            titulo: 'Dar vuelta una carta',
            estado: 'en-curso',
            mensaje: 'Tocá un botón. Si no se da vuelta, buscá el error de flipCard.',
          }

    const base = { id: 4, titulo: 'Predecí: marcar todas', opciones: PREDICCIONES, elegida: progreso.value.prediccion }
    let m4: Mision
    if (!progreso.value.prediccion) {
      m4 = {
        ...base,
        estado: 'pendiente',
        mensaje: 'El botón "Marcar todas" cambia matched en cada carta, pero no toca isWin. ¿Qué va a pasar con isWin?',
      }
    } else if (!puedeMarcar.value) {
      m4 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Para probarlo, primero terminá las Misiones 1 y 2.' }
    } else if (!todasEncontradas.value) {
      m4 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Ahora apretá "Marcar todas como encontradas".' }
    } else if (!juego.isWin.value) {
      m4 = { ...base, estado: 'en-curso', mensaje: 'Están todas encontradas pero isWin no cambió: revisá la Misión 2.' }
    } else {
      const resultado =
        progreso.value.prediccion === ACIERTO
          ? 'Acertaste tu predicción.'
          : 'No era lo que predijiste, y está bien: para eso se predice.'
      m4 = {
        ...base,
        estado: 'ok',
        mensaje: `¡isWin cambió solo! Es un computed: se recalcula cuando cambian los datos que usa. ${resultado}`,
      }
    }

    return [m1, m2, m3, m4]
  })

  return { misiones, elegir, reiniciar, puedeMarcar }
}
