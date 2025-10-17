<template>
  <section class="hero-section">
    <div class="hero-container">
      <div class="hero-text">
        <h1 class="hero-title">HOUSE OF LOTES</h1>
        <p class="hero-description">
          Venta de merch oficial de BTS mediante Group Orders de productos importados desde Corea y Japón.
        </p>

        <div class="flex justify-center md:justify-start gap-4">
          <button @click="emit('joinClick')" class="btn-primary">
            Únete
          </button>
          <button @click="handleJoin" class="btn-secondary">
            Lotes activos
          </button>
        </div>
      </div>

      <div class="hero-image">
        <img 
          src="@/assets/images/cards-placeholder.png" 
          alt="Imágenes de cartas de House of Lotes"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const emit = defineEmits(['joinClick']);
const WHATSAPP_URL = 'https://chat.whatsapp.com/HzaQyehhUgU1ZXI6vFNUQz?mode=ac_t';

const handleJoin = () => {
  emit('joinClick');
  window.open(WHATSAPP_URL, '_blank');
};
</script>
