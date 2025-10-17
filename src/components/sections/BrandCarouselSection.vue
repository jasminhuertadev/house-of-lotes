<template>
  <section class="logo-strip">
    <div class="logo-container animate-scroll-logos">
      <img 
        v-for="(logoUrl, index) in scrollingLogos" 
        :key="index" 
        :src="logoUrl"  
        :alt="`Logo de la marca ${logoUrl}`" 
        class="h-6 mx-8 filter brightness-0 invert opacity-70"
        loading="lazy" 
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
const logoFileNames = [
    'mercari.svg', 
    'buyee.svg', 
    'zozo.png',
    'mercari.svg', 
    'buyee.svg', 
    'zozo.png'
];


const getLogoUrl = (name: string) => {
    return new URL(`../../assets/images/${name}`, import.meta.url).href;
};

const logos = logoFileNames.map(getLogoUrl);

const scrollingLogos = computed(() => [...logos, ...logos]);
</script>