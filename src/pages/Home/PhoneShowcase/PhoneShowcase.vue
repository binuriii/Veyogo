<script setup>
import { RouterLink } from 'vue-router';
import Icon from '../../../components/Icon/Icon.vue';
import {
  showcaseContent, cardRows, mobileSite, heroSlides, usePhoneShowcase, useLocalPhoto,
} from './PhoneShowcase.js';
import './PhoneShowcase.css';

const {
  section, phoneViewport, activeIndex, playing, paused, reduced, selectSlide, togglePause,
} = usePhoneShowcase();
</script>

<template>
  <section ref="section" class="phone-showcase" :class="{ 'is-playing': playing }" aria-label="Veyogo mobile website preview">
    <div class="phone-showcase__intro">
      <h2>{{ showcaseContent.title }}</h2>
      <div class="phone-showcase__tags" aria-label="Who Veyogo is for">
        <span v-for="audience in showcaseContent.audiences" :key="audience">#{{ audience }}</span>
      </div>
    </div>

    <div class="phone-showcase__stage">
      <div class="phone-showcase__marquee" aria-hidden="true">
        <div v-for="(row, rowIndex) in cardRows" :key="rowIndex" class="phone-showcase__row" :class="{ 'is-reverse': rowIndex === 1 }">
          <div class="phone-showcase__track">
            <div v-for="copy in 2" :key="copy" class="phone-showcase__group">
              <div v-for="(card, cardIndex) in row" :key="cardIndex" class="phone-showcase__tile" :class="[`is-${card.type}`, card.tone ? `tone-${card.tone}` : '']">
                <img v-if="card.type === 'photo'" :src="card.image" alt="" width="440" height="440" decoding="async" @error="useLocalPhoto($event, card.fallback)" />
                <template v-else>
                  <span class="phone-showcase__tile-icon"><Icon :name="card.icon" :size="26" /></span>
                  <span class="phone-showcase__tile-label">{{ card.label }}</span>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="phone-showcase__device">
        <div class="phone-showcase__screen">
          <div class="phone-showcase__status" aria-hidden="true">
            <span>9:41</span>
            <span class="phone-showcase__island"></span>
            <span class="phone-showcase__signal">
              <svg viewBox="0 0 46 13" fill="currentColor"><path d="M0 10h3v3H0zm5-3h3v6H5zm5-3h3v9h-3zm5-4h3v13h-3z"/><path d="M21 4q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 3z"/><rect x="33" y="2" width="11" height="9" rx="2" fill="none" stroke="currentColor"/><rect x="35" y="4" width="7" height="5" rx="1"/><path d="M45 5h1v3h-1z"/></svg>
            </span>
          </div>

          <div ref="phoneViewport" class="phone-showcase__viewport" role="region" aria-label="Veyogo mobile hero slideshow">
            <div class="ps-mobile-site">
              <div class="ps-mobile-header">
                <img :src="mobileSite.logo" alt="Veyogo" />
                <Icon name="menu" :size="24" aria-hidden="true" />
              </div>

              <div class="ps-mobile-hero" :class="{ 'is-clean': activeIndex !== 0 }" aria-roledescription="carousel" aria-label="Veyogo products">
                <div class="ps-mobile-slides">
                  <div
                    v-for="(slide, index) in heroSlides"
                    :key="slide.name"
                    class="ps-mobile-slide"
                    :class="[`is-${slide.tone}`, `variant-${slide.variant}`, { 'is-active': activeIndex === index }]"
                    :aria-hidden="activeIndex !== index"
                  >
                    <template v-if="slide.variant === 'hero'">
                      <div class="ps-mobile-hero-art">
                        <img :src="slide.image" alt="" />
                        <template v-if="slide.vehicle">
                          <span class="ps-mobile-wordmark" aria-hidden="true">veyogo</span>
                          <img class="ps-mobile-car-layer" :src="slide.vehicle" alt="" />
                        </template>
                        <span v-else class="ps-mobile-slide-tag">{{ slide.name }}</span>
                      </div>
                      <div class="ps-mobile-hero-copy">
                        <h3>{{ slide.title }}</h3>
                        <p>{{ slide.description }}</p>
                      </div>
                    </template>

                    <template v-else-if="slide.tone === 'marketplace'">
                      <div class="ps-mobile-clean ps-marketplace">
                        <div class="ps-mobile-clean__heading">
                          <span class="ps-mobile-clean-eyebrow">Multi-vendor platform</span>
                          <h3>{{ slide.title }}</h3>
                          <p>{{ slide.description }}</p>
                        </div>

                        <figure class="ps-mobile-clean__figure ps-marketplace__photo">
                          <img :src="slide.image" :alt="slide.imageAlt" />
                        </figure>

                        <div class="ps-marketplace__features">
                          <h4>Everything in one place</h4>
                          <div class="ps-marketplace__grid">
                            <article
                              v-for="(feature, index) in slide.features"
                              :key="feature.title"
                              class="ps-marketplace__card"
                              :class="{ 'is-wide': index === 2 }"
                            >
                              <span class="ps-marketplace__icon"><Icon :name="feature.icon" :size="20" /></span>
                              <div class="ps-marketplace__card-copy">
                                <strong>{{ feature.title }}</strong>
                                <p>{{ feature.description }}</p>
                              </div>
                            </article>
                          </div>
                        </div>
                      </div>
                    </template>

                    <template v-else>
                      <div class="ps-mobile-clean">
                        <div class="ps-mobile-clean__heading">
                          <span class="ps-mobile-clean-eyebrow">{{ slide.name }}</span>
                          <h3>{{ slide.title }}</h3>
                          <p>{{ slide.description }}</p>
                        </div>

                        <figure class="ps-mobile-clean__figure">
                          <img :src="slide.image" :alt="slide.imageAlt" />
                        </figure>
                      </div>
                    </template>
                  </div>
                </div>

                <div v-if="activeIndex !== 1" class="ps-mobile-buttons">
                  <RouterLink :to="showcaseContent.primary.to">Start Free Trial <Icon name="up" :size="13" /></RouterLink>
                  <RouterLink :to="showcaseContent.secondary.to">Book a Demo</RouterLink>
                </div>

                <div class="ps-mobile-dots" aria-label="Select hero slide">
                  <button
                    v-for="(slide, index) in heroSlides"
                    :key="slide.name"
                    type="button"
                    :class="{ 'is-active': activeIndex === index }"
                    :aria-label="`Show ${slide.name}`"
                    :aria-pressed="activeIndex === index"
                    @click="selectSlide(index)"
                  ><span></span></button>
                </div>
              </div>

              <div class="ps-mobile-intro">
                <h3>Everything your automotive business needs</h3>
              </div>
            </div>
          </div>
          <span class="phone-showcase__home-indicator" aria-hidden="true"></span>
        </div>
      </div>
    </div>

    <div v-if="!reduced" class="phone-showcase__footer">
      <button v-if="!reduced" class="phone-showcase__pause" type="button" :aria-pressed="paused" @click="togglePause">{{ paused ? 'Resume animation' : 'Pause animation' }}</button>
    </div>
  </section>
</template>
