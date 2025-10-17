<template>
  <header
    class="flex justify-between items-center px-6 py-4 bg-white/70 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-gray-100"
  >
    <router-link to="/" class="font-bold text-purple-700 text-lg tracking-wide">
      House of Lotes
    </router-link>

    <nav class="hidden sm:flex gap-6 text-sm font-medium">
      <router-link to="/" class="text-purple-600 hover:text-purple-800 transition">Inicio</router-link>
      <router-link to="/precios" class="text-gray-600 hover:text-purple-800 transition">Precios</router-link>
      <router-link to="/txt" class="text-gray-600 hover:text-purple-800 transition">TXT Segmento</router-link>
      </nav>

    <a
      href="https://wa.me/51987654321"
      target="_blank"
      @click="trackWhatsapp"
      class="sm:hidden text-purple-600"
      aria-label="Contactar por WhatsApp"
    >
      <span class="text-2xl">💬</span> 
    </a>
  </header>
</template>

<script setup lang="ts">
import { useTracking } from '@/analytics/useTracking';

const { pushToDataLayer } = useTracking();

function trackWhatsapp() {
  pushToDataLayer({ event: 'click_whatsapp', source: 'header' });
}
</script>