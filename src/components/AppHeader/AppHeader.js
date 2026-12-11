import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { products, resources, productPath } from '../../data/content.js';
import heroPhoto from '../../assets/HomePage/HeroSection/hero-showroom.webp';
import carDealerImage from '../../assets/header/CarDealer.avif';
import multiVendorImage from '../../assets/header/MultiVendor.avif';
import sparePartsImage from '../../assets/header/SpareParts.avif';
import resourcesImage from '../../assets/header/FrontGrille.avif';

// Resolve existing local images regardless of their file extension.
const photos = import.meta.glob(
  '../../assets/HomePage/PhoneShowcase/*.{webp,jpg,jpeg,png,avif,WEBP,JPG,JPEG,PNG,AVIF}',
  { eager: true, query: '?url', import: 'default' }
);

function photo(stem) {
  const key = Object.keys(photos).find(path =>
    path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === stem.toLowerCase()
  );
  return key ? photos[key] : heroPhoto;
}

export const productPhotos = {
  car: carDealerImage,
  market: multiVendorImage,
  parts: sparePartsImage,
};

// Navigation: Veyogo Complete Sitemap and Page Content, printed page 8.
// Pricing and Resellers are direct links, not dropdowns.
export const navItems = [
  { key: 'products', label: 'Products', dropdown: true },
  { key: 'resell', label: 'Re-sell Hub', to: '/japan-car-auction' },
  { key: 'pricing', label: 'Pricing', to: '/pricing' },
  { key: 'resellers', label: 'Resellers', to: '/reseller-program' },
  { key: 'resources', label: 'Resources', dropdown: true },
];

// Each product has exactly the three navigation links listed in the PDF.
// The photo card links to the product overview and uses existing page copy.
export const productTabs = products.map(p => ({
  id: p.id,
  label: p.name,
  links: [
    { label: 'Features', to: productPath(p, p.featureSlug), icon: 'grid' },
    { label: 'Solutions', to: productPath(p, 'solutions'), icon: 'users' },
    { label: 'Customers', to: productPath(p, 'customers'), icon: 'chat' },
  ],
  promo: {
    tag: p.name,
    title: p.title,
    description: p.home,
    to: p.slug,
    image: productPhotos[p.id] || heroPhoto,
  },
}));

const resourceIcons = { '/blog': 'file', '/guides': 'file', '/help': 'chat', '/faqs': 'chat', '/compare': 'chart' };
const resourcePaths = ['/blog', '/guides', '/help', '/faqs', '/compare'];
export const resourceLinks = resourcePaths.map(path => {
  const item = resources.find(r => r[1] === path);
  return { label: item[0], to: item[1], description: item[2], icon: resourceIcons[path] };
});

export const resourcePromo = {
  tag: 'Resources',
  title: 'Guides and answers for automotive sellers',
  to: '/resources',
  image: resourcesImage,
};

const menus = { products: productTabs };

export function useAppHeader() {
  const route = useRoute();
  const header = ref(null);
  const open = ref('');
  const mobile = ref(false);
  const activeTab = ref('');
  const pastHero = ref(false); // true once the hero card has scrolled out from under the header
  const activeResource = ref(resourceLinks[0].to);
  const selectedResource = computed(() =>
    resourceLinks.find(item => item.to === activeResource.value) || resourceLinks[0]
  );
  const tabs = computed(() => menus[open.value] || []);
  const selected = computed(() => tabs.value.find(t => t.id === activeTab.value) || tabs.value[0]);
  const expanded = computed(() => Boolean(open.value || mobile.value));
  let desktop;
  let lastTrigger;
  function closeMenu() { open.value = ''; activeTab.value = ''; }
  function close() { closeMenu(); mobile.value = false; }
  function toggle(key, event) {
    if (open.value === key) { closeMenu(); return; }
    lastTrigger = event?.currentTarget;
    open.value = key;
    if (key === 'resources') activeResource.value = resourceLinks[0].to;
    activeTab.value = menus[key]?.[0]?.id || '';
  }
  function selectResource(to) { activeResource.value = to; }
  function hoverResource(to, event) {
    if (event.pointerType === 'mouse') selectResource(to);
  }
  function selectTab(id) { activeTab.value = id; }
  function hoverTab(id, event) { if (event.pointerType === 'mouse') selectTab(id); }
  function toggleMobile(event) {
    if (mobile.value) close();
    else { lastTrigger = event?.currentTarget; closeMenu(); mobile.value = true; }
  }
  function outside(event) { if (!header.value?.contains(event.target)) close(); }
  function escape(event) {
    if (event.key !== 'Escape' || !expanded.value) return;
    event.preventDefault();
    const wasMobile = mobile.value;
    close();
    nextTick(() => (wasMobile ? header.value?.querySelector('.vg-header__toggle') : lastTrigger)?.focus());
  }
  function onResize() { close(); }

  // Home page: the pill is transparent over the hero card and white after it.
  function checkHero() {
    const hero = document.querySelector('.hr-card');
    // Not on the home page (or no hero): behave as "past hero", so the pill is white
    if (route.path !== '/' || !hero) { pastHero.value = true; return; }
    pastHero.value = hero.getBoundingClientRect().bottom <= 80;
  }

  watch(() => route.fullPath, () => { close(); nextTick(checkHero); });
  onMounted(() => {
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    desktop = window.matchMedia('(min-width: 1001px)');
    desktop.addEventListener('change', onResize);
    window.addEventListener('scroll', checkHero, { passive: true });
    window.addEventListener('resize', checkHero);
    nextTick(checkHero);
  });
  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', outside);
    document.removeEventListener('keydown', escape);
    desktop?.removeEventListener('change', onResize);
    window.removeEventListener('scroll', checkHero);
    window.removeEventListener('resize', checkHero);
  });
  return { route, header, open, mobile, tabs, selected, activeTab, expanded, close, toggle, selectTab, hoverTab, toggleMobile,
    activeResource, selectedResource, selectResource, hoverResource, pastHero };
}