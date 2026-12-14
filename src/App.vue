<script setup>
import SiteHeader from './components/AppHeader/AppHeader.vue';
import SiteFooter from './components/AppFooter/AppFooter.vue';
import { useApp } from './App.js';

const { route } = useApp();
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>

  <SiteHeader />

  <main id="main">
    <RouterView :key="route.path" />
  </main>

  <SiteFooter />
</template>
