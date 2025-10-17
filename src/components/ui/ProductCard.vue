<template>
  <div 
    class="product-card cursor-pointer hover:scale-105 transition-transform relative flex flex-col"
    @click="$emit('open-calculator', product.name)"
  >
    <span v-if="product.tag" class="product-tag">{{ product.tag }}</span>

    <img 
      :src="product.imgUrl" 
      :alt="product.name" 
      class="w-full h-auto object-cover rounded-md mb-2 flex-grow-0" 
      loading="lazy" 
    />

    <div class="text-info flex-grow-1 p-1">
      <p 
        class="text-center font-semibold text-white truncate-text"
        :title="product.name"
      >
        {{ product.name }}
      </p>
      <p class="text-center text-sm text-gray-200 truncate-text">
        2025. WEVERSE. MD. M&L. SIZE.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  product: {
    id: number;
    name: string;
    imgUrl: string;
    tag?: string;
  };
}>()

defineEmits(['open-calculator'])
</script>
