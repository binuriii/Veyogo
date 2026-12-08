<script setup>
import { features, productPath } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import { useFeatureDirectory } from './FeatureDirectory.js';
const { p, query, grouped } = useFeatureDirectory();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="search-field">
        <Icon name="search"/>
        <input v-model="query" placeholder="Search features" aria-label="Search features"/>
      </div>
      <div v-if="!grouped.length" class="empty">No features match your search.</div>
      <div v-for="g in grouped" :key="g.group" class="directory-group">
        <h2>{{g.group}}</h2>
        <div class="three-grid">
          <RouterLink v-for="f in g.items" :key="f.slug" :to="productPath(p,f.slug)" class="clean-card linked-card">
            <span class="symbol"><Icon :name="p.icon"/></span>
            <h3>{{f.name}}</h3>
            <p>{{f.title}}</p>
            <small v-if="f.planned">Planned · confirm availability</small>
            <Icon name="up"/>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
