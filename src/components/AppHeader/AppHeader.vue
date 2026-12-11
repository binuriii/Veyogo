<script setup>
import { RouterLink } from 'vue-router';
import Icon from '../Icon/Icon.vue';
import logo from '../../assets/header/veyogo-logo.png';
import { navItems, resourceLinks, resourcePromo, useAppHeader } from './AppHeader.js';
import './AppHeader.css';

const { route, header, open, mobile, tabs, selected, activeTab, expanded,
  close, toggle, selectTab, hoverTab, toggleMobile,
  activeResource, selectedResource, selectResource, hoverResource } = useAppHeader();
</script>

<template>
  <header ref="header" class="site-header vg-header" :class="{ 'site-header--editorial': route.path === '/', 'is-expanded': expanded }">
    <Transition name="vg-veil">
      <div v-if="expanded" class="vg-header__veil" aria-hidden="true" @click="close"></div>
    </Transition>

    <div class="vg-header__bar">
      <RouterLink to="/" class="vg-header__brand" aria-label="Veyogo home" @click="close">
        <img :src="logo" alt="Veyogo" />
      </RouterLink>

      <nav class="vg-header__nav" aria-label="Main navigation">
        <template v-for="item in navItems" :key="item.key">
          <button v-if="item.dropdown" type="button" class="vg-header__nav-link" :class="{ 'is-active': open === item.key }" :aria-expanded="open === item.key" :aria-controls="open === item.key ? 'vg-mega-panel' : undefined" @click="toggle(item.key, $event)">
            {{ item.label }} <Icon name="chevron" :size="15" />
          </button>
          <RouterLink v-else class="vg-header__nav-link" :to="item.to" @click="close">{{ item.label }}</RouterLink>
        </template>
      </nav>

      <div class="vg-header__actions">
        <RouterLink to="/login" class="vg-header__login" @click="close">Login</RouterLink>
        <RouterLink to="/free-trial" class="vg-header__cta" @click="close">Start Free Trial <Icon name="up" :size="16" /></RouterLink>
      </div>
      <button type="button" class="vg-header__toggle" :aria-expanded="mobile" aria-controls="vg-mobile-nav" :aria-label="mobile ? 'Close navigation' : 'Open navigation'" @click="toggleMobile">
        <Icon :name="mobile ? 'close' : 'menu'" :size="25" />
      </button>
    </div>

    <Transition name="vg-panel">
      <div v-if="open || mobile" class="vg-header__dropdown" :class="[`is-${open || 'mobile'}`, { 'is-mobile-open': mobile }]">
        <nav v-if="mobile" id="vg-mobile-nav" class="vg-header__mobile-nav" aria-label="Mobile navigation">
          <template v-for="item in navItems" :key="item.key">
            <button v-if="item.dropdown" type="button" class="vg-header__mobile-link" :class="{ 'is-active': open === item.key }" :aria-expanded="open === item.key" @click="toggle(item.key, $event)">{{ item.label }} <Icon name="chevron" :size="17" /></button>
            <RouterLink v-else :to="item.to" class="vg-header__mobile-link" @click="close">{{ item.label }} <Icon name="arrow" :size="17" /></RouterLink>
          </template>
        </nav>

        <!-- Products: the three product categories specified in the sitemap. -->
        <section v-if="open === 'products' && selected" id="vg-mega-panel" class="vg-mega vg-mega--products" aria-label="Products navigation">
          <div class="vg-mega__sidebar" aria-label="Product categories">
            <button
              v-for="tab in tabs" :key="tab.id" type="button"
              class="vg-mega__tab" :class="{ 'is-active': activeTab === tab.id }"
              :aria-pressed="activeTab === tab.id"
              @pointerenter="hoverTab(tab.id, $event)"
              @focus="selectTab(tab.id)" @click="selectTab(tab.id)"
            >{{ tab.label }}</button>
          </div>

          <div :key="selected.id" class="vg-mega__columns is-single">
            <div class="vg-mega__column">
              <div class="vg-mega__group">
                <RouterLink
                  v-for="item in selected.links" :key="item.to"
                  :to="item.to" class="vg-mega__link" @click="close"
                >
                  <Icon :name="item.icon" :size="22" />
                  <span>{{ item.label }}</span>
                  <Icon name="arrow" :size="16" class="vg-mega__link-arrow" />
                </RouterLink>
              </div>
            </div>
          </div>

          <RouterLink :key="selected.id + '-promo'" :to="selected.promo.to" class="vg-mega__promo" @click="close">
            <img :src="selected.promo.image" alt="" />
            <div class="vg-mega__promo-copy">
              <span class="vg-mega__eyebrow">{{ selected.promo.tag }}</span>
              <strong>{{ selected.promo.title }}</strong>
              <p>{{ selected.promo.description }}</p>
              <span class="vg-mega__promo-action">Explore <span><Icon name="arrow" :size="20" /></span></span>
            </div>
          </RouterLink>
        </section>

        <!-- Resources: same five links and original copy, in an editorial layout. -->
        <section v-else-if="open === 'resources'" id="vg-mega-panel" class="vg-mega vg-mega--resources" aria-label="Resources navigation">
          <nav class="vg-resources__sidebar" aria-label="Resource categories">
            <RouterLink
              v-for="item in resourceLinks"
              :key="item.to"
              :to="item.to"
              class="vg-resources__tab"
              :class="{ 'is-selected': activeResource === item.to }"
              @pointerenter="hoverResource(item.to, $event)"
              @focus="selectResource(item.to)"
              @click="close"
            >
              <span>{{ item.label }}</span>
              <small>{{ item.description }}</small>
              <Icon name="arrow" :size="16" />
            </RouterLink>
          </nav>

          <div class="vg-resources__cards">
            <RouterLink
              :to="selectedResource.to"
              class="vg-resources__editorial"
              @click="close"
            >
              <div class="vg-resources__lines" aria-hidden="true">
                <svg viewBox="0 0 340 480" preserveAspectRatio="xMidYMid slice" fill="none">
                  <path v-for="n in 12" :key="n" :transform="`translate(${(n - 7) * 24}, 0)`" d="M 185 -90 C 370 100 -110 205 90 315 S 350 455 230 570" stroke="currentColor" stroke-width="1" />
                </svg>
              </div>
              <div :key="selectedResource.to" class="vg-resources__copy">
                <span class="vg-resources__symbol"><Icon :name="selectedResource.icon" :size="25" /></span>
                <strong>{{ selectedResource.label }}</strong>
                <p>{{ selectedResource.description }}</p>
                <span class="vg-resources__action">Explore <Icon name="arrow" :size="18" /></span>
              </div>
            </RouterLink>

            <RouterLink :to="resourcePromo.to" class="vg-mega__promo vg-resources__photo" @click="close">
              <img :src="resourcePromo.image" alt="" />
              <div class="vg-mega__promo-copy">
                <span class="vg-mega__eyebrow">{{ resourcePromo.tag }}</span>
                <strong>{{ resourcePromo.title }}</strong>
                <span class="vg-mega__promo-action">Explore <span><Icon name="arrow" :size="20" /></span></span>
              </div>
            </RouterLink>
          </div>
        </section>

        <div v-if="mobile" class="vg-header__mobile-actions">
          <RouterLink to="/login" class="vg-header__login" @click="close">Login</RouterLink>
          <RouterLink to="/free-trial" class="vg-header__cta" @click="close">Start Free Trial <Icon name="up" :size="16" /></RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
