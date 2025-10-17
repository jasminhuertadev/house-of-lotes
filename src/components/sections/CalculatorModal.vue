<template>
  <transition name="fade">
    <div 
      v-if="show"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <div 
        class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative animate-slide-up"
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="calculatorTitle"
      >
        <button 
          type="button" 
          @click="emit('close')" 
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition p-1 rounded-full"
          aria-label="Cerrar calculadora"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div class="p-6 sm:p-8">
          <h2 id="calculatorTitle" class="text-2xl font-bold text-purple-900 mb-6 border-b pb-3">
            Calculadora de Envío y Costo Total (Soles)
          </h2>

          <div class="flex border-b mb-6 overflow-x-auto">
            <button 
              v-for="tab in productTabs" :key="tab"
              @click="selectProduct(tab)"
              :class="[ 
                'px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                activeTab === tab 
                  ? 'border-b-2 border-purple-600 text-purple-600' 
                  : 'text-gray-500 hover:text-purple-600'
              ]"
            >
              {{ tab }}
            </button>
          </div>

          <form @submit.prevent="calculatePrice" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div class="mb-4 p-4 bg-purple-50 rounded-lg flex justify-center items-center h-40">
                <div class="w-24 h-24 bg-purple-200 rounded-md flex items-center justify-center text-3xl">
                  📦
                </div>
              </div>

              <label for="itemPrice" class="block text-sm font-medium text-gray-700 mt-4">1. Precio del Artículo (en su moneda)</label>
              <div class="flex gap-2 mt-1">
                <input 
                  id="itemPrice" 
                  type="number" 
                  v-model.number="form.itemPrice" 
                  placeholder="Precio unitario" 
                  :class="[inputClass, { 'border-red-500': validationError && form.itemPrice <= 0 }]"
                  min="0.01" step="0.01" required 
                />
                <select v-model="form.inputCurrency" :class="inputClass">
                  <option value="USD">USD ($)</option>
                  <option value="JPY">JPY (¥)</option>
                  <option value="KWR">KRW (₩)</option>
                </select>
              </div>

              <label class="block text-sm font-medium text-gray-700 mt-4">2. Dimensiones del paquete (cm)</label>
              <div class="flex gap-2 mt-1">
                <input type="number" v-model.number="form.length" placeholder="Largo" :class="[inputClass, { 'border-red-500': validationError && form.length <= 0 }]" min="1" required />
                <input type="number" v-model.number="form.width" placeholder="Ancho" :class="[inputClass, { 'border-red-500': validationError && form.width <= 0 }]" min="1" required />
                <input type="number" v-model.number="form.height" placeholder="Alto" :class="[inputClass, { 'border-red-500': validationError && form.height <= 0 }]" min="1" required />
              </div>
            </div>

            <div>
              <div class="flex gap-4 mb-4">
                <div class="flex-1">
                  <label for="weight" class="block text-sm font-medium text-gray-700">3. Peso (g)</label>
                  <input id="weight" type="number" v-model.number="form.weight" :class="[inputClass, { 'border-red-500': validationError && form.weight <= 0 }]" min="1" required />
                </div>
                <div class="flex-1">
                  <label for="quantity" class="block text-sm font-medium text-gray-700">4. Cantidad</label>
                  <input id="quantity" type="number" v-model.number="form.quantity" :class="[inputClass, { 'border-red-500': validationError && form.quantity <= 0 }]" min="1" required />
                </div>
              </div>

              <div class="bg-purple-100 p-4 rounded-lg mb-6 border border-purple-200">
                <h4 class="text-sm font-semibold text-purple-800 mb-2">Costo Total Estimado:</h4>
                <p v-if="finalPrice > 0" class="text-3xl font-extrabold text-purple-700 mt-1">
                  S/ {{ finalPrice.toFixed(2) }}
                </p>
                <p v-else class="text-sm text-purple-600">
                  Completa los campos para calcular el costo.
                </p>
              </div>

              <p v-if="validationError" class="text-red-600 text-sm font-medium bg-red-100 p-2 rounded-md mb-3">
                ❌ {{ validationError }}
              </p>

              <div class="flex justify-end gap-3">
                <button 
                  type="button" 
                  @click="emit('close')"
                  class="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
                >
                  Cerrar
                </button>
                <button
                  type="submit"
                  :disabled="!isFormValid"
                  class="btn-primary"
                >
                  Calcular
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useTracking } from '@/analytics/useTracking';

const emit = defineEmits(['close']);
const props = defineProps<{ show: boolean, selectedProduct?: string }>();

const { pushToDataLayer } = useTracking();

const EXCHANGE_RATES = {
  USD: 3.8,
  JPY: 0.026,
  KWR: 0.0028,
};

const productTabs = ref(['Album', 'Photocard', 'Personalizado']);
const activeTab = ref('Personalizado');

const form = ref({
  length: 10,
  width: 10,
  height: 10,
  weight: 500,
  quantity: 1,
  itemPrice: 50,
  inputCurrency: 'USD',
});

const finalPrice = ref(0);
const validationError = ref('');
const inputClass = "w-full p-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500 text-sm";

const isFormValid = computed(() =>
  form.value.length > 0 && 
  form.value.width > 0 && 
  form.value.height > 0 && 
  form.value.weight > 0 && 
  form.value.quantity > 0 &&
  form.value.itemPrice > 0
);

const calculatePrice = () => {
  validationError.value = '';
  if (!isFormValid.value) {
    validationError.value = 'Todos los campos deben ser mayores a cero.';
    finalPrice.value = 0;
    return;
  }

  const rate = EXCHANGE_RATES[form.value.inputCurrency as keyof typeof EXCHANGE_RATES];
  const itemPricePEN = (form.value.itemPrice * form.value.quantity) * rate;

  const totalWeightKg = (form.value.weight * form.value.quantity) / 1000;
  let baseShippingCostUSD = totalWeightKg < 1.5 ? 45 : totalWeightKg < 3 ? 40 : 35;
  const shippingCostPEN = baseShippingCostUSD * EXCHANGE_RATES.USD;

  finalPrice.value = itemPricePEN + shippingCostPEN;
  pushToDataLayer({
    event: 'calculator_used', 
    event_category: 'Engagement',
    event_label: 'Price_Calculated',
    calculated_price: finalPrice.value,
    total_weight_g: form.value.weight * form.value.quantity,
    input_currency: form.value.inputCurrency,
  });
};

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close');
};

const selectProduct = (tab: string) => {
  activeTab.value = tab;
  if (tab === 'Album') form.value = { ...form.value, itemPrice: 80, weight: 800 };
  if (tab === 'Photocard') form.value = { ...form.value, itemPrice: 15, weight: 50 };
  if (tab === 'Personalizado') form.value = { ...form.value, itemPrice: 50, weight: 500 };
};

watch(() => props.selectedProduct, (newVal) => {
  if (newVal && productTabs.value.includes(newVal)) {
    selectProduct(newVal);
  }
});

onMounted(() => document.addEventListener('keydown', handleEscapeKey));
onUnmounted(() => document.removeEventListener('keydown', handleEscapeKey));
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
@keyframes slide-up {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.animate-slide-up {
  animation: slide-up 0.3s ease forwards;
}
</style>
