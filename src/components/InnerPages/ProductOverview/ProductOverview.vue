<script setup>
import { features, solutions, customers, plans, productPath } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import FAQ from '../../FAQ/FAQ.vue';
import { useProductOverview } from './ProductOverview.js';
const { p, billing, grouped } = useProductOverview();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">HOW IT WORKS</span>
        <h2>Get started in three steps.</h2>
      </div>
      <div class="three-grid">
        <article v-for="(s,i) in p.steps" :key="s[0]" class="clean-card" data-reveal>
          <span class="step-no">0{{i+1}}</span>
          <h3>{{s[0]}}</h3>
          <p>{{s[1]}}</p>
        </article>
      </div>
    </div>
  </section>
  <section class="section soft">
    <div class="container">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">FEATURES</span>
        <h2>{{p.featureTitle}}</h2>
      </div>
      <div v-for="(g,i) in grouped" :key="g.group" class="feature-group" data-reveal>
        <div>
          <span class="step-no">0{{i+1}}</span>
          <h3>{{g.group}}</h3>
        </div>
        <div class="feature-list">
          <RouterLink v-for="f in g.items" :key="f.slug" :to="productPath(p,f.slug)"><span>{{f.name}}<small>{{f.title}}</small></span><Icon name="up" :size="18"/></RouterLink>
        </div>
      </div>
      <RouterLink :to="productPath(p,p.featureSlug)" class="btn primary">Explore all features <Icon name="arrow" :size="18"/></RouterLink>
    </div>
  </section>
  <section v-if="p.id==='market'" class="section">
    <div class="container split" data-reveal>
      <div>
        <span class="eyebrow">HOW YOU EARN</span>
        <h2>Build your marketplace business.</h2>
        <p>Sell subscription plans to dealers and approve resellers who sell dealer packages at a discount. Set billing terms, features and limits from your back office.</p>
        <RouterLink class="text-link" :to="productPath(p,'dealer-subscription-plans')">Explore subscription plans <Icon name="up"/></RouterLink>
      </div>
      <Preview type="market"/>
    </div>
  </section>
  <section v-if="p.themeSlug" class="section dark-section">
    <div class="container split" data-reveal>
      <Preview :type="p.id" mode="store"/>
      <div>
        <span class="eyebrow light">THEMES</span>
        <h2>{{p.themeTitle}}</h2>
        <p>Choose a theme, add your branding and make your website your own.</p>
        <RouterLink class="btn white" :to="productPath(p,p.themeSlug)">Explore themes <Icon name="up"/></RouterLink>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-heading" data-reveal>
        <h2>Built for your business.</h2>
      </div>
      <div class="three-grid">
        <RouterLink v-for="s in solutions[p.id]" :key="s.slug" class="clean-card linked-card" :to="productPath(p,s.slug)" data-reveal>
          <span class="symbol"><Icon :name="p.icon"/></span>
          <h3>{{s.name}}</h3>
          <p>{{s.description}}</p>
          <Icon name="up"/>
        </RouterLink>
      </div>
    </div>
  </section>
  <section class="section soft">
    <div class="container split" data-reveal>
      <div>
        <h2>See the product in action.</h2>
        <p>Explore customer examples, subject to publication approval.</p>
        <RouterLink class="btn primary" :to="productPath(p,'customers')">Customer websites <Icon name="up"/></RouterLink>
      </div>
      <Preview :type="p.id" mode="store"/>
    </div>
  </section>
  <FAQ/>
</template>
