<script setup>
import { resources } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import { useResourceDirectory } from './ResourceDirectory.js';
const { p } = useResourceDirectory();
</script>

<template>
  <section class="section">
    <div class="container three-grid">
      <RouterLink v-for="r in resources" :key="r[1]" :to="r[1]" class="clean-card linked-card" data-reveal>
        <span class="symbol"><Icon name="file"/></span>
        <h3>{{r[0]}}</h3>
        <p>{{r[2]}}</p>
        <Icon name="up"/>
      </RouterLink>
    </div>
  </section>
</template>
