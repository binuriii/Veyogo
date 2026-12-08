<script setup>
import Icon from '../../Icon/Icon.vue';
import Preview from '../../Preview/Preview.vue';
import { useInnerHero } from './InnerHero.js';
const { page, p, k, item, query, hasPreview, pageDescription } = useInnerHero();
</script>

<template>
  <section :class="['inner-hero',{'with-preview':hasPreview}]" >
    <div class="container">
      <div class="breadcrumbs">
        <RouterLink to="/">Home</RouterLink>
        <template v-if="p&&k!=='product'">
          <span>/</span>
          <RouterLink :to="p.slug">{{p.name}}</RouterLink>
        </template>
        <span>/</span>
        <span>{{item?.name|| (k==='product'?p.name:page.title)}}</span>
      </div>
      <div class="inner-hero-grid">
        <div class="hero-enter">
          <span class="eyebrow light">{{p?.name||'VEYOGO'}}</span>
          <h1>{{page.title}}</h1>
          <p v-if="pageDescription">{{pageDescription}}</p>
          <p v-if="item?.planned" class="planned">Planned capability — confirm current availability with Veyogo.</p>
          <div v-if="hasPreview||k==='japan-car-auction'" class="actions">
            <RouterLink class="btn white" :to="{path:'/book-a-demo',query:p?{product:p.id}:undefined}">Book a demo <Icon name="up" :size="18"/></RouterLink>
            <RouterLink class="btn glass" :to="p?'/pricing'+p.slug:'/car-dealer-website'">{{p?'See pricing':'Explore Car Dealer Website'}} <Icon name="arrow" :size="18"/></RouterLink>
          </div>
        </div>
        <div v-if="hasPreview" class="inner-preview hero-enter">
          <Preview :type="p.id" :mode="['themes','theme-preview','solution'].includes(k)?'store':'dashboard'" :feature="k==='feature'?item.name:''"/>
        </div>
      </div>
    </div>
  </section>
</template>
