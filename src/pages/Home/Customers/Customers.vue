<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import Preview from '../../../components/Preview/Preview.vue';
import { products, productPath, sectionContent } from './Customers.js';
</script>

<template>
  <section class="section soft">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
        <p>{{ sectionContent.description }}</p>
      </div>
      <div class="three-grid">
        <article v-for="p in products" :key="p.id" class="clean-card" data-reveal>
          <Preview :type="p.id" mode="store"/>
          <h3>{{p.name}}</h3>
          <RouterLink :to="productPath(p,'customers')" class="text-link">Customer examples <Icon name="up" :size="17"/></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
