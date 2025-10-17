<template>
  <section class="lotes-section pt-16 px-4 sm:px-8">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-3xl font-bold text-center text-white mb-10 tracking-wide">
        LOTES MÁS COMPRADOS
      </h2>

      <ul class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <li v-for="product in productsWithUrls" :key="product.id">
          <ProductCard 
            :product="product" 
            @open-calculator="openCalculator"
          />
        </li>
      </ul>
    </div>

    <CalculatorModal 
      :show="showCalculator"
      :selectedProduct="selectedProduct"
      @close="showCalculator = false"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import CalculatorModal from './CalculatorModal.vue'

const showCalculator = ref(false)
const selectedProduct = ref<string | null>(null)

const productData = [
  { id: 1, name: 'Album', fileName: 'album1.png', tag: 'Nuevo' },
  { id: 2, name: 'Photocard', fileName: 'album2.jpg', tag: 'Stock' },
  { id: 3, name: 'Personalizado', fileName: 'random.png', tag: 'Random' },
  { id: 4, name: 'Keychain', fileName: 'keychain.png', tag: 'Nuevo' },
  { id: 5, name: 'Poster', fileName: 'happy_cd.png', tag: 'Stock' },
  { id: 6, name: 'Vinilo', fileName: 'happy_lp.png', tag: 'Stock' },
]

const getImageUrl = (name: string) => {
  return new URL(`../../assets/images/${name}`, import.meta.url).href
}

const productsWithUrls = computed(() =>
  productData.map(p => ({
    ...p,
    imgUrl: getImageUrl(p.fileName)
  }))
)

function openCalculator(productName: string) {
  selectedProduct.value = productName
  showCalculator.value = true
}
</script>
