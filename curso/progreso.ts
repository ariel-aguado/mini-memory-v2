// 🛠️ Herramienta del curso, no es parte del juego.
// Guarda el progreso del semáforo en la pestaña (sessionStorage), así no se
// pierde cada vez que guardás un archivo y la página se recarga.
import { onMounted, ref, watch } from 'vue'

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
