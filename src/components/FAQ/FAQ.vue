<script setup>
import Icon from '../Icon/Icon.vue';
import { componentProps, useFAQ } from './FAQ.js';
defineProps(componentProps);
const { active } = useFAQ();
</script>

<template>
  <section class="section">
    <div class="container faq-layout" data-reveal>
      <div>
        <span class="eyebrow">FAQ</span>
        <h2>{{heading}}</h2>
        <p>Need a hand choosing a product?</p>
        <RouterLink to="/contact-us" class="text-link">Talk to our team <Icon name="up" :size="17"/></RouterLink>
      </div>
      <div class="faq-list">
        <div v-for="(item,i) in items" :key="item[0]" class="faq-item">
          <button :aria-expanded="active===i" :aria-controls="'faq-'+i" @click="active=active===i?-1:i"><span>{{item[0]}}</span><Icon :name="active===i?'minus':'plus'"/></button>
          <div :class="['faq-answer',{expanded:active===i}]" :id="'faq-'+i">
            <div>
              <p>{{item[1]}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
