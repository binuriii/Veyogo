<script setup>
import Preview from '../Preview/Preview.vue';
import Icon from '../Icon/Icon.vue';
import { products } from './ProductCards.js';
</script>

<template>
  <div class="product-grid">
    <article v-for="(p,i) in products" :key="p.id" :class="['product-card','product-'+p.id]" data-reveal :style="{'--delay':i*90+'ms'}">
      <div class="product-visual">
        <Preview :type="p.id" mode="store"/>
      </div>
      <div class="product-copy">
        <span class="eyebrow">0{{i+1}} / {{p.short}}</span>
        <h3>{{p.name}}</h3>
        <p>{{p.home}}</p>
        <RouterLink :to="p.slug" class="text-link">Explore product <Icon name="up" :size="18"/></RouterLink>
      </div>
    </article>
  </div>
</template>
