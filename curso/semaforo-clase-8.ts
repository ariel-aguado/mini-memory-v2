// 🛠️ Herramienta del curso, no es parte del juego.
// Comprueba en vivo las misiones de la Clase 8: colores, cartas, fuente y reloj.
import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import cardsData from '~/assets/data/cards.json'
import { usarProgreso } from './progreso'
import type { Mision } from './tipos'

const VIOLETA_ORIGINAL = 'rgb(124, 58, 237)' // brand-600 de la paleta violeta
const CARTAS_ORIGINALES = ['🐱', '🐶', '🦁', '🐼', '🦊', '🐦']

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms))

export const useSemaforoClase8 = (moves: Ref<number>) => {
  const { progreso, reiniciar } = usarProgreso('mini-memory:semaforo-clase-8', () => ({
    relojOk: false, // Misión 4: al reiniciar, el reloj volvió a 00:00
    relojFallido: false, // Misión 4: al reiniciar, el reloj quedó con el tiempo viejo
  }))

  // Lo que hay que mirar en la página (se actualiza cada segundo).
  const colorBoton = ref('')
  const fuenteCargada = ref<string | null>(null)
  const hayLinkDeFuente = ref(false)
  let intervalo: ReturnType<typeof setInterval> | null = null
  onMounted(() => {
    const mirar = (): void => {
      const boton = document.querySelector('.btn-primary')
      colorBoton.value = boton ? getComputedStyle(boton).backgroundColor : ''
      // ¿Hay un link a Google Fonts que ya cargó, y pide la fuente que usa la página?
      const link = document.querySelector<HTMLLinkElement>('link[href*="fonts.googleapis.com/css"]')
      hayLinkDeFuente.value = !!link
      const primera = getComputedStyle(document.documentElement).fontFamily.split(',')[0].replace(/["']/g, '').trim()
      const pedidas = link ? (new URL(link.href).searchParams.getAll('family').map((f) => f.split(':')[0])) : []
      const pideLaMisma = pedidas.some((f) => f.toLowerCase() === primera.toLowerCase())
      fuenteCargada.value = link?.sheet && pideLaMisma ? primera : null
    }
    mirar()
    intervalo = setInterval(mirar, 1000)
  })
  onBeforeUnmount(() => {
    if (intervalo !== null) clearInterval(intervalo)
  })

  // Misión 4: después de reiniciar (movimientos > 0 → 0), ¿el reloj dice 00:00?
  watch(moves, async (ahora, antes) => {
    if (!(antes > 0 && ahora === 0)) return
    await esperar(300)
    const reloj = document.querySelector('[aria-label="Tiempo"]')?.textContent ?? ''
    if (reloj.includes('00:00')) progreso.value.relojOk = true
    else progreso.value.relojFallido = true
  })

  const valores = cardsData.pares.map((par) => par.valor)
  const repetidos = valores.filter((valor, i) => valores.indexOf(valor) !== i)
  const cambiadas = valores.filter((valor) => !CARTAS_ORIGINALES.includes(valor)).length

  const misiones = computed<Mision[]>(() => {
    const p = progreso.value

    const m1: Mision =
      colorBoton.value && colorBoton.value !== VIOLETA_ORIGINAL
        ? { id: 1, titulo: 'Tus colores', estado: 'ok', mensaje: 'El juego tiene tus colores.' }
        : { id: 1, titulo: 'Tus colores', estado: 'pendiente', mensaje: 'El juego sigue violeta.' }

    let m2: Mision
    if (repetidos.length > 0) {
      m2 = {
        id: 2,
        titulo: 'Tus cartas',
        estado: 'en-curso',
        mensaje: `El ${repetidos[0]} está en dos pares: vas a poder juntar cartas de pares distintos. Cada par necesita su propio emoji.`,
      }
    } else if (cambiadas >= valores.length / 2) {
      m2 = { id: 2, titulo: 'Tus cartas', estado: 'ok', mensaje: `Jugás con tus ${valores.length} pares.` }
    } else {
      m2 = { id: 2, titulo: 'Tus cartas', estado: 'pendiente', mensaje: 'Las cartas siguen siendo los animales del curso.' }
    }

    const m3: Mision = fuenteCargada.value
      ? { id: 3, titulo: 'La fuente que faltaba', estado: 'ok', mensaje: `El navegador descargó la fuente ${fuenteCargada.value}.` }
      : hayLinkDeFuente.value
        ? { id: 3, titulo: 'La fuente que faltaba', estado: 'en-curso', mensaje: 'Hay un link a Google Fonts, pero no pide la fuente que usa la página. ¿Completaste bien el nombre?' }
        : { id: 3, titulo: 'La fuente que faltaba', estado: 'pendiente', mensaje: 'La fuente Inter se pide pero nunca se descarga.' }

    const m4: Mision = p.relojOk
      ? { id: 4, titulo: 'El reloj que no vuelve a 0', estado: 'ok', mensaje: 'Al reiniciar, el reloj vuelve a 00:00.' }
      : p.relojFallido
        ? { id: 4, titulo: 'El reloj que no vuelve a 0', estado: 'en-curso', mensaje: 'Reiniciaste y el reloj se quedó con el tiempo viejo.' }
        : { id: 4, titulo: 'El reloj que no vuelve a 0', estado: 'pendiente', mensaje: 'Jugá unos segundos y apretá "Reiniciar partida".' }

    return [m1, m2, m3, m4]
  })

  return { misiones, reiniciar }
}
