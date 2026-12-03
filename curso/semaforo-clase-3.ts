// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 3 mirando las cartas que
// dibuja el tablero. No hace falta entender este archivo: después de la
// Clase 4 vas a poder leerlo entero.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Mision } from './tipos'

const CLAVE = 'mini-memory:semaforo-clase-3'
const PREDICCIONES = [
  'Hay que tocar Board.vue',
  'Alcanza con el array',
  'Aparece un error',
]
const ACIERTO = 'Alcanza con el array'
const CARTAS_DE_PRUEBA = 6

interface Progreso {
  aviso: boolean // Misión 2: la página recibió un flip-card
  prediccion: string | null // Misión 3: lo que el alumno predijo
}

interface CartaEnPantalla {
  etiqueta: string // "Carta 1", "Carta 2"… sale de la prop position
  texto: string // lo que muestra: "?", el emoji o el ✓
  clave: string | null // la :key que le puso el v-for (null si no tiene)
}

// Vue (en modo desarrollo) le cuelga a cada elemento el componente al que
// pertenece: de ahí sacamos la key con la que el v-for creó cada carta.
const leerClave = (boton: Element): string | null => {
  const componente = (boton as { __vueParentComponent?: { vnode: { key: unknown } } }).__vueParentComponent
  if (!componente) return 'sin-datos' // modo producción: no se puede comprobar
  const { key } = componente.vnode
  return key === null || key === undefined ? null : String(key)
}

const progresoInicial = (): Progreso => ({ aviso: false, prediccion: null })

export const useSemaforoClase3 = () => {
  // El contenedor del tablero: el banco de pruebas lo marca con ref="tablero".
  const tablero = ref<HTMLElement | null>(null)
  const cartas = ref<CartaEnPantalla[]>([])
  const progreso = ref<Progreso>(progresoInicial())

  const leerCartas = (): void => {
    const botones = tablero.value?.querySelectorAll('button[aria-label^="Carta"]') ?? []
    cartas.value = Array.from(botones, (boton) => ({
      etiqueta: boton.getAttribute('aria-label') ?? '',
      texto: boton.textContent ?? '',
      clave: leerClave(boton),
    }))
  }
  const muestra = (etiqueta: string, texto: string): boolean =>
    cartas.value.some((carta) => carta.etiqueta === etiqueta && carta.texto.includes(texto))

  // Cuando el alumno guarda un archivo, el tablero cambia: un
  // MutationObserver vuelve a leer las cartas cada vez.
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

  const cantidad = computed(() => cartas.value.length)
  const etiquetasRepetidas = computed(() => {
    const etiquetas = cartas.value.map((carta) => carta.etiqueta)
    return etiquetas.filter((etiqueta, i) => etiquetas.indexOf(etiqueta) !== i)
  })

  const clavesOk = computed(() => {
    const claves = cartas.value.map((carta) => carta.clave)
    if (claves.includes('sin-datos')) return true
    return !claves.includes(null) && new Set(claves).size === claves.length
  })

  // Misión 1: aparecen las cartas de prueba y cada una muestra su estado
  // (la Carta 2 está boca arriba y la Carta 4 ya fue encontrada).
  const listaOk = computed(
    () =>
      cantidad.value >= CARTAS_DE_PRUEBA &&
      muestra('Carta 1', '?') &&
      muestra('Carta 2', '🐶') &&
      muestra('Carta 4', '✓') &&
      clavesOk.value,
  )

  const registrarAviso = (): void => {
    progreso.value.aviso = true
  }

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }

  const reiniciar = (): void => {
    progreso.value = progresoInicial()
  }

  const misiones = computed<Mision[]>(() => {
    const { aviso, prediccion } = progreso.value

    let m1: Mision
    if (listaOk.value) {
      m1 = { id: 1, titulo: 'El tablero recibe la lista', estado: 'ok', mensaje: `El tablero dibuja ${cantidad.value} cartas.` }
    } else if (cantidad.value > 0 && !clavesOk.value) {
      m1 = {
        id: 1,
        titulo: 'El tablero recibe la lista',
        estado: 'en-curso',
        mensaje: 'Las cartas aparecen, pero la key falta o se repite: cada carta necesita una key distinta.',
      }
    } else if (cantidad.value > 0) {
      m1 = {
        id: 1,
        titulo: 'El tablero recibe la lista',
        estado: 'en-curso',
        mensaje: 'Ya aparecen cartas, pero alguna no muestra su estado. Revisá las props que le pasás a GameCard.',
      }
    } else {
      m1 = {
        id: 1,
        titulo: 'El tablero recibe la lista',
        estado: 'pendiente',
        mensaje: 'El tablero está vacío: todavía no dibuja las cartas de la lista.',
      }
    }

    let m2: Mision
    if (aviso && listaOk.value) {
      m2 = { id: 2, titulo: 'El tablero pasa el aviso', estado: 'ok', mensaje: 'La página recibió el aviso "flip-card".' }
    } else if (!listaOk.value) {
      m2 = { id: 2, titulo: 'El tablero pasa el aviso', estado: 'pendiente', mensaje: 'Primero, la Misión 1.' }
    } else {
      m2 = {
        id: 2,
        titulo: 'El tablero pasa el aviso',
        estado: 'en-curso',
        mensaje: 'Tocá una carta boca abajo. Si la página no se entera, ordená el bloque de la Misión 2.',
      }
    }

    const base = { id: 3, titulo: 'Predecí: 8 cartas', opciones: PREDICCIONES, elegida: prediccion }
    let m3: Mision
    if (!prediccion) {
      m3 = {
        ...base,
        estado: 'pendiente',
        mensaje: 'Antes de tocar nada: para tener 8 cartas en vez de 6, ¿qué hay que hacer?',
      }
    } else if (cantidad.value >= CARTAS_DE_PRUEBA + 2 && etiquetasRepetidas.value.length > 0) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje: `¡Casi! Hay dos cartas que dicen ser la "${etiquetasRepetidas.value[0]}". Cada carta necesita su propia position.`,
      }
    } else if (!listaOk.value) {
      m3 = { ...base, estado: 'en-curso', mensaje: 'Anotado. Para probarlo, primero completá la Misión 1.' }
    } else if (cantidad.value < CARTAS_DE_PRUEBA + 2) {
      m3 = {
        ...base,
        estado: 'en-curso',
        mensaje:
          'Anotado. Ahora probalo: en pages/index.vue agregá un par nuevo (2 cartas) a cartasDePrueba, sin tocar Board.vue.',
      }
    } else {
      const resultado =
        prediccion === ACIERTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m3 = {
        ...base,
        estado: 'ok',
        mensaje: `¡${cantidad.value} cartas sin tocar el tablero! Los datos deciden cuántas hay. ${resultado}`,
      }
    }

    return [m1, m2, m3]
  })

  return { tablero, misiones, registrarAviso, elegir, reiniciar }
}
