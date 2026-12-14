<script setup>
import { testimonialsContent as c, useTestimonials } from './Testimonials.js';
import './Testimonials.css';

const { root, cards, count, faces, shift, animate, digits } = useTestimonials();
</script>

<template>
  <section ref="root" class="ts-sec" aria-labelledby="ts-title">
    <div class="ts__inner">
      <header class="ts__head">
        <div>
          <span class="ts__pill">{{ c.tag }}</span>
          <h2 id="ts-title" class="ts__title">{{ c.title }}</h2>
        </div>

        <div class="ts-trust">
          <div class="ts-trust__faces" :aria-label="c.trust.label">
            <div class="ts-trust__window" :style="{ '--vis': c.trust.visible }">
              <ul
                class="ts-trust__strip"
                :class="{ 'is-still': !animate }"
                :style="{ transform: `translateX(calc(var(--pitch) * ${-shift}))` }"
              >
                <li
                  v-for="(a, i) in faces"
                  :key="i"
                  :class="{ 'has-img': a.image }"
                  :data-tone="i % c.trust.avatars.length"
                  :title="a.name"
                >
                  <img v-if="a.image" :src="a.image" :alt="a.name" width="40" height="40" decoding="async" />
                  <span v-else>{{ a.letter }}</span>
                </li>
              </ul>
            </div>

            <b class="ts-count">
              <span class="ts-count__plus">+</span>
              <span v-for="(d, i) in digits" :key="digits.length - i" class="ts-count__reel">
                <span class="ts-count__col" :style="{ transform: `translateY(${-d}em)` }">
                  <i v-for="k in 10" :key="k">{{ k - 1 }}</i>
                </span>
              </span>
            </b>
          </div>

          <div class="ts-trust__stars" role="img" :aria-label="`${c.trust.stars} out of 5 stars`">
            <svg v-for="n in c.trust.stars" :key="n" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-6 3.3 1.3-6.6L2.4 9.1l6.7-.8z" />
            </svg>
          </div>
          <p class="ts-trust__label">{{ c.trust.label }}</p>
        </div>
      </header>
    </div>

    <div class="ts-rail">
      <ul class="ts-rail__track">
        <li
          v-for="(card, i) in cards"
          :key="i"
          class="ts-card"
          :data-tone="card.tone"
          :aria-hidden="i >= count ? 'true' : null"
        >
          <img
            v-if="card.image"
            class="ts-card__img"
            :src="card.image"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <p class="ts-card__who">
            <strong class="ts-card__name">{{ card.name }}</strong>
            <i class="ts-card__dash">-</i>
            <span class="ts-card__role">{{ card.role }}</span>
          </p>
          <div class="ts-card__body">
            <b v-if="card.stat" class="ts-card__stat">{{ card.stat }}</b>
            <p class="ts-card__text">{{ card.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>