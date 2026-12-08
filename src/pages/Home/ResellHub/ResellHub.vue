<script setup>
import Icon from '../../../components/Icon/Icon.vue';
import { car, sectionContent } from './ResellHub.js';
</script>

<template>
  <section class="section soft" id="resell">
    <div class="container split" data-reveal>
      <div class="auction-art">
        <span class="eyebrow light">JAPAN / AUCTION</span>
        <div class="auction-orbit"/>
        <img :src="car" alt="Illustrative auction vehicle"/>
        <div class="auction-ticket"><span>VEHICLE SOURCING</span><strong>Japan → Your showroom</strong><small>Search · Choose · Import · List</small></div>
      </div>
      <div>
        <span class="eyebrow">{{ sectionContent.eyebrow }}</span>
        <h2>{{ sectionContent.heading[0] }}<template v-if="sectionContent.heading.length > 1"><br/>{{ sectionContent.heading[1] }}</template></h2>
        <p>{{ sectionContent.description }}</p>
        <div class="mini-steps"><span v-for="(t,i) in ['Search auction data','Choose a vehicle','Import and list for sale']" :key="t"><b>0{{i+1}}</b>{{t}}</span></div>
        <RouterLink to="/japan-car-auction" class="btn primary">Explore Re-sell Hub <Icon name="up" :size="18"/></RouterLink>
      </div>
    </div>
  </section>
</template>
