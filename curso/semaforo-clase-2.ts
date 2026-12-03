// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 2 mirando lo que muestran
// las cartas del banco de pruebas. No hace falta entender este archivo:
// después de la Clase 4 vas a poder leerlo entero.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Mision } from './tipos'

const CLAVE = 'mini-memory:semaforo-clase-2'
const PREDICCIONES = ['Muestra ?', 'Muestra 🐶', 'Aparece un error']
const ACIERTO = 'Muestra 🐶'

interface Progreso {
  aviso: boolean // Misión 2: llegó un select-card de una carta no encontrada
  prediccion: string | null // Misión 3: lo que el alumno predijo
  experimento: boolean // Misión 3: la primera carta se vio boca arriba
}

const progresoInicial = (): Progreso => ({ aviso: false, prediccion: null, experimento: false })

export const useSemaforoClase2 = () => {
  // El contenedor de las cartas: el banco de pruebas lo marca con ref="tablero"
  // y cada carta con el atributo data-carta.
  const tablero = ref<HTMLElement | null>(null)
  const textos = ref<string[]>([])
  const progreso = ref<Progreso>(progresoInicial())

  const leerCartas = (): void => {
    const cartas = tablero.value?.querySelectorAll('[data-carta]') ?? []
    textos.value = Array.from(cartas, (carta) => carta.textContent ?? '')
  }
  const muestra = (indice: number, texto: string): boolean =>
    (textos.value[indice] ?? '').includes(texto)

  // Las cartas cambian cuando el alumno guarda GameCard.vue: un
  // MutationObserver vuelve a leerlas cada vez que cambia el HTML.
  let observador: MutationObserver | null = null
  onMounted(() => {
    // El progreso se guarda en la pestaña para no perderlo al editar archivos.
    const guardado = sessionStorage.getItem(CLAVE)
    if (guardado) progreso.value = { ...progresoInicial(), ...JSON.parse(guardado) }
    leerCartas()
    if (tablero.value) {
      observador = new MutationObserver(leerCartas)
      observador.observe(tablero.value, { subtree: true, childList: true, characterData: true })
    }
  })
  onBeforeUnmount(() => observador?.disconnect())
  watch(progreso, (valor) => sessionStorage.setItem(CLAVE, JSON.stringify(valor)), { deep: true })

  // Misión 1: la carta "boca arriba" muestra el emoji y la "encontrada" el ✓.
  // (La primera carta no se mira acá porque la Misión 3 la cambia a propósito.)
  const propsOk = computed(() => muestra(1, '🐶') && muestra(2, '✓'))
  const primeraBocaArriba = computed(() => muestra(0, '🐶'))

  // Misión 3: el experimento cuenta solo si antes hubo una predicción.
  watch([propsOk, primeraBocaArriba], ([ok, arriba]) => {
    if (ok && arriba && progreso.value.prediccion) progreso.value.experimento = true
  })

  const registrarAviso = (payload: { position: number; faceValue: string }): void => {
    if ((payload.position === 0 || payload.position === 1) && payload.faceValue === '🐶') {
      progreso.value.aviso = true
    }
  }

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }

  const reiniciar = (): void => {
    progreso.value = progresoInicial()
  }

  const misiones = computed<Mision[]>(() => {
    const { aviso, prediccion, experimento } = progreso.value

    const m1: Mision = propsOk.value
      ? { id: 1, titulo: 'La carta recibe datos', estado: 'ok', mensaje: 'Cada carta muestra su estado.' }
      : {
          id: 1,
          titulo: 'La carta recibe datos',
          estado: 'pendiente',
          mensaje: 'Las cartas todavía no reciben sus datos: por eso muestran "?".',
        }

    let m2: Mision
    if (aviso && propsOk.value) {
      m2 ={ id: 2, titulo: 'La carta avisa', estado: 'ok', mensaje: 'La página recibió el aviso de la carta.' }
    } else if (!propsOk.value) {
      m2 = { id: 2, titulo: 'La carta avisa', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
    } else {
      m2 = {
        id: 2,
        titulo: 'La carta avisa',
        estado: 'en-curso',
        mensaje: 'Tocá la primera carta. Si no pasa nada, buscá el error del bloque.',
      }
    }

    const base = { id: 3, titulo: 'Predecí: sin los dos puntos', opciones: PREDICCIONES, elegida: prediccion }
    let m3: Mision
    if (!prediccion) {
      m3 = {
        ...base,
        estado: 'pendiente',
        mensaje:
          'Antes de tocar nada: si en pages/index.vue le quitás los dos puntos a :visible="false" de la primera carta, ¿qué va a mostrar?',
      }
    } else if (!propsOk.value) {
      m3 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Para probarlo, primero completá la Misión 1.' }
    } else if (!experimento) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          'Anotado. Ahora probalo: en pages/index.vue borrá los dos puntos de :visible="false" en la primera carta y guardá.',
      }
    } else if (primeraBocaArriba.value) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          '¡Muestra 🐶! El texto "false" no está vacío, así que cuenta como verdadero. Ahora volvé a poner los dos puntos.',
      }
    } else {
      const resultado =
        prediccion === ACIERTO
          ? 'Acertaste tu predicción.'
          : 'No era lo que predijiste, y está bien: para eso se predice.'
      m3 = {
        ...base,
        estado: 'ok',
        mensaje: `Regla: si no es un texto fijo, va con ":". ${resultado}`,
      }
    }

    return [m1, m2, m3]
  })

  return { tablero, misiones, registrarAviso, elegir, reiniciar }
}
