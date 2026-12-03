// 🛠️ Herramienta del curso, no es parte del juego.
// Guarda el progreso del semáforo en la pestaña (sessionStorage), así no se
// pierde cada vez que guardás un archivo y la página se recarga.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export const usarProgreso = <T extends object>(clave: string, inicial: () => T) => {
  const progreso = ref(inicial()) as { value: T }
  onMounted(() => {
    const guardado = sessionStorage.getItem(clave)
    if (guardado) progreso.value = { ...inicial(), ...JSON.parse(guardado) }
    watch(
      () => progreso.value,
      (valor) => sessionStorage.setItem(clave, JSON.stringify(valor)),
      { deep: true },
    )
  })
  const reiniciar = (): void => {
    progreso.value = inicial()
  }
  return { progreso, reiniciar }
}

// Lee las cartas que se ven en pantalla dentro de un contenedor.
export interface CartaEnPantalla {
  etiqueta: string // "Carta 1", "Carta 2"…
  texto: string // "?", el emoji, o el emoji con ✓
}

export const leerCartas = (contenedor: HTMLElement | null): CartaEnPantalla[] => {
  const botones = contenedor?.querySelectorAll('button[aria-label^="Carta"]') ?? []
  return Array.from(botones, (boton) => ({
    etiqueta: boton.getAttribute('aria-label') ?? '',
    texto: (boton.textContent ?? '').trim(),
  }))
}

// Mira las cartas del tablero de verdad (el <Board>) y se actualiza sola
// cada vez que algo cambia en la página.
export const usarTablero = () => {
  const cartas = ref<CartaEnPantalla[]>([])
  const leer = (): void => {
    cartas.value = leerCartas(document.querySelector('[aria-label="Tablero de juego"]'))
  }
  let observador: MutationObserver | null = null
  onMounted(() => {
    leer()
    observador = new MutationObserver(leer)
    observador.observe(document.body, { subtree: true, childList: true, characterData: true })
  })
  onBeforeUnmount(() => observador?.disconnect())

  const tapadas = computed(() => cartas.value.filter((carta) => carta.texto === '?').length)
  const encontradas = computed(() => cartas.value.filter((carta) => carta.texto.includes('✓')).length)
  // Boca arriba pero todavía sin pareja.
  const destapadas = computed(() => cartas.value.length - tapadas.value - encontradas.value)
  return { cartas, tapadas, encontradas, destapadas }
}
