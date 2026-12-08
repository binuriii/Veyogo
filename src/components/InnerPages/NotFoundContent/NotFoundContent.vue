<script setup>
import ProductCards from '../../ProductCards/ProductCards.vue';
</script>

<template>
  <section class="section">
    <div class="container">
      <h2>Find your way back.</h2>
      <ProductCards/>
      <RouterLink to="/" class="btn primary">Back to home</RouterLink>
    </div>
  </section>
</template>
