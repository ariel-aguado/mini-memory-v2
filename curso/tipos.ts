// 🛠️ Herramienta del curso, no es parte del juego.

export type EstadoMision = 'pendiente' | 'en-curso' | 'ok'

export interface Mision {
  id: number
  titulo: string
  estado: EstadoMision
  mensaje: string
  // Solo para misiones de tipo "Predecí": las respuestas posibles.
  opciones?: string[]
  elegida?: string | null
  // Un botón para avisar algo que el semáforo no puede ver solo.
  confirmar?: string
}
