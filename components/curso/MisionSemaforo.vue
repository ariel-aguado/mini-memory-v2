<script setup lang="ts">
// 🛠️ Herramienta del curso, no es parte del juego.
// Muestra en verde, amarillo o gris cómo van las misiones de la clase.
// No hace falta entender este archivo todavía.
// Solo aparece mientras programás (pnpm dev): en el juego publicado no se ve.
import type { Mision } from '~/curso/tipos'

defineProps<{ misiones: Mision[] }>()

defineEmits<{
  (e: 'elegir', id: number, opcion: string): void
  (e: 'reiniciar'): void
  (e: 'confirmar', id: number): void
}>()

const enDesarrollo = import.meta.dev

const icono = { pendiente: '⚪', 'en-curso': '🟡', ok: '🟢' } as const
</script>

<template>
  <aside
    v-if="enDesarrollo"
    class="w-full max-w-md rounded-2xl border border-brand-200 bg-white/80 p-5 shadow-sm"
    aria-live="polite"
  >
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-lg font-bold text-brand-700">🚦 Misiones</h2>
      <button
        type="button"
        class="text-xs text-brand-400 underline hover:text-brand-600"
        @click="$emit('reiniciar')"
      >
        reiniciar semáforo
      </button>
    </div>

    <ol class="space-y-3">
      <li v-for="mision in misiones" :key="mision.id" class="flex gap-3">
        <span class="text-xl leading-6" :aria-label="mision.estado">{{ icono[mision.estado] }}</span>
        <div class="flex-1">
          <p class="font-semibold text-brand-800">Misión {{ mision.id }} · {{ mision.titulo }}</p>
          <p class="text-sm text-brand-600">{{ mision.mensaje }}</p>

          <div v-if="mision.opciones && !mision.elegida" class="mt-2 flex flex-wrap gap-2">
            <button
              v-for="opcion in mision.opciones"
              :key="opcion"
              type="button"
              class="rounded-lg border border-brand-300 bg-brand-50 px-3 py-1 text-sm text-brand-700 hover:bg-brand-100"
              @click="$emit('elegir', mision.id, opcion)"
            >
              {{ opcion }}
            </button>
          </div>
          <p v-else-if="mision.elegida" class="mt-1 text-xs text-brand-500">
            Tu predicción: <strong>{{ mision.elegida }}</strong>
          </p>
          <button
            v-if="mision.confirmar"
            type="button"
            class="mt-2 rounded-lg border border-brand-300 bg-brand-50 px-3 py-1 text-sm text-brand-700 hover:bg-brand-100"
            @click="$emit('confirmar', mision.id)"
          >
            {{ mision.confirmar }}
          </button>
        </div>
      </li>
    </ol>
  </aside>
</template>
