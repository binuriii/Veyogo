<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import Icon from '../Icon/Icon.vue';
import {
  products, solutions, resources, productPath, footerContact, socialLinks,
} from './AppFooter.js';
import './AppFooter.css';

const year = new Date().getFullYear();
const motionPaused = ref(false);
</script>

<template>
  <footer class="footer vg-motor-footer" :class="{ 'is-motion-paused': motionPaused }">
    <div class="vg-motor-footer__inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink class="vg-motor-footer__brand" to="/">Veyogo</RouterLink>
          <p class="vg-motor-footer__copyright">© {{ year }} Veyogo. All rights reserved.</p>
          <p>One platform. Three products.<br />Built for automotive businesses.</p>
          <RouterLink class="text-link" to="/contact-us">Talk to our team <Icon name="up" :size="16" /></RouterLink>
          <a :href="footerContact.phoneHref">{{ footerContact.phone }}</a>
          <a v-if="footerContact.email" :href="`mailto:${footerContact.email}`">{{ footerContact.email }}</a>
          <button
            class="vg-motor-footer__motion"
            type="button"
            :aria-pressed="motionPaused"
            @click="motionPaused = !motionPaused"
          >{{ motionPaused ? 'Resume motion' : 'Pause motion' }}</button>
          <div v-if="socialLinks.length" class="vg-motor-footer__socials" aria-label="Social links">
            <a v-for="social in socialLinks" :key="social.url" :href="social.url" :aria-label="social.label" target="_blank" rel="noopener noreferrer">{{ social.shortLabel || social.label }}</a>
          </div>
        </div>

        <div class="vg-motor-footer__column">
          <h3>Products</h3>
          <RouterLink v-for="p in products" :key="p.id" :to="p.slug">{{ p.name }}</RouterLink>
          <RouterLink to="/japan-car-auction">Re-sell Hub</RouterLink>
          <RouterLink to="/pricing">Pricing</RouterLink>
        </div>

        <div class="vg-motor-footer__column">
          <h3>Solutions</h3>
          <RouterLink v-for="s in solutions.car.slice(0, 4)" :key="s.slug" :to="productPath(products[0], s.slug)">{{ s.name }}</RouterLink>
          <RouterLink to="/multi-vendor-car-dealer-website/solutions">Marketplace owners</RouterLink>
          <RouterLink to="/spare-parts-website/solutions">Parts businesses</RouterLink>
        </div>

        <div class="vg-motor-footer__column">
          <h3>Resources</h3>
          <RouterLink v-for="r in resources" :key="r[1]" :to="r[1]">{{ r[0] }}</RouterLink>
        </div>

        <div class="vg-motor-footer__column">
          <h3>Company</h3>
          <RouterLink to="/about-us">About us</RouterLink>
          <RouterLink to="/reseller-program">Resellers</RouterLink>
          <RouterLink to="/contact-us">Contact us</RouterLink>
          <RouterLink to="/book-a-demo">Book a demo</RouterLink>
          <RouterLink to="/login">Login</RouterLink>
          <h3 class="vg-motor-footer__legal-heading">Legal</h3>
          <RouterLink to="/terms">Terms of service</RouterLink>
          <RouterLink to="/privacy-policy">Privacy policy</RouterLink>
          <RouterLink to="/refund-policy">Refund policy</RouterLink>
        </div>
      </div>

      <div class="vg-motor-footer__wordmark-wrap">
        <RouterLink to="/" class="vg-motor-footer__wordmark" aria-label="Veyogo home">
          <svg viewBox="0 0 1200 230" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="vg-footer-silver" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0%" stop-color="#d7d7d7" />
                <stop offset="100%" stop-color="#828282" />
              </linearGradient>
            </defs>
            <text x="600" y="211" text-anchor="middle" textLength="1182" lengthAdjust="spacingAndGlyphs" fill="url(#vg-footer-silver)">VEYOGO</text>
          </svg>
        </RouterLink>
      </div>
    </div>
  </footer>
</template>
