<script setup>
import Icon from '../Icon/Icon.vue';
import { componentProps } from './CTA.js';
defineProps(componentProps);
</script>

<template>
  <section class="section cta-wrap">
    <div class="container">
      <div class="cta" data-reveal>
        <div class="orb"/>
        <span class="eyebrow light">LET'S GET YOU ONLINE</span>
        <h2>{{title}}</h2>
        <p>{{description}}</p>
        <div class="actions center">
          <RouterLink class="btn white" :to="{path:'/free-trial',query:product?{product}:undefined}">Start free trial <Icon name="up" :size="18"/></RouterLink>
          <RouterLink class="btn glass" :to="{path:'/book-a-demo',query:product?{product}:undefined}">Book a demo <Icon name="arrow" :size="18"/></RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
