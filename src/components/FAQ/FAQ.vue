<script setup>
import { faqContent as c, useFaq } from './Faq.js';
import './Faq.css';

const { active, toggle } = useFaq();
</script>

<template>
  <section class="fq" aria-labelledby="fq-title">
    <div class="fq__inner">
      <div class="fq__layout">
        <header class="fq__head">
          <span class="fq__pill">{{ c.tag }}</span>
          <h2 id="fq-title">{{ c.title }}</h2>
          <p>{{ c.help.text }}</p>
          <RouterLink class="fq__link" :to="c.help.href">
            {{ c.help.label }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
          </RouterLink>
        </header>

        <div class="fq-list">
          <div v-for="(item, i) in c.items" :key="item.q" class="fq-item" :class="{ 'is-open': active === i }">
            <button
              type="button"
              :id="`fq-btn-${i}`"
              :aria-expanded="active === i"
              :aria-controls="`fq-panel-${i}`"
              @click="toggle(i)"
            >
              <span>{{ item.q }}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14" />
                <path class="fq-item__bar" d="M12 5v14" />
              </svg>
            </button>

            <div class="fq-answer" :class="{ 'is-open': active === i }" :id="`fq-panel-${i}`" role="region" :aria-labelledby="`fq-btn-${i}`">
              <div>
                <p>{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>