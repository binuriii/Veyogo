<script setup>
import { products, features, plans } from '../../../data/content.js';
import Icon from '../../Icon/Icon.vue';
import FAQ from '../../FAQ/FAQ.vue';
import { usePricingContent } from './PricingContent.js';
const { p, query, billing, activeProduct } = usePricingContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="pill-tabs">
        <RouterLink v-for="pr in products" :key="pr.id" :to="'/pricing'+pr.slug" :class="{active:activeProduct===pr.id}">{{pr.name}}</RouterLink>
      </div>
      <div v-if="activeProduct==='car'">
        <div class="pill-tabs billing">
          <button v-for="b in ['monthly','yearly','multi-year']" :key="b" :class="{active:billing===b}" @click="billing=b">{{b}}</button>
        </div>
        <p v-if="billing!=='monthly'" class="notice">Yearly and multi-year discounts are available; exact amounts must be confirmed. Monthly reference prices are displayed below.</p>
        <div class="four-grid">
          <article v-for="plan in plans" :key="plan.name" :class="['price-card',{'featured':plan.name==='Business'}]" data-reveal>
            <span class="eyebrow">{{plan.name}}</span>
            <h2><small>USD</small> {{plan.price}}<small>/mo</small></h2>
            <p>{{plan.desc}}</p>
            <ul class="check-list">
              <li><Icon name="check"/>{{plan.ads}} ad posts</li>
              <li><Icon name="check"/>Own domain and theme</li>
              <li><Icon name="check"/>Hosting included</li>
            </ul>
            <RouterLink class="btn primary" :to="{path:'/free-trial',query:{product:'car'}}">Start free trial</RouterLink>
          </article>
        </div>
        <p class="fineprint">Monthly billing carries a one-time setup fee of USD 100. Yearly and multi-year terms (2 to 5 years) are available, with discounts on longer terms. One country is included, with extra country tiers available. Prices are from the supplied brief and should be confirmed before publication.</p>
        <div class="compare-scroll">
          <table class="compare">
            <thead>
              <tr>
                <th>Plan features</th>
                <th v-for="plan in plans" :key="plan.name">{{plan.name}}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Monthly price (USD)</th>
                <td v-for="plan in plans" :key="plan.name">{{plan.price}}</td>
              </tr>
              <tr>
                <th>Ad posts</th>
                <td v-for="plan in plans" :key="plan.name">{{plan.ads}}</td>
              </tr>
              <tr>
                <th>Own domain and theme</th>
                <td v-for="plan in plans" :key="plan.name">Included</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div v-else class="empty">
        <h2>Plans are being finalized.</h2>
        <p>Pricing for this product is not yet set in the source document. Contact Veyogo for current details.</p>
        <RouterLink to="/book-a-demo" class="btn primary">Book a demo</RouterLink>
      </div>
    </div>
  </section>
  <FAQ/>
</template>
