import { paletas } from './paletas.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // 🧩 MISIÓN 1 · Tus colores (tipo A: huecos)
        // brand es la paleta de TODO el juego: botones, bordes, títulos y cartas.
        // 1. Borrá la línea "provisoria".
        // 2. Descomentá la línea de abajo y completá el hueco ___ con una paleta de paletas.js:
        //    violeta, rojo, naranja, ambar, verde, turquesa, celeste, azul, rosa.
        // ❓ ¿Cuál va con el tema de tus cartas?
        brand: paletas.violeta, // ⛔ provisoria: borrá esta línea
        // brand: paletas.___,
        // ✅ Lo lograste si: todo el juego cambia de color (si no cambia, recargá la página).
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'flip-in': 'flip-in 0.5s ease-in-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'pop': 'pop 0.3s ease-out',
      },
      keyframes: {
        'flip-in': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(0.8)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
