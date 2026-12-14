<script setup>
import { RouterLink } from 'vue-router';
import Icon from '../Icon/Icon.vue';
import {
  logo,
  products,
  solutions,
  resources,
  productPath,
  footerContact,
  socialLinks,
} from './AppFooter.js';

import './AppFooter.css';

const year = new Date().getFullYear();
</script>

<template>
  <div class="vg-footer-wrap">
    <footer class="footer vg-footer">
      <div class="vg-footer__glow" aria-hidden="true"></div>

      <div class="vg-footer__inner">
        <div class="vg-footer__main">
          <!-- Brand -->
          <div class="vg-footer__brand">
            <RouterLink to="/" class="vg-footer__logo" aria-label="Veyogo home">
              <img :src="logo" alt="Veyogo" />
            </RouterLink>
            <p>One platform. Three products. Built for automotive businesses.</p>

            <div v-if="socialLinks.length" class="vg-footer__socials" aria-label="Social links">
              <a
                v-for="social in socialLinks"
                :key="social.url"
                :href="social.url"
                :aria-label="social.label"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ social.shortLabel || social.label }}
              </a>
            </div>
          </div>

          <!-- Columns -->
          <div class="vg-footer__column">
            <h3>Product</h3>
            <RouterLink v-for="p in products" :key="p.id" :to="p.slug">{{ p.name }}</RouterLink>
            <RouterLink to="/japan-car-auction">Re-sell Hub</RouterLink>
            <RouterLink to="/pricing">Pricing</RouterLink>
            <RouterLink to="/book-a-demo" class="vg-footer__more">
              Book a demo <Icon name="up" :size="16" />
            </RouterLink>
          </div>

          <div class="vg-footer__column">
            <h3>Solutions</h3>
            <RouterLink
              v-for="s in solutions.car.slice(0, 4)"
              :key="s.slug"
              :to="productPath(products[0], s.slug)"
            >{{ s.name }}</RouterLink>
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
            <RouterLink to="/login">Login</RouterLink>
            <a :href="footerContact.phoneHref">{{ footerContact.phone }}</a>
            <a v-if="footerContact.email" :href="`mailto:${footerContact.email}`">
              {{ footerContact.email }}
            </a>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="vg-footer__bottom">
          <span>© {{ year }} Veyogo. All rights reserved.</span>
          <div class="vg-footer__legal">
            <RouterLink to="/terms">Terms</RouterLink>
            <RouterLink to="/privacy-policy">Privacy</RouterLink>
            <RouterLink to="/refund-policy">Refunds</RouterLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>