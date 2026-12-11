<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import Icon from '../Icon/Icon.vue';
import {
  products,
  solutions,
  resources,
  productPath,
  footerContact,
  socialLinks,
  createFooterWave,
} from './AppFooter.js';

import './AppFooter.css';

const year = new Date().getFullYear();
const motionPaused = ref(false);
const waveCanvas = ref(null);
let wave;

onMounted(() => {
  wave = createFooterWave(waveCanvas.value);
  wave?.setPaused(motionPaused.value);
});

watch(motionPaused, (paused) => wave?.setPaused(paused));
onBeforeUnmount(() => wave?.destroy());
</script>

<template>
  <footer class="footer vg-silk-footer" :class="{ 'is-motion-paused': motionPaused }">
    <div class="vg-footer__silk" aria-hidden="true">
      <canvas ref="waveCanvas" class="vg-footer__wave"></canvas>
    </div>

    <div class="vg-footer__inner">
      <!-- Compact responsive wordmark, not a stretched logo image. -->
      <RouterLink to="/" class="vg-footer__wordmark" aria-label="Veyogo home">
        <svg viewBox="0 0 1200 246" role="presentation" aria-hidden="true" focusable="false">
          <text x="600" y="224" text-anchor="middle" textLength="1186" lengthAdjust="spacingAndGlyphs">VEYOGO</text>
        </svg>
      </RouterLink>

      <div class="footer-grid">
        <div class="footer-brand">
          <h3>About</h3>
          <p>One platform. Three products.<br />Built for automotive businesses.</p>
          <RouterLink class="text-link" to="/contact-us">
            Talk to our team <Icon name="up" :size="16" />
          </RouterLink>

          <div v-if="socialLinks.length" class="vg-footer__socials" aria-label="Social links">
            <a v-for="social in socialLinks" :key="social.url" :href="social.url" :aria-label="social.label" target="_blank" rel="noopener noreferrer">
              {{ social.shortLabel || social.label }}
            </a>
          </div>
        </div>

        <div class="vg-footer__column">
          <h3>Products</h3>
          <RouterLink v-for="p in products" :key="p.id" :to="p.slug">{{ p.name }}</RouterLink>
          <RouterLink to="/japan-car-auction">Re-sell Hub</RouterLink>
          <RouterLink to="/pricing">Pricing</RouterLink>
        </div>

        <div class="vg-footer__column">
          <h3>Solutions</h3>
          <RouterLink v-for="s in solutions.car.slice(0, 4)" :key="s.slug" :to="productPath(products[0], s.slug)">{{ s.name }}</RouterLink>
          <RouterLink to="/multi-vendor-car-dealer-website/solutions">Marketplace owners</RouterLink>
          <RouterLink to="/spare-parts-website/solutions">Parts businesses</RouterLink>
        </div>

        <div class="vg-footer__column">
          <h3>Resources</h3>
          <RouterLink v-for="r in resources" :key="r[1]" :to="r[1]">{{ r[0] }}</RouterLink>
        </div>

        <div class="vg-footer__column">
          <h3>Company</h3>
          <RouterLink to="/about-us">About us</RouterLink>
          <RouterLink to="/reseller-program">Resellers</RouterLink>
          <RouterLink to="/contact-us">Contact us</RouterLink>
          <RouterLink to="/book-a-demo">Book a demo</RouterLink>
          <RouterLink to="/login">Login</RouterLink>
        </div>
      </div>

      <div class="footer-bottom">
        <span class="vg-footer__copyright">© {{ year }} Veyogo. All rights reserved.</span>
        <div class="vg-footer__legal">
          <RouterLink to="/terms">Terms of service</RouterLink>
          <RouterLink to="/privacy-policy">Privacy policy</RouterLink>
          <RouterLink to="/refund-policy">Refund policy</RouterLink>
        </div>
        <div class="vg-footer__contact">
          <a :href="footerContact.phoneHref">{{ footerContact.phone }}</a>
          <a v-if="footerContact.email" :href="`mailto:${footerContact.email}`">{{ footerContact.email }}</a>
          <button class="vg-footer__motion" type="button" :aria-pressed="motionPaused" @click="motionPaused = !motionPaused">
            {{ motionPaused ? 'Resume motion' : 'Pause motion' }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
