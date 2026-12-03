// 🛠️ Herramienta del curso, no es parte del juego.
// Clase 9: publicar no se puede comprobar desde la página, así que esas
// misiones se confirman con un botón. La Misión 3 sí se comprueba sola.
import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

const PREDICCIONES = ['Una copia del proyecto', 'Archivos HTML, CSS y JS listos', 'Nada: solo un mensaje']
const ACIERTO = 'Archivos HTML, CSS y JS listos'

export const useSemaforoClase9 = (moves: Ref<number>) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-9', () => ({
    prediccion: null as string | null, // Misión 1
    generado: false, // Misión 1: encontró index.html en .output/public
    publicado: false, // Misión 2: abrió su URL en el celular
    rojoVisto: false, // Misión 3: el marcador se puso en rojo después de 20 movimientos
  }))

  // ¿El marcador tiene el borde rojo?
  const marcadorRojo = ref(false)
  let intervalo: ReturnType<typeof setInterval> | null = null
  onMounted(() => {
    intervalo = setInterval(() => {
      marcadorRojo.value = !!document.querySelector('[aria-label="Marcador"]')?.classList.contains('ring-red-400')
      if (marcadorRojo.value && moves.value > 20) progreso.value.rojoVisto = true
    }, 500)
  })
  onBeforeUnmount(() => {
    if (intervalo !== null) clearInterval(intervalo)
  })

  const elegir = (_id: number, opcion: string): void => {
    if (!progreso.value.prediccion) progreso.value.prediccion = opcion
  }
  const confirmar = (id: number): void => {
    if (id === 1) progreso.value.generado = true
    if (id === 2) progreso.value.publicado = true
  }

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value

    const base = { id: 1, titulo: 'Predecí: pnpm generate', opciones: PREDICCIONES, elegida: p.prediccion }
    let m1: Mision
    if (!p.prediccion) {
      m1 = { ...base, estado: 'pendiente', mensaje: 'Antes de escribir pnpm generate en la terminal: ¿qué va a aparecer?' }
    } else if (!p.generado) {
      m1 = {
        ...base,
        estado: 'en-curso',
        mensaje: 'Anotado. En la terminal: Ctrl+C, pnpm generate, y buscá la carpeta .output/public.',
        confirmar: 'Encontré index.html',
      }
    } else {
      const resultado =
        p.prediccion === ACIERTO ? 'Acertaste tu predicción.' : 'No era lo que predijiste, y está bien: para eso se predice.'
      m1 = { ...base, estado: 'ok', mensaje: `.output/public es tu juego listo para cualquier servidor. ${resultado}` }
    }

    const m2: Mision = p.publicado
      ? { id: 2, titulo: 'Publicalo', estado: 'ok', mensaje: '¡Tu juego está en internet!' }
      : {
          id: 2,
          titulo: 'Publicalo',
          estado: p.generado ? 'en-curso' : 'pendiente',
          mensaje: 'Seguí la guía del README y abrí tu URL en un celular.',
          confirmar: p.generado ? 'Lo abrí en el celular' : undefined,
        }

    let m3: Mision
    if (p.rojoVisto) {
      m3 = { id: 3, titulo: 'Revisá a la IA', estado: 'ok', mensaje: 'Corregiste a la IA: el marcador se pone en rojo.' }
    } else if (moves.value > 20) {
      m3 = {
        id: 3,
        titulo: 'Revisá a la IA',
        estado: 'en-curso',
        mensaje: `Ya van ${moves.value} movimientos y el marcador no está en rojo. La IA se equivocó: ¿dónde?`,
      }
    } else {
      m3 = {
        id: 3,
        titulo: 'Revisá a la IA',
        estado: 'pendiente',
        mensaje: `Leé IA-RESPUESTA.md y predecí si funciona. Después probalo: hacé más de 20 movimientos (van ${moves.value}).`,
      }
    }

    return [m1, m2, m3]
  })

  return { misiones, elegir, confirmar, reiniciar }
}
