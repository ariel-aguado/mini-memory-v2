// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  typescript: {
    strict: true,
  },
  app: {
    head: {
      title: 'Mini Memory — Construye tu primera web',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Memory Game construido con Nuxt 4 + Vue 3 + TailwindCSS' },
      ],
      // 🧩 MISIÓN 3 · La fuente que faltaba (tipo A: huecos)
      // tailwind.config.js pide la fuente Inter, pero nadie la descarga: el navegador usa otra.
      // Descomentá el bloque (Ctrl+/) y completá el hueco ___ con el nombre de la fuente.
      // ❓ ¿Qué fuente dice fontFamily en tailwind.config.js?
      //
      // link: [
      //   { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      //   { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=___:wght@400;600;700&display=swap' },
      // ],
      //
      // ✅ Lo lograste si: la Misión 3 se pone en verde (el servidor se reinicia solo: esperá unos segundos).
    },
  },
})
