<script setup>
import { showcaseContent as c, useShowcase } from './ProductShowcase.js';
import './ProductShowcase.css';

const {
    root, dealerPanel, marketPanel, chipsRail, floatingCard,
    marketCard, marketVideo, stage, row, progress,
    chipsRunning, floatRunning, staticMode,
    videoPlaying, onVideoPlaying, onVideoPaused
} = useShowcase();

const chips = [...c.dealer.chips, ...c.dealer.chips];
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
        <article class="ps-card ps-dealer">
          <h3><RouterLink :to="c.dealer.href">{{ c.dealer.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.dealer.text }}</p>
          <div ref="dealerPanel" class="ps-panel">
            <h4>{{ c.dealer.panelTitle }}</h4>
            <p>{{ c.dealer.panelText }}</p>
            <ol class="ps-stages">
              <li v-for="(s, i) in c.dealer.stages" :key="s"
                  :class="{ 'is-done': i < stage, 'is-now': i === stage }">
                <span class="ps-stages__dot">{{ i + 1 }}<i v-if="i < stage" aria-hidden="true">✓</i></span>
                {{ s }}
              </li>
            </ol>
          </div>
          <div ref="chipsRail" class="ps-chips"
               :class="{ 'is-running': chipsRunning, 'is-static': staticMode }"
               :tabindex="staticMode ? 0 : undefined"
               role="region" aria-label="Included tools">
            <ul class="ps-chips__track">
              <li v-for="(chip, i) in chips" :key="i" :aria-hidden="i >= c.dealer.chips.length ? 'true' : null">
                <span class="ps-chips__dot" :data-tone="i % 3"></span>{{ chip }}
              </li>
            </ul>
          </div>
        </article>

        <article ref="marketCard" class="ps-card ps-market">
          <img v-if="c.market.image" class="ps-card__img" :src="c.market.image" alt="" loading="lazy" decoding="async" />
          <div class="ps-market__bg" :class="{ 'has-photo': c.market.image }" aria-hidden="true">
            <video v-if="c.market.video" ref="marketVideo" :src="c.market.video"
                   :class="{ 'is-playing': videoPlaying }" muted loop playsinline preload="none"
                   @playing="onVideoPlaying" @pause="onVideoPaused" @error="onVideoPaused"></video>
          </div>
          <h3><RouterLink :to="c.market.href">{{ c.market.title }}</RouterLink></h3>
          <p class="ps-card__text">{{ c.market.text }}</p>
          <div ref="marketPanel" class="ps-board">
            <div class="ps-board__top">
              <div>
                <strong>{{ c.market.panelTitle }}</strong>
                <span>{{ c.market.panelText }}</span>
              </div>
              <b><span class="ps-board__pct">{{ progress }}%</span> {{ c.market.label }}</b>
            </div>
            <ul>
              <li v-for="(r, i) in c.market.rows" :key="r.name"
                  :class="{ 'is-done': i < row, 'is-now': i === row }">
                <span class="ps-board__name"><i aria-hidden="true">✓</i>{{ r.name }}</span>
                <em>{{ r.meta }}</em>
              </li>
            </ul>
          </div>
        </article>

        <article class="ps-card ps-parts">
          <img v-if="c.parts.image" class="ps-card__img" :src="c.parts.image" alt="" loading="lazy" decoding="async" />
          <div class="ps-parts__copy">
            <h3><RouterLink :to="c.parts.href">{{ c.parts.title }}</RouterLink></h3>
            <p class="ps-card__text">{{ c.parts.text }}</p>
            <RouterLink class="ps-btn" :to="c.parts.ctaHref">{{ c.parts.cta }}</RouterLink>
            <p class="ps-parts__note">{{ c.parts.note }}</p>
          </div>
          <div class="ps-parts__stage" aria-hidden="true">
            <div ref="floatingCard" class="ps-float" :class="{ 'is-running': floatRunning }">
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
                  <span>{{ t.tag }}</span><strong>{{ t.name }}</strong><small>{{ t.text }}</small>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
