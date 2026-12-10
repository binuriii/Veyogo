<script setup>
import { testimonialsContent as c, useTestimonials } from './Testimonials.js';
import './Testimonials.css';

const { cards, count } = useTestimonials();
</script>

<template>
  <section class="ts" aria-labelledby="ts-title">
    <div class="ts__inner">
      <header class="ts__head">
        <h2 id="ts-title">{{ c.title }}</h2>

        <div class="ts-trust">
          <ul class="ts-trust__faces" :aria-label="c.trust.label">
            <li v-for="a in c.trust.avatars" :key="a.name" :title="a.name">
              <img v-if="a.image" :src="a.image" alt="" loading="lazy" decoding="async" />
              <span v-else>{{ a.letter }}</span>
            </li>
            <li class="ts-trust__more">+{{ c.trust.extra }}</li>
          </ul>
          <div class="ts-trust__stars" role="img" :aria-label="`${c.trust.stars} out of 5 stars`">
            <svg v-for="n in c.trust.stars" :key="n" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-6 3.3 1.3-6.6L2.4 9.1l6.7-.8z" />
            </svg>
          </div>
          <p>{{ c.trust.label }}</p>
        </div>
      </header>
    </div>

    <!-- Full-bleed carousel: cards run past both screen edges, pauses on hover -->
    <div class="ts-rail">
      <ul class="ts-rail__track">
        <li
          v-for="(card, i) in cards"
          :key="i"
          class="ts-card"
          :data-tone="card.tone"
          :aria-hidden="i >= count"
        >
          <img v-if="card.image" class="ts-card__img" :src="card.image" alt="" loading="lazy" decoding="async" />
          <p class="ts-card__who">
            <strong>{{ card.name }}</strong><i>-</i><span>{{ card.role }}</span>
          </p>
          <div class="ts-card__body">
            <b v-if="card.stat">{{ card.stat }}</b>
            <p>{{ card.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>