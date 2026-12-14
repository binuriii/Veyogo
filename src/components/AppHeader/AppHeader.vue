<script setup>
import { RouterLink } from 'vue-router';
import Icon from '../Icon/Icon.vue';
import logo from '../../assets/header/veyogo-logo.png';
import { navItems, resourceLinks, resourcePromo, useAppHeader } from './AppHeader.js';
import './AppHeader.css';

const { route, header, dropdown, open, mobile, tabs, selected, activeTab, expanded, curtainH,
  close, toggle, selectTab, hoverTab, toggleMobile,
  activeResource, selectedResource, selectResource, hoverResource, pastHero,
  hoverOpen, holdOpen, hoverClose, measureCurtain } = useAppHeader();
</script>

<template>
  <header
    ref="header"
    class="site-header vg-header"
    :class="{
      'site-header--editorial': route.path === '/',
      'is-expanded': expanded,
      'is-past-hero': pastHero,
      'is-mega': !!open && !mobile
    }"
    @pointerleave="hoverClose"
  >
    <Transition name="vg-veil">
      <div
        v-if="expanded"
        class="vg-header__veil"
        :class="{ 'is-curtain': !!open && !mobile }"
        :style="!!open && !mobile && curtainH ? { height: curtainH + 'px' } : null"
        aria-hidden="true"
        @click="close"
        @pointerenter="open && !mobile ? holdOpen() : hoverClose($event)"
      ></div>
    </Transition>

    <div class="vg-header__bar">
      <RouterLink to="/" class="vg-header__brand" aria-label="Veyogo home" @click="close">
        <img :src="logo" alt="Veyogo" />
      </RouterLink>

      <nav class="vg-header__nav" aria-label="Main navigation">
        <template v-for="item in navItems" :key="item.key">
          <button
            v-if="item.dropdown"
            type="button"
            class="vg-header__nav-link"
            :class="{ 'is-active': open === item.key }"
            :aria-expanded="open === item.key"
            :aria-controls="open === item.key ? 'vg-mega-panel' : undefined"
            @pointerenter="hoverOpen(item.key, $event)"
            @click="toggle(item.key, $event)"
          >
            {{ item.label }} <Icon name="chevron" :size="15" />
          </button>
          <RouterLink
            v-else
            class="vg-header__nav-link"
            :to="item.to"
            @pointerenter="hoverClose"
            @click="close"
          >{{ item.label }}</RouterLink>
        </template>
      </nav>

      <div class="vg-header__actions">
        <RouterLink to="/login" class="vg-header__login" @click="close">Login</RouterLink>
        <RouterLink to="/free-trial" class="vg-header__cta" @click="close">Start Free Trial</RouterLink>
      </div>

      <button type="button" class="vg-header__toggle" :aria-expanded="mobile" aria-controls="vg-mobile-nav" :aria-label="mobile ? 'Close navigation' : 'Open navigation'" @click="toggleMobile">
        <Icon :name="mobile ? 'close' : 'menu'" :size="25" />
      </button>
    </div>

    <Transition name="vg-panel" @after-enter="measureCurtain">
      <div
        v-if="open || mobile"
        ref="dropdown"
        class="vg-header__dropdown"
        :class="[`is-${open || 'mobile'}`, { 'is-mobile-open': mobile }]"
        @pointerenter="holdOpen"
      >
        <nav v-if="mobile" id="vg-mobile-nav" class="vg-header__mobile-nav" aria-label="Mobile navigation">
          <template v-for="item in navItems" :key="item.key">
            <button v-if="item.dropdown" type="button" class="vg-header__mobile-link" :class="{ 'is-active': open === item.key }" :aria-expanded="open === item.key" @click="toggle(item.key, $event)">{{ item.label }} <Icon name="chevron" :size="17" /></button>
            <RouterLink v-else :to="item.to" class="vg-header__mobile-link" @click="close">{{ item.label }} <Icon name="arrow" :size="17" /></RouterLink>
          </template>
        </nav>

        <!-- Products -->
        <section v-if="open === 'products' && selected" id="vg-mega-panel" class="vg-mega vg-mega--showcase" aria-label="Products navigation">
          <div class="vg-showcase__col vg-showcase__col--titles">
            <p class="vg-showcase__label">Our products</p>
            <ul class="vg-showcase__titles">
              <li v-for="(tab, i) in tabs" :key="tab.id" :style="{ '--i': i }">
                <button
                  type="button"
                  class="vg-showcase__title"
                  :class="{ 'is-active': activeTab === tab.id }"
                  :aria-pressed="activeTab === tab.id"
                  @pointerenter="hoverTab(tab.id, $event)"
                  @focus="selectTab(tab.id)"
                  @click="selectTab(tab.id)"
                >{{ tab.label }}</button>
              </li>
            </ul>
          </div>

          <div :key="selected.id" class="vg-showcase__col vg-showcase__col--links">
            <p class="vg-showcase__label">Explore</p>
            <h3 class="vg-showcase__heading">{{ selected.label }}</h3>
            <ul class="vg-showcase__links">
              <li v-for="(item, i) in selected.links" :key="item.to" :style="{ '--i': i + 1 }">
                <RouterLink :to="item.to" class="vg-showcase__link" @click="close">
                  <Icon :name="item.icon" :size="20" />
                  <span>{{ item.label }}</span>
                </RouterLink>
              </li>
              <li :style="{ '--i': selected.links.length + 1 }">
                <RouterLink :to="selected.promo.to" class="vg-showcase__link vg-showcase__link--all" @click="close">
                  <Icon name="arrow" :size="18" />
                  <span>Product overview</span>
                </RouterLink>
              </li>
            </ul>
          </div>

          <RouterLink :key="selected.id + '-promo'" :to="selected.promo.to" class="vg-mega__promo vg-showcase__promo" @click="close">
            <img :src="selected.promo.image" alt="" />
            <div class="vg-mega__promo-copy">
              <span class="vg-mega__eyebrow">{{ selected.promo.tag }}</span>
              <strong>{{ selected.promo.title }}</strong>
              <p>{{ selected.promo.description }}</p>
              <span class="vg-mega__promo-action">Explore <span><Icon name="arrow" :size="20" /></span></span>
            </div>
          </RouterLink>
        </section>

        <!-- Resources -->
        <section v-else-if="open === 'resources'" id="vg-mega-panel" class="vg-mega vg-mega--showcase" aria-label="Resources navigation">
          <div class="vg-showcase__col vg-showcase__col--titles">
            <p class="vg-showcase__label">Resources</p>
            <ul class="vg-showcase__titles vg-showcase__titles--compact">
              <li v-for="(item, i) in resourceLinks" :key="item.to" :style="{ '--i': i }">
                <RouterLink
                  :to="item.to"
                  class="vg-showcase__title"
                  :class="{ 'is-active': activeResource === item.to }"
                  @pointerenter="hoverResource(item.to, $event)"
                  @focus="selectResource(item.to)"
                  @click="close"
                >{{ item.label }}</RouterLink>
              </li>
            </ul>
          </div>

          <div :key="selectedResource.to" class="vg-showcase__col vg-showcase__col--links">
            <p class="vg-showcase__label">Overview</p>
            <h3 class="vg-showcase__heading">{{ selectedResource.label }}</h3>
            <p class="vg-showcase__text">{{ selectedResource.description }}</p>
            <ul class="vg-showcase__links">
              <li :style="{ '--i': 2 }">
                <RouterLink :to="selectedResource.to" class="vg-showcase__link vg-showcase__link--all" @click="close">
                  <Icon name="arrow" :size="18" />
                  <span>Open {{ selectedResource.label }}</span>
                </RouterLink>
              </li>
            </ul>
          </div>

          <RouterLink :to="resourcePromo.to" class="vg-mega__promo vg-showcase__promo" @click="close">
            <img :src="resourcePromo.image" alt="" />
            <div class="vg-mega__promo-copy">
              <span class="vg-mega__eyebrow">{{ resourcePromo.tag }}</span>
              <strong>{{ resourcePromo.title }}</strong>
              <p>{{ resourcePromo.description }}</p>
              <span class="vg-mega__promo-action">Explore <span><Icon name="arrow" :size="20" /></span></span>
            </div>
          </RouterLink>
        </section>

        <div v-if="mobile" class="vg-header__mobile-actions">
          <RouterLink to="/login" class="vg-header__login" @click="close">Login</RouterLink>
          <RouterLink to="/free-trial" class="vg-header__cta" @click="close">Start Free Trial</RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>