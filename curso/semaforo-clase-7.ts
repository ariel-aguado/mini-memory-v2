// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 7 mirando qué pasa al ganar.
import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

interface Juego {
  isWin: Ref<boolean>
  moves: Ref<number>
  seconds: Ref<number>
  timerRunning: Ref<boolean>
}

const CLAVE_RECORD = 'mini-memory:best-score'
const PREDICCIONES = ['Funciona igual', 'Se borra el récord', 'Error: el servidor no tiene localStorage']
const ACIERTO = 'Error: el servidor no tiene localStorage'

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms))

export const useSemaforoClase7 = (juego: Juego) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-7', () => ({
    ventanaOk: false, // Misión 1: al ganar apareció la ventana con movimientos y tiempo
    festejoOk: false, // Misión 2: al ganar el reloj se detuvo y hubo confeti
    ganadas: 0, // partidas ganadas con el semáforo mirando
    prediccion: null as string | null, // Misión 3
    probado: false, // Misión 3: avisó que lo probó
    recordOk: false, // Misión 4: ganó más rápido y apareció el cartel
    recordFallido: false, // Misión 4: ganó más rápido y el cartel NO apareció
  }))

  // El récord guardado antes de ganar. Lo vamos leyendo mientras se juega,
  // porque al ganar la página lo actualiza enseguida.
  const recordAntes = ref<number | null>(null)
  let intervalo: ReturnType<typeof setInterval> | null = null
  onMounted(() => {
    const leerRecord = (): void => {
      if (juego.isWin.value) return
      const guardado = localStorage.getItem(CLAVE_RECORD)
      recordAntes.value = guardado === null ? null : Number(guardado)
    }
    leerRecord()
    intervalo = setInterval(leerRecord, 500)
  })
  onBeforeUnmount(() => {
    if (intervalo !== null) clearInterval(intervalo)
  })

  watch(juego.isWin, async (gano) => {
    if (!gano) return
    const p = progreso.value
    const anterior = recordAntes.value
    await esperar(600)
    p.ganadas += 1
    const ventana = document.querySelector('[role="dialog"]')?.textContent ?? ''
    const mm = Math.floor(juego.seconds.value / 60).toString().padStart(2, '0')
    const ss = (juego.seconds.value % 60).toString().padStart(2, '0')
    if (ventana.includes(String(juego.moves.value)) && ventana.includes(`${mm}:${ss}`)) p.ventanaOk = true
    if (!juego.timerRunning.value && document.querySelector('canvas')) p.festejoOk = true
    if (anterior !== null && juego.seconds.value < anterior) {
      if (ventana.includes('Nuevo récord')) p.recordOk = true
      else p.recordFallido = true
    }
  })

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }
  const confirmar = (id: number): void => {
    if (id === 3) progreso.value.probado = true
  }

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value
    const ganaPara = 'Ganá una partida para comprobarlo.'

    const m1: Mision = p.ventanaOk
      ? { id: 1, titulo: 'La ventana de victoria', estado: 'ok', mensaje: 'Al ganar aparece la ventana con tus datos.' }
      : p.ganadas > 0
        ? { id: 1, titulo: 'La ventana de victoria', estado: 'en-curso', mensaje: 'Ganaste, pero no apareció la ventana con tus movimientos y tu tiempo.' }
        : { id: 1, titulo: 'La ventana de victoria', estado: 'pendiente', mensaje: ganaPara }

    const m2: Mision = p.festejoOk
      ? { id: 2, titulo: 'El festejo', estado: 'ok', mensaje: 'Al ganar, el reloj se detiene y hay confeti.' }
      : p.ganadas > 0
        ? { id: 2, titulo: 'El festejo', estado: 'en-curso', mensaje: 'Ganaste, pero faltó el confeti o el reloj siguió andando.' }
        : { id: 2, titulo: 'El festejo', estado: 'pendiente', mensaje: ganaPara }

    const base = { id: 3, titulo: 'Predecí: localStorage afuera', opciones: PREDICCIONES, elegida: p.prediccion }
    let m3: Mision
    if (!p.prediccion) {
      m3 = {
        ...base,
        estado: 'pendiente',
        mensaje: 'Si la línea con localStorage.getItem pasa afuera de onMounted (antes de él), ¿qué pasa al recargar?',
      }
    } else if (!p.probado) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          'Anotado. Probalo: mové esa línea arriba de onMounted, guardá y recargá (F5). Mirá qué pasa, devolvela adentro y apretá el botón.',
        confirmar: 'Ya lo probé y lo devolví',
      }
    } else {
      const resultado =
        p.prediccion === ACIERTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m3 = {
        ...base,
        estado: 'ok',
        mensaje: `Nuxt arma la página primero en el servidor, donde no hay navegador ni localStorage. onMounted corre solo en el navegador. ${resultado}`,
      }
    }

    let m4: Mision
    if (p.recordOk) {
      m4 = { id: 4, titulo: 'El récord que nunca aparece', estado: 'ok', mensaje: '¡Nuevo récord personal! El cartel aparece cuando corresponde.' }
    } else if (p.recordFallido) {
      m4 = {
        id: 4,
        titulo: 'El récord que nunca aparece',
        estado: 'en-curso',
        mensaje: 'Ganaste más rápido que tu récord y el cartel no apareció. Buscá el error y ganá otra vez.',
      }
    } else {
      m4 = {
        id: 4,
        titulo: 'El récord que nunca aparece',
        estado: 'pendiente',
        mensaje:
          'Ganá más rápido que tu récord. Truco: en F12 → Application → Local Storage, poné mini-memory:best-score en 999.',
      }
    }

    return [m1, m2, m3, m4]
  })

  return { misiones, elegir, confirmar, reiniciar }
}
