import { describe, it, expect } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import CalculatorModal from '@/components/sections/CalculatorModal.vue'; // CORREGIR RUTA
// ... asumimos que HeroSection fue importado para que Vitest lo use en el test de Hero

describe('CalculatorModal.vue - Lógica de Cálculo', () => {

  it('debe calcular correctamente el precio total (Artículos + Envío) para 1KG USD', async () => {
    // 1 USD = 3.8 PEN. Envío < 1.5 KG = 45 USD
    // 100 USD * 3.8 + 45 USD * 3.8 = 380 + 171 = 551.00 PEN
    const wrapper = shallowMount(CalculatorModal);

    wrapper.vm.form.itemPrice = 100;
    wrapper.vm.form.inputCurrency = 'USD';
    wrapper.vm.form.weight = 1000;
    wrapper.vm.form.quantity = 1;
    wrapper.vm.form.length = 10;
    wrapper.vm.form.width = 10;
    wrapper.vm.form.height = 10;

    wrapper.vm.calculatePrice();

    const expectedPrice = 551.00;

    expect(wrapper.vm.finalPrice).toBeCloseTo(expectedPrice, 2);
  });

  it('debe aplicar el costo de envío más bajo para paquetes pesados (4 KG)', async () => {
    // 1 USD = 3.8 PEN. Envío >= 3.0 KG = 35 USD
    // (50 USD * 2) * 3.8 + 35 USD * 3.8 = 380 + 133 = 513.00 PEN
    const wrapper = shallowMount(CalculatorModal);

    wrapper.vm.form.itemPrice = 50;
    wrapper.vm.form.inputCurrency = 'USD';
    wrapper.vm.form.weight = 2000; // 2000g por artículo
    wrapper.vm.form.quantity = 2; // Total 4 KG
    wrapper.vm.form.length = 10;
    wrapper.vm.form.width = 10;
    wrapper.vm.form.height = 10;

    wrapper.vm.calculatePrice();

    const expectedPrice = 513.00;

    expect(wrapper.vm.finalPrice).toBeCloseTo(expectedPrice, 2);
  });
  
  it('debe mostrar error y precio 0 si algún campo es cero o negativo', async () => {
    const wrapper = shallowMount(CalculatorModal);

    wrapper.vm.form.itemPrice = 100;
    wrapper.vm.form.quantity = 0; // Campo inválido
    wrapper.vm.form.weight = 500;
    wrapper.vm.form.length = 10;
    wrapper.vm.form.width = 10;
    wrapper.vm.form.height = 10;

    wrapper.vm.calculatePrice();

    // El precio debe resetearse a 0 en caso de error
    expect(wrapper.vm.finalPrice).toBe(0); 
    // La variable de error debe estar activa
    expect(wrapper.vm.validationError).toBeTruthy(); 
  });
});