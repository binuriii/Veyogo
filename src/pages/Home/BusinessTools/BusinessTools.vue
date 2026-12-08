<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import Preview from '../../../components/Preview/Preview.vue';
import { products, productPath, tools, sectionContent } from './BusinessTools.js';
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
        <p>{{ sectionContent.description }}</p>
      </div>
      <div class="bento">
        <article class="bento-large" data-reveal>
          <span class="symbol"><Icon name="car"/></span>
          <h3>{{tools[0][1]}}</h3>
          <p>{{tools[0][2]}}</p>
          <Preview type="car"/>
          <RouterLink :to="productPath(products[0],tools[0][3])" class="text-link">Explore feature <Icon name="up" :size="17"/></RouterLink>
        </article>
        <article v-for="(t,i) in tools.slice(1)" :key="t[1]" class="bento-small" data-reveal :style="{'--delay':i*50+'ms'}">
          <span class="symbol"><Icon :name="t[0]"/></span>
          <h3>{{t[1]}}</h3>
          <p>{{t[2]}}</p>
          <RouterLink :to="productPath(products[0],t[3])" class="round-link" :aria-label="t[1]"><Icon name="up"/></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
