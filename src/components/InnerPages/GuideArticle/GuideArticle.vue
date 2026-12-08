<script setup>
import Icon from '../../Icon/Icon.vue';
import { useGuideArticle } from './GuideArticle.js';
const { p, item } = useGuideArticle();
</script>

<template>
  <section class="section">
    <div class="container reading">
      <article v-for="(b,i) in item.body" :key="b[0]" class="article-block" data-reveal>
        <span class="step-no">0{{i+1}}</span>
        <h2>{{b[0]}}</h2>
        <p>{{b[1]}}</p>
      </article>
      <RouterLink to="/guides" class="text-link">Back to guides <Icon name="arrow"/></RouterLink>
    </div>
  </section>
</template>
