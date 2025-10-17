<template>
  <section class="section-how-it-works">
    <div class="container">
      <h2 class="section-title">CÓMO FUNCIONA UN GO</h2>

      <ul class="steps-list">
        <template v-for="(step, index) in steps" :key="step.id">
          <li class="step-item">
            <div class="step-number">{{ step.id }}</div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-description">{{ step.description }}</p>
          </li>

          <div v-if="index < steps.length - 1" class="step-divider" aria-hidden="true">
            <div class="divider-line"></div>
          </div>
        </template>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  { id: 1, title: 'PIDE', description: 'Comenta "pido" en el ítem.' },
  { id: 2, title: 'ESPERA', description: 'Espera tu pase (3 min por persona).' },
  { id: 3, title: 'PAGA', description: 'Paga y guarda tu comprobante.' },
];
</script>
