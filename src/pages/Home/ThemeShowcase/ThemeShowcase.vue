<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import Preview from '../../../components/Preview/Preview.vue';
import { products, productPath, sectionContent } from './ThemeShowcase.js';
</script>

<template>
  <section class="section dark-section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow light">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
        <p>{{ sectionContent.description }}</p>
      </div>
      <div class="theme-grid">
        <article v-for="p in products.filter(p=>p.themeSlug)" :key="p.id" data-reveal>
          <Preview :type="p.id" mode="store"/>
          <h3>{{p.name}} themes</h3>
          <RouterLink :to="productPath(p,p.themeSlug)" class="text-link">Explore themes <Icon name="up" :size="18"/></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
