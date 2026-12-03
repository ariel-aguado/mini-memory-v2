<script setup lang="ts">
// 📊 ScoreBoard — el marcador: movimientos, pares y estado de la partida.
// No calcula nada: muestra lo que le pasa la página (props).

// 🧩 MISIÓN 1 · El marcador (tipo A: huecos) — parte 1 de 2
// Descomentá el bloque (Ctrl+/) y completá los 2 huecos ___ .
// ❓ moves es una cantidad. ¿Qué tipo de dato es? ¿Y isWin, que responde sí o no?
//
// interface Props {
//   moves: ___
//   matchesFound: number
//   totalPairs: number
//   isWin: ___
// }
// defineProps<Props>()
//
// La parte 2 está abajo, en el <template>.
</script>

<template>
  <div
    role="status"
    aria-label="Marcador"
    class="flex flex-wrap items-center justify-center gap-4 sm:gap-6 px-4 py-3 bg-white/60 backdrop-blur rounded-2xl shadow-sm border border-brand-100"
  >
    <div class="flex flex-col items-center min-w-[80px]">
      <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Movimientos</span>
      <span class="text-2xl sm:text-3xl font-bold text-brand-700 tabular-nums">{{ moves }}</span>
    </div>

    <div class="h-10 w-px bg-brand-200" aria-hidden="true" />

    <div class="flex flex-col items-center min-w-[80px]">
      <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Pares</span>
      <span class="text-2xl sm:text-3xl font-bold text-brand-700 tabular-nums">
        {{ matchesFound }} / {{ totalPairs }}
      </span>
    </div>

    <div class="h-10 w-px bg-brand-200" aria-hidden="true" />

    <!--
      🧩 MISIÓN 1 · parte 2 de 2: completá el hueco ___ del v-if.
      ❓ ¿Qué prop dice si ganaste? Si es verdadera se ve "¡Victoria!"; si no, el v-else.
      ⚠️ El v-if y el v-else tienen que ir pegados: nada en el medio.
      ✅ Lo lograste si: el marcador muestra los movimientos, los pares y "Jugando".
    -->
    <div class="flex flex-col items-center min-w-[80px]">
      <span class="text-xs uppercase tracking-wider text-brand-500 font-semibold">Estado</span>
      <span v-if="___" class="text-lg sm:text-xl font-bold text-green-600">🏆 ¡Victoria!</span>
      <span v-else class="text-lg sm:text-xl font-bold text-brand-700">🎯 Jugando</span>
    </div>
  </div>
</template>
