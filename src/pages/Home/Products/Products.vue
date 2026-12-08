<script setup>
import ProductCards from '../../../components/ProductCards/ProductCards.vue';
import { products, solutions, sectionContent } from './Products.js';
</script>

<template>
  <section class="section" id="products">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
        <p>{{ sectionContent.description }}</p>
      </div>
      <ProductCards/>
    </div>
  </section>
</template>
