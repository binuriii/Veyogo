<script setup>
import {
  introContent,
  introWords,
  useIntroStatement,
} from './IntroStatement.js';

import './IntroStatement.css';

const { statement, isReady, isVisible } = useIntroStatement();
</script>

<template>
  <section class="intro-statement" aria-labelledby="intro-statement-title">
    <div class="intro-statement__container">
      <h2
        id="intro-statement-title"
        ref="statement"
        class="intro-statement__heading"
        :class="{ 'is-ready': isReady, 'is-visible': isVisible }"
        :aria-label="introContent.text"
      >
        <template v-for="(item, index) in introWords" :key="index">
          <span
            class="intro-statement__item"
            :style="{ '--word-index': index }"
            aria-hidden="true"
          >
            <template v-if="item.type === 'word'">{{ item.text }}</template>

            <img
              v-else-if="item.type === 'photo'"
              class="intro-statement__photo"
              :src="introContent.vehicleImage"
              alt=""
              loading="lazy"
              decoding="async"
              width="150"
              height="72"
            />

            <svg
              v-else
              class="intro-statement__icon"
              viewBox="0 0 64 52"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="2" y="5" width="60" height="42" rx="21" fill="var(--slate-12, #F0F2F2)" />
              <path d="M15 35L26 24L34 31L49 16" stroke="var(--car-teal)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M39 16H49V26" stroke="var(--car-teal)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="15" cy="35" r="4" fill="var(--button-primary)" />
            </svg>
          </span>{{ index < introWords.length - 1 ? ' ' : '' }}
        </template>
      </h2>
    </div>
  </section>
</template>
