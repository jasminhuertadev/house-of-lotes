<template>
  <main class="min-h-screen flex items-center justify-center bg-gray-50 p-8">
    <WipStatus 
      mainTitle="¡Lotes de EXO, Próximamente!"
      description="Estamos preparando el merchandising más exclusivo de EXO. Vuelve pronto para no perderte nada."
    />
  </main>
</template>

<script setup lang="ts">
import { useHead } from '@vueuse/head';
import WipStatus from '@/components/common/WipStatus.vue'; 

useHead({
  title: 'EXO - Lotes Próximamente | House of Lotes',
  meta: [
    {
      name: 'description',
      content: 'Página de Lotes de EXO en construcción. Vuelve pronto para cotizar el mejor merchandising.',
    },
    { name: 'robots', content: 'noindex, follow' } 
  ],
});
</script>