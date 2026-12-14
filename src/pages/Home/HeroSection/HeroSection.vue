<script setup>
import { heroContent as c, useHero } from './HeroSection.js';
import './HeroSection.css';

const { root, armed, shown } = useHero();
</script>

<template>
  <section
    ref="root"
    class="hr-hero"
    :class="{ 'is-armed': armed, 'is-in': shown }"
    aria-labelledby="hr-title"
  >
    <div class="hr-hero__inner">
      <div class="hr-card">
        <!-- Background photo with a slow push-in -->
        <div class="hr-card__bg" aria-hidden="true">
          <img
            v-if="c.image"
            :src="c.image"
            :alt="c.imageAlt"
            decoding="async"
            fetchpriority="high"
          />
        </div>

        <div class="hr-card__content">
          <!-- Avatars + proof line -->
          <div class="hr-proof hr-reveal" style="--d: 0s">
            <span class="hr-avatars" aria-hidden="true">
              <span
                v-for="(a, i) in c.avatars"
                :key="i"
                class="hr-avatars__item"
                :data-tone="i % 5"
              >
                <img v-if="a" :src="a" alt="" loading="lazy" decoding="async" />
              </span>
            </span>
            <span class="hr-proof__text">{{ c.proof }}</span>
          </div>

          <h1 id="hr-title" class="hr-card__title hr-reveal" style="--d: .1s">
            {{ c.title }}
          </h1>
          <p class="hr-card__text hr-reveal" style="--d: .2s">{{ c.text }}</p>

          <RouterLink class="hr-btn hr-reveal" :to="c.ctaHref" style="--d: .3s">
            {{ c.cta }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>