<script setup>
import { products, resources, productPath } from '../../data/content.js';
import Icon from '../Icon/Icon.vue';
import logo from '../../assets/header/veyogo-logo.png';
import { useAppHeader } from './AppHeader.js';
const { route, open, mobile, header, close, toggle } = useAppHeader();
</script>

<template>
  <header class="site-header" :class="{'site-header--editorial': route.path === '/'}" ref="header">
    <div class="nav-shell">
      <RouterLink to="/" aria-label="Veyogo home" class="brand">
        <img :src="logo" alt="Veyogo"/>
      </RouterLink>
      <button class="mobile-toggle icon-button" @click="mobile=!mobile" :aria-expanded="mobile" aria-label="Toggle navigation"><Icon :name="mobile?'close':'menu'"/></button>
      <nav :class="['nav-links',{mobile}]" aria-label="Main navigation">
        <button @click="toggle('products')" :aria-expanded="open==='products'" :class="{active:open==='products'}">Products <Icon name="chevron" :size="15"/></button>
        <RouterLink to="/japan-car-auction">Re-sell Hub</RouterLink>
        <RouterLink to="/pricing">Pricing</RouterLink>
        <RouterLink to="/reseller-program">Resellers</RouterLink>
        <button @click="toggle('resources')" :aria-expanded="open==='resources'" :class="{active:open==='resources'}">Resources <Icon name="chevron" :size="15"/></button>
        <div class="mobile-actions">
          <RouterLink to="/login">Login</RouterLink>
          <RouterLink class="btn primary" to="/free-trial">Start free trial</RouterLink>
        </div>
      </nav>
      <div class="nav-actions">
        <RouterLink to="/login" class="login">Login</RouterLink>
        <RouterLink to="/free-trial" class="btn primary small">Start free trial <Icon name="up" :size="16"/></RouterLink>
      </div>
    </div>
    <Transition name="menu">
      <div v-if="open" class="mega" :class="{resource:open==='resources',mobile}">
        <div v-if="open==='products'" class="mega-grid">
          <div v-for="p in products" :key="p.id" class="mega-column">
            <RouterLink :to="p.slug" class="mega-title"><span class="symbol"><Icon :name="p.icon"/></span><span>{{p.name}}<small>{{p.short}}</small></span><Icon name="up" :size="15"/></RouterLink>
            <RouterLink :to="p.slug">Overview</RouterLink>
            <RouterLink :to="productPath(p,p.featureSlug)">Features</RouterLink>
            <RouterLink v-if="p.themeSlug" :to="productPath(p,p.themeSlug)">Themes</RouterLink>
            <RouterLink :to="productPath(p,'solutions')">Solutions</RouterLink>
            <RouterLink :to="productPath(p,'customers')">Customers</RouterLink>
            <RouterLink :to="'/pricing'+p.slug">Pricing</RouterLink>
          </div>
        </div>
        <div v-else class="resource-links">
          <RouterLink v-for="r in resources" :key="r[1]" :to="r[1]"><strong>{{r[0]}}</strong><small>{{r[2]}}</small></RouterLink>
          <RouterLink to="/resources">All resources <Icon name="arrow" :size="16"/></RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
