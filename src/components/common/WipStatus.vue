<template>
  <div class="text-center p-8 max-w-sm w-full"> 
      
    <div class="mb-6">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        class="h-16 w-16 mx-auto text-purple-600 animate-pulse" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        stroke-width="2"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>

    <h1 class="text-3xl font-bold text-gray-800 mb-2">
      {{ mainTitle }}
    </h1>
    
    <p class="text-sm text-gray-500 mb-8">
      {{ description }}
    </p>

    <router-link to="/" class="btn-primary">
      Volver al Inicio
    </router-link>
    
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';

defineProps({
  mainTitle: {
    type: String,
    required: true,
    default: 'Trabajo en Proceso',
  },
  description: {
    type: String,
    required: true,
    default: 'Estamos actualizando nuestro contenido. Vuelve pronto.',
  },
});
</script>