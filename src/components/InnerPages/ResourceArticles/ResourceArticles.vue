<script setup>
import { products, features, productPath } from '../../../data/content.js';
import { getProduct, guideArticles } from '../../../data/routes.js';
import Icon from '../../Icon/Icon.vue';
import { useResourceArticles } from './ResourceArticles.js';
const { p, k } = useResourceArticles();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading">
        <h2>{{k==='guides'?'Get started with Veyogo':k==='blog'?'Automotive business insights':'Find product help'}}</h2>
        <p>{{k==='blog'?'Draft learning content based on the brief; replace with approved blog posts.':'Practical starting points based on product documentation.'}}</p>
      </div>
      <div class="three-grid">
        <RouterLink v-for="a in guideArticles" :key="a.slug" :to="'/guides/'+a.slug" class="clean-card linked-card" data-reveal>
          <span class="eyebrow">{{getProduct(a.product).short}}</span>
          <h3>{{a.title}}</h3>
          <p>{{a.body[0][1]}}</p>
          <Icon name="up"/>
        </RouterLink>
      </div>
      <div v-if="k==='help'" class="three-grid spaced">
        <RouterLink v-for="pr in products" :key="pr.id" :to="productPath(pr,pr.featureSlug)" class="clean-card linked-card">
          <h3>{{pr.name}} features</h3>
          <Icon name="up"/>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
