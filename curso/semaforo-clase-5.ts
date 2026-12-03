// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 5 mirando el tablero.
import { computed, nextTick, watch, type Ref } from 'vue'
import { usarProgreso, usarTablero } from './progreso'
import type { Mision } from './tipos'

const PREDICCIONES = ['Todo sigue igual', 'Las cartas ya no se comparan', 'Aparece un error']
const ACIERTO = 'Las cartas ya no se comparan'

export const useSemaforoClase5 = (moves: Ref<number>) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-5', () => ({
    vioPar: false, // Misión 2: aparecieron cartas con ✓
    vioTapar: false, // Misión 2: dos cartas distintas se volvieron a tapar
    prediccion: null as string | null, // Misión 3
    experimento: false, // Misión 3: hubo 3 cartas destapadas a la vez (sin deep)
    deepDeVuelta: false, // Misión 3: después del experimento, el juego volvió a contar
    reinicio: false, // Misión 4: reiniciar dejó todo como al empezar
  }))
  const { cartas, tapadas, encontradas, destapadas } = usarTablero()

  const hayTablero = computed(() => cartas.value.length === 12)

  // Misión 2: dos cartas destapadas que vuelven a "?" sin encontrarse.
  watch([destapadas, encontradas], ([ahora, pares], [antes, paresAntes]) => {
    if (pares > 0) progreso.value.vioPar = true
    if (antes === 2 && ahora === 0 && pares === paresAntes) progreso.value.vioTapar = true
    const reglasOk = progreso.value.vioPar && progreso.value.vioTapar
    if (ahora >= 3 && reglasOk && progreso.value.prediccion) progreso.value.experimento = true
  })

  watch(moves, async (ahora, antes) => {
    if (ahora > 0 && progreso.value.experimento) progreso.value.deepDeVuelta = true
    // Misión 4: los movimientos vuelven a 0 sin recargar la página.
    if (antes > 0 && ahora === 0) {
      await nextTick()
      if (tapadas.value === 12) progreso.value.reinicio = true
    }
  })

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value

    const m1: Mision = hayTablero.value
      ? { id: 1, titulo: '¡A jugar!', estado: 'ok', mensaje: 'El tablero recibe el mazo del cerebro.' }
      : { id: 1, titulo: '¡A jugar!', estado: 'pendiente', mensaje: 'Todavía no hay tablero en la página.' }

    let m2: Mision
    if (!hayTablero.value) {
      m2 = { id: 2, titulo: 'Las reglas del turno', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
    } else if (p.vioPar && p.vioTapar) {
      m2 = { id: 2, titulo: 'Las reglas del turno', estado: 'ok', mensaje: 'Los pares quedan con ✓ y los distintos se tapan.' }
    } else if (destapadas.value >= 3 && !p.prediccion) {
      m2 = {
        id: 2,
        titulo: 'Las reglas del turno',
        estado: 'en-curso',
        mensaje: 'Hay más de 2 cartas destapadas: el watch todavía no compara. ¿Lo descomentaste?',
      }
    } else {
      const falta = !p.vioPar ? 'encontrá un par' : 'equivocate a propósito: tocá dos cartas distintas'
      m2 = { id: 2, titulo: 'Las reglas del turno', estado: 'en-curso', mensaje: `Jugá un poco: ${falta}.` }
    }

    const base = { id: 3, titulo: 'Predecí: sin deep', opciones: PREDICCIONES, elegida: p.prediccion }
    let m3: Mision
    if (!p.prediccion) {
      m3 = {
        ...base,
        estado: 'pendiente',
        mensaje: 'Si en el watch borrás { deep: true }, ¿qué va a pasar al jugar?',
      }
    } else if (!(p.vioPar && p.vioTapar)) {
      m3 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Para probarlo, primero terminá la Misión 2.' }
    } else if (!p.experimento) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje: 'Anotado. Ahora probalo: borrá { deep: true } del watch, guardá y tocá 3 cartas.',
      }
    } else if (!p.deepDeVuelta) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          '¡Se destapan todas! El watch no se entera de un push si no mira "a fondo". Volvé a poner { deep: true } y jugá un turno.',
      }
    } else {
      const resultado =
        p.prediccion === ACIERTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m3 = {
        ...base,
        estado: 'ok',
        mensaje: `deep: true hace que el watch vea los cambios de adentro del array. ${resultado}`,
      }
    }

    const m4: Mision = p.reinicio
      ? { id: 4, titulo: 'Reiniciar la partida', estado: 'ok', mensaje: 'Reiniciar tapa todo y pone 0 movimientos.' }
      : !hayTablero.value
        ? { id: 4, titulo: 'Reiniciar la partida', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
        : {
            id: 4,
            titulo: 'Reiniciar la partida',
            estado: moves.value > 0 ? 'en-curso' : 'pendiente',
            mensaje: 'Jugá al menos un turno y apretá "Reiniciar partida".',
          }

    return [m1, m2, m3, m4]
  })

  return { misiones, elegir, reiniciar }
}
