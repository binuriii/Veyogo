<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import { products, solutions, productPath, sectionContent } from './Solutions.js';
</script>

<template>
  <section class="section soft">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
      </div>
      <div class="solution-groups">
        <article v-for="p in products" :key="p.id" class="solution-group" data-reveal>
          <span class="symbol"><Icon :name="p.icon"/></span>
          <h3>{{p.name}}</h3>
          <RouterLink v-for="s in solutions[p.id]" :key="s.slug" :to="productPath(p,s.slug)">{{s.name}} <Icon name="up" :size="15"/></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
