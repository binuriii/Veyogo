
<script setup>
import { RouterLink } from 'vue-router';
import { componentProps, bannerImage } from './CTA.js';
import './CTA.css';

defineProps(componentProps);
</script>

<template>
  <section
    class="vg-vehicle-cta"
    aria-label="Get started with Veyogo"
  >
    <div class="vg-vehicle-cta__card">

      <!-- Car image -->
      <img
        class="vg-vehicle-cta__image"
        :src="bannerImage"
        alt=""
        loading="lazy"
        decoding="async"
      />

      <!-- Black overlay -->
      <div
        class="vg-vehicle-cta__shade"
        aria-hidden="true"
      ></div>

      <!-- Banner content -->
      <div class="vg-vehicle-cta__content">

        <h2>{{ title }}</h2>

        <p>{{ description }}</p>

        <div class="vg-vehicle-cta__actions">

          <RouterLink
            class="vg-vehicle-cta__button is-primary"
            :to="{
              path: '/free-trial',
              query: product ? { product } : undefined
            }"
          >
            Start Free Trial
            <span aria-hidden="true">↗</span>
          </RouterLink>

          <RouterLink
            class="vg-vehicle-cta__button is-secondary"
            :to="{
              path: '/book-a-demo',
              query: product ? { product } : undefined
            }"
          >
            Book a Demo
          </RouterLink>

        </div>
      </div>
    </div>
  </section>
</template>
