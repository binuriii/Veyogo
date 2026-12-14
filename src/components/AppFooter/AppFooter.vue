<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { RouterLink } from 'vue-router';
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
      <RouterLink to="/" class="vg-footer__wordmark" aria-label="Veyogo home">
        <svg viewBox="0 0 1200 144" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <mask id="vg-footer-cuts" maskUnits="userSpaceOnUse" x="-10" y="-10" width="1220" height="164">
              <rect x="-10" y="-10" width="1220" height="164" fill="#fff" />
              <g stroke="#000" stroke-width="12" stroke-linecap="butt">
                <line x1="768" y1="29" x2="797" y2="0" />
                <line x1="654" y1="115" x2="625" y2="144" />
                <line x1="1171" y1="29" x2="1200" y2="0" />
                <line x1="1057" y1="115" x2="1028" y2="144" />
              </g>
            </mask>
          </defs>

          <g fill="currentColor">
            <path d="M15 0H43L118 103L193 0H221L124 144H112Z" />
            <path d="M244 0H405V22H266V66H389V85H266V122H405V144H244Z" />
            <path d="M424 0H452L523 62L594 0H621L534 78V144H512V78Z" />
          </g>

          <g fill="none" stroke="currentColor" stroke-width="22" mask="url(#vg-footer-cuts)">
            <path d="M654 11H768A18 18 0 0 1 786 29V115A18 18 0 0 1 768 133H654A18 18 0 0 1 636 115V29A18 18 0 0 1 654 11Z" />
            <path d="M1057 11H1171A18 18 0 0 1 1189 29V115A18 18 0 0 1 1171 133H1057A18 18 0 0 1 1039 115V29A18 18 0 0 1 1057 11Z" />
          </g>

          <path
            d="M988 40V29A18 18 0 0 0 970 11H855A18 18 0 0 0 837 29V115A18 18 0 0 0 855 133H970A18 18 0 0 0 988 115V79H913"
            fill="none"
            stroke="currentColor"
            stroke-width="22"
          />
        </svg>
      </RouterLink>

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

        </div>
      </div>
    </div>
  </footer>
</template>