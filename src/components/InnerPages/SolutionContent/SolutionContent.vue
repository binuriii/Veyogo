<script setup>
import { features, solutions, productPath } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import { useSolutionContent } from './SolutionContent.js';
const { p, k, item, related } = useSolutionContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <div v-if="k==='solution'" class="split" data-reveal>
        <div>
          <span class="eyebrow">YOUR BUSINESS</span>
          <h2>{{item.name}}</h2>
          <p>{{item.description}}</p>
          <p>{{p.description}}</p>
          <RouterLink :to="p.slug" class="btn primary">Explore {{p.name}} <Icon name="up"/></RouterLink>
        </div>
        <Preview :type="p.id" mode="store"/>
      </div>
      <div class="section-heading" data-reveal>
        <h2>{{k==='solution'?'Relevant features':'Find your solution'}}</h2>
      </div>
      <div class="three-grid">
        <RouterLink v-for="s in (k==='solution'?related:solutions[p.id])" :key="s.slug" :to="productPath(p,s.slug)" class="clean-card linked-card" data-reveal>
          <span class="symbol"><Icon :name="p.icon"/></span>
          <h3>{{s.name}}</h3>
          <p>{{s.description}}</p>
          <Icon name="up"/>
        </RouterLink>
      </div>
      <RouterLink v-if="k==='solution'&&p.themeSlug" :to="productPath(p,p.themeSlug)" class="text-link">Explore matching themes <Icon name="up"/></RouterLink>
    </div>
  </section>
</template>
