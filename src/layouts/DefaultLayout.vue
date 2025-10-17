<template>
  <div class="min-h-screen flex flex-col bg-white text-gray-800">
    <header
      class="flex justify-between items-center px-6 py-4 bg-lavanda/40 backdrop-blur-md sticky top-0 z-50 shadow-sm"
    >
      <router-link to="/" class="font-bold text-purple text-lg tracking-wide">
        House of Lotes
      </router-link>

      <nav class="hidden sm:flex gap-6 text-sm font-medium">
        <router-link to="/" class="hover:text-purple">BTS</router-link>
        <router-link to="/txt" class="hover:text-purple">TXT</router-link>
        <router-link to="/exo" class="hover:text-purple">EXO</router-link>
      </nav>

      <a
        href="https://wa.me/51987654321"
        target="_blank"
        @click="trackWhatsapp"
        class="sm:hidden text-purple"
        aria-label="Contactar por WhatsApp"
      >
        <i class="fa-brands fa-whatsapp text-2xl"></i>
      </a>
    </header>

    <main class="flex-1">
      <router-view /> </main>

    <footer class="mt-16 py-10 text-center text-gray-600 text-sm border-t">
      <p>💜 Recibir tu merch debe sentirse como escuchar Bangtan por primera vez.</p>
      <p class="mt-2">© 2025 House of Lotes — Hecho con amor ARMY</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useTracking } from '@/analytics/useTracking';

const { pushToDataLayer } = useTracking();

function trackWhatsapp() {
  // Evento de tracking para GTM
  pushToDataLayer({ event: 'click_whatsapp', source: 'header' });
}
</script>