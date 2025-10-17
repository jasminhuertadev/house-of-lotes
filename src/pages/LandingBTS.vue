<template>
  <div>
    <HeroSection @join-click="handleJoinClick" />
    <BrandCarouselSection />
    <CalculatorModal
      :show="isModalVisible" 
      @close="closeModal"    
    />
    <ProductListSection />
    <HowItWorks />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { ref } from 'vue';
import { useHead } from '@vueuse/head';
import { useTracking } from '@/analytics/useTracking';
import HeroSection from '@/components/sections/HeroSection.vue';
import ProductListSection from '@/components/sections/ProductListSection.vue';
import HowItWorks from '@/components/sections/HowItWorks.vue';
import BrandCarouselSection from '@/components/sections/BrandCarouselSection.vue';
import CalculatorModal from '@/components/sections/CalculatorModal.vue';

useHead({
    title: 'House of Lotes | K-Pop Merch al mejor precio en Soles (PEN)',
    meta: [
        {
            name: 'description',
            content: 'Compra los mejores lotes de K-Pop (TXT, EXO, BTS y más) desde Japón y Corea. Cotiza el costo total, incluyendo envío a Perú, directamente en Soles.',
        },
        { property: 'og:title', content: 'House of Lotes | K-Pop Merch en Soles' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.house-of-lotes.com/' },
    ],
    link: [
        {
            rel: 'canonical',
            href: 'https://www.house-of-lotes.com/',
        }
    ]
});

const { trackConversionEvent } = useTracking();

const handleJoinClick = () => {
    trackConversionEvent(5.0); 
};

const isModalVisible = ref(false);

const openModal = () => {
  isModalVisible.value = true;
};

const closeModal = () => {
  isModalVisible.value = false;
};

onMounted(() => {
});
</script>