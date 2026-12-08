<script setup>
import { features, productPath } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import { useFeatureDetail } from './FeatureDetail.js';
const { p, item, related } = useFeatureDetail();
</script>

<template>
  <section class="section">
    <div class="container split" data-reveal>
      <div>
        <span class="eyebrow">{{item.group}}</span>
        <h2>{{item.name}}</h2>
        <p>{{item.description}}</p>
        <ul class="check-list">
          <li v-for="v in item.points" :key="v"><Icon name="check" :size="19"/><span>{{v}}</span></li>
        </ul>
      </div>
      <Preview :type="p.id" :feature="item.name"/>
    </div>
  </section>
  <section class="section soft">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">KEEP EXPLORING</span>
        <h2>Everything works together.</h2>
      </div>
      <div class="four-grid">
        <RouterLink v-for="f in related" :key="f.slug" :to="productPath(p,f.slug)" class="clean-card linked-card" data-reveal>
          <h3>{{f.name}}</h3>
          <p>{{f.title}}</p>
          <Icon name="up"/>
        </RouterLink>
      </div>
      <RouterLink :to="productPath(p,p.featureSlug)" class="text-link">View all features <Icon name="arrow"/></RouterLink>
    </div>
  </section>
</template>
