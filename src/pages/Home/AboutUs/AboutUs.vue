<script setup>
import { aboutContent as c, useAbout } from './AboutUs.js';
import './AboutUs.css';

const { root, numbers } = useAbout();
</script>

<template>
  <section ref="root" class="ab" aria-labelledby="ab-title">
    <div class="ab__inner">
      <header class="ab__head">
        <span class="ab__pill">{{ c.tag }}</span>
        <h2 id="ab-title">{{ c.title }}</h2>
      </header>

      <div class="ab__row">
        <p class="ab__lead">
          {{ c.lead }}
          <span>{{ c.leadMuted }}</span>
        </p>

        <ul class="ab-stats">
          <li v-for="(s, i) in c.stats" :key="s.label">
            <b>{{ numbers[i] }}</b>
            <span>{{ s.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>