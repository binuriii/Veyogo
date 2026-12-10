<script setup>
import { RouterLink } from 'vue-router';
import Icon from '../../../components/Icon/Icon.vue';
import {
  showcaseContent, cardRows, dashboardViews, weekdays, usePhoneShowcase, useLocalPhoto,
} from './PhoneShowcase.js';
import './PhoneShowcase.css';

const {
  section, activeIndex, dashboard, chartPath, chartDot, areaPath, visibleTools, moveTools, playing,
  paused, reduced, nextView, selectView, togglePause,
} = usePhoneShowcase();
</script>

<template>
  <section ref="section" class="phone-showcase" :class="{ 'is-playing': playing }" aria-label="Veyogo business tools preview">
    <div class="phone-showcase__intro">
      <h2>{{ showcaseContent.title }}</h2>
      <div class="phone-showcase__tags" aria-label="Who Veyogo is for">
        <span v-for="audience in showcaseContent.audiences" :key="audience">#{{ audience }}</span>
      </div>
    </div>

    <div class="phone-showcase__stage">
      <!-- Two independent seamless rows. The second copy is required for the loop. -->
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

      <!-- The phone remains centered above the moving cards. All UI is live HTML/SVG. -->
      <div class="phone-showcase__device">
        <div class="phone-showcase__screen">
          <div class="phone-showcase__dark">
            <div class="phone-showcase__status" aria-hidden="true">
              <span>19:02</span>
              <span class="phone-showcase__island"></span>
              <span class="phone-showcase__signal">
                <svg viewBox="0 0 46 13" fill="currentColor"><path d="M0 10h3v3H0zm5-3h3v6H5zm5-3h3v9h-3zm5-4h3v13h-3z"/><path d="M21 4q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 3z"/><rect x="33" y="2" width="11" height="9" rx="2" fill="none" stroke="currentColor"/><rect x="35" y="4" width="7" height="5" rx="1"/><path d="M45 5h1v3h-1z"/></svg>
              </span>
            </div>

            <div class="phone-showcase__dashboard" :key="activeIndex">
              <div class="phone-showcase__dash-heading">
                <h3>{{ dashboard.title }}</h3>
                <p>{{ dashboard.subtitle }}</p>
              </div>
              <div class="phone-showcase__chart">
                <div class="phone-showcase__chart-top">
                  <span class="phone-showcase__chart-value">{{ dashboard.chartValue }} {{ dashboard.chartLabel }}</span>
                  <span class="phone-showcase__period">{{ dashboard.chartPeriod }} <Icon name="chevron" :size="10" /></span>
                </div>
                <svg class="phone-showcase__graph" viewBox="0 0 300 144" aria-hidden="true">
                  <defs><linearGradient id="veyogo-phone-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff580b" stop-opacity=".58"/><stop offset="100%" stop-color="#ff580b" stop-opacity="0"/></linearGradient></defs>
                  <path v-for="x in [12,58,104,150,196,242,288]" :key="x" :d="`M ${x} 12 V 132`" stroke="currentColor" stroke-opacity=".12" stroke-dasharray="3 5" />
                  <path :d="areaPath" fill="url(#veyogo-phone-chart-fill)" class="phone-showcase__chart-area" />
                  <path :d="chartPath" fill="none" stroke="#ff600c" stroke-width="2.1" stroke-linecap="round" pathLength="1" class="phone-showcase__chart-line" />
                  <circle :cx="chartDot.x" :cy="chartDot.y" r="5" fill="#262627" stroke="#fff" stroke-width="3" class="phone-showcase__chart-dot" />
                </svg>
                <div class="phone-showcase__week"><span v-for="(day, index) in weekdays" :key="index">{{ day }}</span></div>
              </div>
            </div>
          </div>

          <div class="phone-showcase__light">
            <div :key="`stats-${activeIndex}`" class="phone-showcase__stats">
              <div v-for="stat in dashboard.stats" :key="stat.label" class="phone-showcase__stat"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div>
            </div>
            <div class="phone-showcase__tools-heading">
              <h3>Business tools</h3>
              <div class="phone-showcase__tool-controls">
                <button type="button" aria-label="Previous business tool" @click="moveTools(-1)"><span aria-hidden="true">‹</span></button>
                <button type="button" aria-label="Next business tool" @click="moveTools(1)"><span aria-hidden="true">›</span></button>
              </div>
            </div>
            <div class="phone-showcase__tools">
              <div v-for="tool in visibleTools" :key="tool.title" class="phone-showcase__tool" :class="`tone-${tool.tone}`">
                <span class="phone-showcase__tool-badge">{{ tool.badge }}</span>
                <strong>{{ tool.title }}</strong><span>{{ tool.description }}</span>
              </div>
            </div>
            <h3 class="phone-showcase__updates-title"><span><Icon name="chat" :size="14" /></span> Latest activity</h3>
            <div :key="`update-${activeIndex}`" class="phone-showcase__update">
              <span class="phone-showcase__update-icon"><Icon :name="dashboard.update.icon" :size="16" /></span>
              <div><strong>{{ dashboard.update.title }}</strong><p>{{ dashboard.update.description }}</p></div>
            </div>
            <div class="phone-showcase__dots" aria-label="Select dashboard preview">
              <button v-for="(view, index) in dashboardViews" :key="view.title" type="button" :class="{ 'is-active': activeIndex === index }" :aria-pressed="activeIndex === index" :aria-label="view.title" @click="selectView(index)"></button>
            </div>
          </div>
          <span class="phone-showcase__home-indicator" aria-hidden="true"></span>
        </div>
      </div>
    </div>

    <div class="phone-showcase__footer">
      <span class="phone-showcase__preview-label"><span></span> Interactive dashboard preview · Sample data</span>
      <p>{{ showcaseContent.description }}</p>
      <div class="phone-showcase__actions">
        <RouterLink class="phone-showcase__button is-primary" :to="showcaseContent.primary.to">{{ showcaseContent.primary.label }} <Icon name="up" :size="17" /></RouterLink>
        <RouterLink class="phone-showcase__button is-secondary" :to="showcaseContent.secondary.to">{{ showcaseContent.secondary.label }}</RouterLink>
      </div>
      <button v-if="!reduced" class="phone-showcase__pause" type="button" :aria-pressed="paused" @click="togglePause">{{ paused ? 'Resume animation' : 'Pause animation' }}</button>
    </div>
  </section>
</template>
