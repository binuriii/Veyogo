<script setup>
import { heroContent, cleanStudio, showroom, vehicleLayer, useHeroSection } from './HeroSection.js';
const { track, hero } = useHeroSection();
</script>

<template>
  <div ref="track" class="editorial-hero-track">
    <section ref="hero" class="editorial-hero" aria-labelledby="veyogo-hero-title">
      <div class="editorial-hero__scene" aria-hidden="true">
        <div class="editorial-hero__picture">
          <img class="editorial-hero__photo" :src="showroom" alt="" fetchpriority="high" decoding="async" width="1536" height="1024" />
          <img class="editorial-hero__clean" :src="cleanStudio" alt="" decoding="async" width="1536" height="1024" />
          <svg class="editorial-hero__wordmark" viewBox="0 0 1500 340" preserveAspectRatio="xMidYMin meet" focusable="false">
            <text x="750" y="265" text-anchor="middle" textLength="1430" lengthAdjust="spacingAndGlyphs">{{ heroContent.wordmark }}</text>
          </svg>
          <img class="editorial-hero__foreground" :src="vehicleLayer" alt="" decoding="async" width="1536" height="1024" />
        </div>
        <div class="editorial-hero__shade"></div>
      </div>
      <div class="editorial-hero__content">
        <h1 id="veyogo-hero-title">{{ heroContent.title }}</h1>
        <div class="editorial-hero__aside">
          <p>{{ heroContent.description }}</p>
          <div class="editorial-hero__actions">
            <RouterLink class="editorial-hero__button editorial-hero__button--primary" :to="heroContent.primaryHref">{{ heroContent.primaryText }} <span aria-hidden="true">↗</span></RouterLink>
            <RouterLink class="editorial-hero__button editorial-hero__button--secondary" :to="heroContent.secondaryHref">{{ heroContent.secondaryText }}</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
