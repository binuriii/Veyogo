<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import { benefit, sectionContent } from './WhyVeyogo.js';
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
      </div>
      <div class="four-grid">
        <article v-for="b in benefit" :key="b[1]" class="clean-card" data-reveal>
          <span class="symbol"><Icon :name="b[0]"/></span>
          <h3>{{b[1]}}</h3>
          <p>{{b[2]}}</p>
        </article>
      </div>
    </div>
  </section>
</template>
