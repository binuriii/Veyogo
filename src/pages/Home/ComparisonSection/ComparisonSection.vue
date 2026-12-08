<script setup>
import Comparison from '../../../components/Comparison/Comparison.vue';
import { sectionContent } from './ComparisonSection.js';
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
      </div>
      <Comparison/>
    </div>
  </section>
</template>
