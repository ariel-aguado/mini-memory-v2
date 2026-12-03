// 🛠️ Herramienta del curso, no es parte del juego.
// Clase 1: explorar el juego terminado, cambiar el título y romperlo a propósito.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

const TITULO_ORIGINAL = '🧩 Mini Memory'

const PIEZAS = ['Board.vue', 'Timer.vue', 'ScoreBoard.vue']
const PIEZA_CORRECTA = 'Timer.vue'

const PREDICCIONES_ERROR = [
  'Nada: la página sigue igual',
  'Aparece un error que dice archivo y línea',
  'La página queda en blanco, sin aviso',
]
const ERROR_CORRECTO = 'Aparece un error que dice archivo y línea'

export const useSemaforoClase1 = () => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-1', () => ({
    pieza: null as string | null, // Misión 1: qué archivo dibuja el reloj
    piezasComprobadas: false, // Misión 1: abrió los archivos de components/
    tituloCambiado: false, // Misión 2: el <h1> ya no dice "Mini Memory"
    prediccionError: null as string | null, // Misión 3
    errorArreglado: false, // Misión 3
    pares: false, // Misión 4: anotó sus 6 pares
  }))

  // Mira el título de la página cada medio segundo.
  const titulo = ref(TITULO_ORIGINAL)
  let intervalo: ReturnType<typeof setInterval> | null = null
  onMounted(() => {
    const mirar = (): void => {
      titulo.value = document.querySelector('h1')?.textContent?.trim() ?? ''
      if (titulo.value && titulo.value !== TITULO_ORIGINAL) progreso.value.tituloCambiado = true
    }
    mirar()
    intervalo = setInterval(mirar, 500)
  })
  onBeforeUnmount(() => {
    if (intervalo !== null) clearInterval(intervalo)
  })

  const elegir = (id: number, opcion: string): void => {
    if (id === 1 && !progreso.value.pieza) progreso.value.pieza = opcion
    if (id === 3 && !progreso.value.prediccionError) progreso.value.prediccionError = opcion
  }
  const confirmar = (id: number): void => {
    if (id === 1) progreso.value.piezasComprobadas = true
    if (id === 3) progreso.value.errorArreglado = true
    if (id === 4) progreso.value.pares = true
  }

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value

    // Misión 1 · Predecí: qué archivo dibuja cada pieza.
    const base1 = { id: 1, titulo: 'Predecí: ¿quién dibuja qué?', opciones: PIEZAS, elegida: p.pieza }
    let m1: Mision
    if (!p.pieza) {
      m1 = { ...base1, estado: 'pendiente', mensaje: 'Anotá en papel qué archivo dibuja cada pieza. Para empezar: ¿qué archivo dibuja el reloj?' }
    } else if (!p.piezasComprobadas) {
      m1 = {
        ...base1,
        estado: 'en-curso',
        mensaje: 'Anotado. Ahora abrí la carpeta components/ y comprobá tus 5 predicciones.',
        confirmar: 'Comprobé las 5 piezas',
      }
    } else {
      const resultado = p.pieza === PIEZA_CORRECTA ? 'Acertaste con el reloj.' : 'El reloj lo dibuja Timer.vue: ¡ahora ya lo sabés!'
      m1 = { ...base1, estado: 'ok', mensaje: `Cada pieza del juego es un archivo de components/. ${resultado}` }
    }

    // Misión 2 · Tu nombre en el título.
    const m2: Mision = p.tituloCambiado
      ? { id: 2, titulo: 'Tu nombre en el juego', estado: 'ok', mensaje: '¡Cambiaste una línea y la página cambió sola!' }
      : { id: 2, titulo: 'Tu nombre en el juego', estado: 'pendiente', mensaje: 'Buscá la Misión 2 en pages/index.vue.' }

    // Misión 3 · Rompelo a propósito.
    const base3 = { id: 3, titulo: 'Predecí: rompelo a propósito', opciones: PREDICCIONES_ERROR, elegida: p.prediccionError }
    let m3: Mision
    if (!p.tituloCambiado) {
      m3 = { ...base3, estado: 'pendiente', mensaje: 'Primero terminá la Misión 2.', opciones: undefined }
    } else if (!p.prediccionError) {
      m3 = { ...base3, estado: 'pendiente', mensaje: 'Antes de borrar el >, ¿qué va a pasar?' }
    } else if (!p.errorArreglado) {
      m3 = {
        ...base3,
        estado: 'en-curso',
        mensaje: 'Anotado. Borrá el >, guardá y leé el error. Después volvé a ponerlo.',
        confirmar: 'Lo arreglé y el juego anda',
      }
    } else {
      const resultado =
        p.prediccionError === ERROR_CORRECTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m3 = { ...base3, estado: 'ok', mensaje: `Los errores dicen archivo y línea: leerlos es la mitad del trabajo. ${resultado}` }
    }

    // Misión 4 · Tus pares (en papel).
    const m4: Mision = p.pares
      ? { id: 4, titulo: 'Tus 6 pares', estado: 'ok', mensaje: 'Tu tema está listo: en la Clase 8 lo ponés en el juego.' }
      : {
          id: 4,
          titulo: 'Tus 6 pares',
          estado: 'pendiente',
          mensaje: 'Elegí un tema y anotá 6 pares en papel: un nombre y un emoji para cada uno, sin repetir.',
          confirmar: 'Anoté mis 6 pares',
        }

    return [m1, m2, m3, m4]
  })

  return { misiones, elegir, confirmar, reiniciar }
}
