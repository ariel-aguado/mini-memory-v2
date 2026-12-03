// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 6 mirando el marcador y el reloj.
// Fijate: este archivo también usa setInterval… y lo apaga en onBeforeUnmount.
import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

interface Juego {
  moves: Ref<number>
  matchesFound: Ref<number>
  totalPairs: Ref<number>
  isWin: Ref<boolean>
  seconds: Ref<number>
  timerRunning: Ref<boolean>
}

const PREDICCIONES = ['El reloj anda igual', 'El reloj va al doble', 'Aparece un error']
const ACIERTO = 'El reloj va al doble'

export const useSemaforoClase6 = (juego: Juego) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-6', () => ({
    relojAnda: false, // Misiones 2 y 3: el reloj contó al menos un segundo
    victoriaVista: false, // Misión 1: el marcador dijo "¡Victoria!" al ganar
    prediccion: null as string | null, // Misión 4
    experimento: false, // Misión 4: el reloj fue al doble
    normalDeVuelta: false, // Misión 4: después, el reloj volvió a ir a 1 por segundo
  }))

  // Lo que muestra el marcador en pantalla.
  const textoMarcador = ref('')
  // Velocidad del reloj: segundos que cuenta por cada segundo de verdad.
  const velocidad = ref<number | null>(null)
  const muestras: { t: number; s: number }[] = []

  let intervalo: ReturnType<typeof setInterval> | null = null
  onMounted(() => {
    intervalo = setInterval(() => {
      textoMarcador.value = document.querySelector('[aria-label="Marcador"]')?.textContent ?? ''
      if (!juego.timerRunning.value) {
        muestras.length = 0
        velocidad.value = null
        return
      }
      muestras.push({ t: Date.now(), s: juego.seconds.value })
      if (muestras.length > 5) muestras.shift()
      const primera = muestras[0]
      const ultima = muestras[muestras.length - 1]
      if (ultima.t - primera.t >= 3000) {
        velocidad.value = ((ultima.s - primera.s) * 1000) / (ultima.t - primera.t)
      }
    }, 1000)
  })
  onBeforeUnmount(() => {
    if (intervalo !== null) clearInterval(intervalo)
  })

  watch(juego.seconds, (s) => {
    if (s > 0) progreso.value.relojAnda = true
  })
  watch(velocidad, (v) => {
    if (v === null) return
    const p = progreso.value
    if (v >= 1.7 && p.prediccion && p.relojAnda) p.experimento = true
    if (v > 0.7 && v < 1.3 && p.experimento) p.normalDeVuelta = true
  })

  const marcadorOk = computed(() => {
    const t = textoMarcador.value
    const estado = juego.isWin.value ? '¡Victoria!' : 'Jugando'
    return (
      t.includes(String(juego.moves.value)) &&
      t.includes(`${juego.matchesFound.value} / ${juego.totalPairs.value}`) &&
      t.includes(estado)
    )
  })
  watch(marcadorOk, (ok) => {
    if (ok && juego.isWin.value) progreso.value.victoriaVista = true
  })

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value

    let m1: Mision
    if (marcadorOk.value) {
      m1 = {
        id: 1,
        titulo: 'El marcador',
        estado: 'ok',
        mensaje: p.victoriaVista ? 'Muestra todo, y también festeja.' : 'Muestra movimientos, pares y estado. Ganá una partida para ver "¡Victoria!".',
      }
    } else if (juego.isWin.value && textoMarcador.value.includes('Jugando')) {
      m1 = { id: 1, titulo: 'El marcador', estado: 'en-curso', mensaje: 'Ganaste, pero el marcador sigue en "Jugando": revisá el v-if.' }
    } else {
      m1 = { id: 1, titulo: 'El marcador', estado: 'pendiente', mensaje: 'El marcador está vacío: todavía no recibe sus props.' }
    }

    const reloj = (id: number, titulo: string): Mision =>
      p.relojAnda
        ? { id, titulo, estado: 'ok', mensaje: 'El reloj cuenta desde el primer clic.' }
        : juego.timerRunning.value
          ? { id, titulo, estado: 'en-curso', mensaje: 'Ya tocaste una carta, pero el reloj no cuenta.' }
          : { id, titulo, estado: 'pendiente', mensaje: 'Se ve cuando el reloj cuente: tocá una carta después de las Misiones 2 y 3.' }
    const m2 = reloj(2, 'Arrancar el reloj')
    const m3 = reloj(3, 'El reloj no arranca')

    const base = { id: 4, titulo: 'Predecí: dos relojes', opciones: PREDICCIONES, elegida: p.prediccion }
    let m4: Mision
    if (!p.prediccion) {
      m4 = {
        ...base,
        estado: 'pendiente',
        mensaje: 'Si borrás la guarda 🛡️ de start() y en el watch llamás a start() dos veces seguidas, ¿qué pasa?',
      }
    } else if (!p.relojAnda) {
      m4 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Para probarlo, primero hacé andar el reloj (Misiones 2 y 3).' }
    } else if (!p.experimento) {
      m4 = {
        ...base,
        estado: 'en-curso',
        mensaje: 'Anotado. Probalo: borrá la guarda, poné start(); start() en el watch, guardá y jugá unos segundos.',
      }
    } else if (!p.normalDeVuelta) {
      m4 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          '¡Va al doble! Hay dos setInterval sumando a la vez. Volvé a poner la guarda y un solo start(), recargá la página (F5) y jugá unos segundos.',
      }
    } else {
      const resultado =
        p.prediccion === ACIERTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m4 = { ...base, estado: 'ok', mensaje: `La guarda evita que arranquen dos relojes a la vez. ${resultado}` }
    }

    return [m1, m2, m3, m4]
  })

  return { misiones, elegir, reiniciar }
}
