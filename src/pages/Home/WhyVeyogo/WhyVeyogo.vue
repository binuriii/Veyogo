<script setup>
import { whyContent as c, useWhy } from './WhyVeyogo.js';
import './WhyVeyogo.css';

const { slides, count } = useWhy();
</script>

<template>
  <section class="wv" aria-labelledby="wv-title">
    <div class="wv__inner">
      <header class="wv__head">
        <div class="wv__intro">
          <span class="wv__pill">{{ c.tag }}</span>
          <h2 id="wv-title" class="wv__title">{{ c.title }}</h2>
          <p class="wv__text">{{ c.intro }}</p>
        </div>

        <ul class="wv__features">
          <li v-for="f in c.features" :key="f.title" class="wv-feature">
            <span class="wv-feature__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path v-for="(d, n) in f.icon" :key="n" :d="d" />
              </svg>
            </span>
            <h3 class="wv-feature__title">{{ f.title }}</h3>
            <p class="wv-feature__text">{{ f.text }}</p>
          </li>
        </ul>
      </header>
    </div>

    <!-- Full-bleed image row: runs past both screen edges, pauses on hover -->
    <div class="wv-rail">
      <ul class="wv-rail__track">
        <li
          v-for="(s, i) in slides"
          :key="i"
          class="wv-shot"
          :class="`is-${s.size}`"
          :data-tone="s.tone"
          :aria-hidden="i >= count ? 'true' : null"
        >
          <img v-if="s.image" :src="s.image" alt="" loading="lazy" decoding="async" />
        </li>
      </ul>
    </div>
  </section>
</template>