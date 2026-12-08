<script setup>
import { customers } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import { useCustomerContent } from './CustomerContent.js';
const { p } = useCustomerContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="three-grid">
        <article v-for="c in customers[p.id]" :key="c.name" class="clean-card" data-reveal>
          <Preview :type="p.id" mode="store"/>
          <h3>{{c.name}}</h3>
          <p>{{c.desc}}</p>
          <small>Internal draft — not an approved case study.</small>
          <a v-if="c.url" :href="c.url" target="_blank" rel="noopener" class="text-link">Visit example <Icon name="up"/></a>
        </article>
      </div>
    </div>
  </section>
</template>
