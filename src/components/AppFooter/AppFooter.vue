<script setup>
import Icon from '../Icon/Icon.vue';
import { products, solutions, resources, productPath, logo } from './AppFooter.js';
</script>

<template>
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <RouterLink to="/">
          <img :src="logo" alt="Veyogo"/>
        </RouterLink>
        <p>One platform. Three products.<br/>Built for automotive businesses.</p>
        <RouterLink class="text-link" to="/contact-us">Talk to our team <Icon name="up" :size="16"/></RouterLink>
      </div>
      <div>
        <h3>Products</h3>
        <RouterLink v-for="p in products" :key="p.id" :to="p.slug">{{p.name}}</RouterLink>
        <RouterLink to="/japan-car-auction">Re-sell Hub</RouterLink>
        <RouterLink to="/pricing">Pricing</RouterLink>
      </div>
      <div>
        <h3>Solutions</h3>
        <RouterLink v-for="s in solutions.car.slice(0,4)" :key="s.slug" :to="productPath(products[0],s.slug)">{{s.name}}</RouterLink>
        <RouterLink to="/multi-vendor-car-dealer-website/solutions">Marketplace owners</RouterLink>
        <RouterLink to="/spare-parts-website/solutions">Parts businesses</RouterLink>
      </div>
      <div>
        <h3>Resources</h3>
        <RouterLink v-for="r in resources" :key="r[1]" :to="r[1]">{{r[0]}}</RouterLink>
      </div>
      <div>
        <h3>Company</h3>
        <RouterLink to="/about-us">About us</RouterLink>
        <RouterLink to="/reseller-program">Resellers</RouterLink>
        <RouterLink to="/contact-us">Contact us</RouterLink>
        <RouterLink to="/book-a-demo">Book a demo</RouterLink>
        <RouterLink to="/login">Login</RouterLink>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{new Date().getFullYear()}} Veyogo.</span>
      <div>
        <RouterLink to="/terms">Terms of service</RouterLink>
        <RouterLink to="/privacy-policy">Privacy policy</RouterLink>
        <RouterLink to="/refund-policy">Refund policy</RouterLink>
      </div>
      <a href="tel:+94112000568">+94 11 200 0568</a>
    </div>
  </footer>
</template>
