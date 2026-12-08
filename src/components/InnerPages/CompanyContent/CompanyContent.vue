<script setup>
import Icon from '../../Icon/Icon.vue';
import ProductCards from '../../ProductCards/ProductCards.vue';
import LeadForm from '../../LeadForm/LeadForm.vue';
import car from '../../../assets/shared/car.svg';
import { useCompanyContent } from './CompanyContent.js';
const { p, k, info } = useCompanyContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <div v-if="k==='japan-car-auction'" class="auction-art wide" data-reveal>
        <span class="eyebrow light">JAPANESE AUCTIONS</span>
        <img :src="car" alt="Illustrative vehicle"/>
        <div class="auction-ticket"><strong>From Japan to your showroom</strong><small>Vehicle sourcing</small></div>
      </div>
      <div class="three-grid">
        <article v-for="(b,i) in info[k].blocks" :key="b[0]" class="clean-card" data-reveal>
          <span class="step-no">0{{i+1}}</span>
          <h3>{{b[0]}}</h3>
          <p>{{b[1]}}</p>
        </article>
      </div>
      <RouterLink v-if="k==='japan-car-auction'" to="/car-dealer-website" class="text-link">Car Dealer Website <Icon name="up"/></RouterLink>
    </div>
  </section>
  <section v-if="k==='reseller-program'" class="section soft">
    <div class="container form-layout">
      <div>
        <h2>Become a Veyogo reseller.</h2>
        <p>Apply to sell Veyogo packages to automotive businesses.</p>
      </div>
      <LeadForm kind="reseller-program"/>
    </div>
  </section>
  <section v-if="k==='about-us'" class="section">
    <div class="container">
      <ProductCards/>
    </div>
  </section>
</template>
