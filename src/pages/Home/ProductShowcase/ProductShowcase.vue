<script setup>
import { showcaseContent as c, useShowcase } from './ProductShowcase.js';
import './ProductShowcase.css';

const { root, stage, row, note, progress, inView } = useShowcase();
const chips = [...c.dealer.chips, ...c.dealer.chips]; // duplicated for a seamless loop
const rows = c.reminders.rows.map(r => [...r, ...r, ...r, ...r]); // repeated so rows never run out
</script>

<template>
  <section ref="root" class="ps" aria-labelledby="ps-title">
    <div class="ps__inner">
      <header class="ps__head">
        <div>
          <span class="ps__pill">{{ c.tag }}</span>
          <h2 id="ps-title">{{ c.title }}</h2>
        </div>
        <p>{{ c.intro }}</p>
      </header>

      <div class="ps__grid">
        <!-- 1. Car Dealer Website: pipeline + chip carousel -->
        <article class="ps-card ps-dealer">
          <h3><RouterLink :to="c.dealer.href">{{ c.dealer.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.dealer.text }}</p>

          <div class="ps-panel">
            <h4>{{ c.dealer.panelTitle }}</h4>
            <p>{{ c.dealer.panelText }}</p>
            <ol class="ps-stages">
              <li v-for="(s, i) in c.dealer.stages" :key="s" :class="{ 'is-done': i < stage, 'is-now': i === stage }">
                <span class="ps-stages__dot">{{ i + 1 }}<i v-if="i < stage" aria-hidden="true">✓</i></span>
                {{ s }}
              </li>
            </ol>
          </div>

          <div class="ps-chips" aria-label="Included tools">
            <ul class="ps-chips__track">
              <li v-for="(chip, i) in chips" :key="i" :aria-hidden="i >= c.dealer.chips.length">
                <span class="ps-chips__dot" :data-tone="i % 3"></span>{{ chip }}
              </li>
            </ul>
          </div>
        </article>

        <!-- 2. Multi-vendor: green image card that behaves like a looping video -->
        <article class="ps-card ps-market">
          <div class="ps-market__bg" aria-hidden="true">
            <video v-if="c.market.video" :src="c.market.video" autoplay muted loop playsinline></video>
          </div>
          <img v-if="c.market.image" class="ps-card__img" :src="c.market.image" alt="" loading="lazy" decoding="async" />
          <h3><RouterLink :to="c.market.href">{{ c.market.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.market.text }}</p>

          <div class="ps-board">
            <div class="ps-board__top">
              <div>
                <strong>{{ c.market.panelTitle }}</strong>
                <span>{{ c.market.panelText }}</span>
              </div>
              <b><span class="ps-board__pct">{{ progress }}%</span> {{ c.market.label }}</b>
            </div>
            <ul>
              <li v-for="(r, i) in c.market.rows" :key="r.name" :class="{ 'is-done': i < row, 'is-now': i === row }">
                <span class="ps-board__name">
                  <i aria-hidden="true">✓</i>{{ r.name }}
                </span>
                <em>{{ r.meta }}</em>
              </li>
            </ul>
          </div>
        </article>

        <!-- 3. Spare parts: dark image card with phone -->
        <article class="ps-card ps-parts">
          <img v-if="c.parts.image" class="ps-card__img" :src="c.parts.image" alt="" loading="lazy" decoding="async" />
          <div class="ps-parts__copy">
            <h3><RouterLink :to="c.parts.href">{{ c.parts.title }}</RouterLink></h3>
            <p class="ps-card__text">{{ c.parts.text }}</p>
            <RouterLink class="ps-btn" :to="c.parts.ctaHref">{{ c.parts.cta }}</RouterLink>
            <p class="ps-parts__note">{{ c.parts.note }}</p>
          </div>

          <div class="ps-parts__stage" aria-hidden="true">
            <div class="ps-float">
              <strong>Your vehicle <span>Fits</span></strong>
              <ul>
                <li v-for="item in c.parts.checklist" :key="item.text" :class="{ 'is-done': item.done }">
                  <i>{{ item.done ? '✓' : '' }}</i>{{ item.text }}
                </li>
              </ul>
            </div>
            <div class="ps-phone">
              <div class="ps-phone__bar"><span>Mon, 07:32</span><i></i></div>
              <div class="ps-phone__head">
                <strong>{{ c.parts.phoneTitle }}</strong>
                <span>{{ c.parts.phoneBadge }}</span>
              </div>
              <div class="ps-phone__tiles">
                <div v-for="t in c.parts.tiles" :key="t.name" class="ps-tile" :data-tone="t.tone">
                  <span>{{ t.tag }}</span>
                  <strong>{{ t.name }}</strong>
                  <small>{{ t.text }}</small>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- 4. Analytics: photo card with rings -->
        <article class="ps-card ps-insights">
          <img v-if="c.insights.image" class="ps-card__img" :src="c.insights.image" alt="" loading="lazy" decoding="async" />
          <h3><RouterLink :to="c.insights.href">{{ c.insights.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.insights.text }}</p>

          <div class="ps-glance">
            <h4>{{ c.insights.panelTitle }}</h4>
            <ul class="ps-rings">
              <li v-for="r in c.insights.rings" :key="r.label" :class="[`is-${r.tone}`, { 'is-big': r.big }]">
                <div class="ps-rings__dial">
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" pathLength="100" :style="{ strokeDasharray: `${inView ? r.value : 0} 100` }" />
                  </svg>
                  <b>{{ r.value }}%</b>
                </div>
                <span>{{ r.label }}</span>
              </li>
            </ul>
          </div>

          <div class="ps-stats">
            <div v-for="s in c.insights.stats" :key="s.title">
              <p><span>{{ s.title }}</span><b>{{ s.value }}</b></p>
              <small>{{ s.foot }}</small>
            </div>
          </div>
        </article>

        <!-- 5. Notifications: rows sliding in opposite directions behind one alert -->
        <article class="ps-card ps-remind">
          <h3><RouterLink :to="c.reminders.href">{{ c.reminders.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.reminders.text }}</p>

          <div class="ps-remind__stage" aria-hidden="true">
            <div class="ps-remind__rows">
              <ul v-for="(r, ri) in rows" :key="ri" class="ps-remind__row" :class="{ 'is-reverse': ri % 2 }">
                <li v-for="(g, gi) in r" :key="gi">
                  <i :data-tone="g.tone"></i>
                  <span><b>{{ g.title }}</b><small>{{ g.text }}</small></span>
                </li>
              </ul>
            </div>

            <div class="ps-remind__pop">
              <svg class="ps-bell" viewBox="0 0 96 96" width="92" height="92">
                <defs>
                  <linearGradient id="ps-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#ffe27a" />
                    <stop offset=".55" stop-color="#f7b731" />
                    <stop offset="1" stop-color="#e48a12" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-24 48 52)">
                  <circle cx="48" cy="14" r="5" fill="#f7b731" />
                  <path d="M48 16c-14 0-24 10-24 24v14l-8 14c-1 2 0 4 3 4h58c3 0 4-2 3-4l-8-14V40c0-14-10-24-24-24z" fill="url(#ps-gold)" />
                  <path d="M38 76a10 10 0 0 0 20 0z" fill="#e48a12" />
                </g>
                <circle cx="72" cy="26" r="11" fill="#ef3b2d" />
                <text x="72" y="31" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">1</text>
                <circle cx="14" cy="30" r="2.6" fill="#f7b731" />
                <circle cx="86" cy="52" r="2" fill="#f7b731" />
                <circle cx="22" cy="14" r="1.6" fill="#ffe27a" />
              </svg>
              <Transition name="ps-pop" mode="out-in">
                <div :key="note" class="ps-note">
                  <small>{{ c.reminders.notes[note].time }} • {{ c.reminders.notes[note].kind }}</small>
                  <strong>{{ c.reminders.notes[note].title }}</strong>
                  <p>{{ c.reminders.notes[note].text }}</p>
                  <div class="ps-note__actions">
                    <span class="ps-note__main">{{ c.reminders.notes[note].primary }}</span>
                    <span>Later</span>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>