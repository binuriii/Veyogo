<script setup>
import { productPath } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import { useThemeContent } from './ThemeContent.js';
const { page, p, k, query } = useThemeContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading">
        <h2>{{k==='themes'?'Choose your starting point':'Explore the illustrative theme'}}</h2>
        <p>Original concept previews — actual Veyogo theme names, screenshots and videos need approval.</p>
      </div>
      <div :class="k==='themes'?'theme-grid':'single-preview'">
        <article v-for="n in (k==='themes'?2:1)" :key="n" class="clean-card">
          <Preview :type="p.id" mode="store" :class="{'alternate-theme':n===2||page.alternate}"/>
          <h3>{{n===2||page.alternate?'Light concept':'Studio concept'}}</h3>
          <RouterLink v-if="k==='themes'" :to="productPath(p,p.themeSlug+(n===2?'/light-preview':'/preview'))" class="btn outline">Live preview <Icon name="up"/></RouterLink>
          <RouterLink v-else :to="{path:'/free-trial',query:{product:p.id}}" class="btn primary">Use this theme — request trial</RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
