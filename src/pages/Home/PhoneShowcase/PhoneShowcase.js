import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import logo from '../../../assets/header/veyogo-logo.png';
import heroPhoto from '../../../assets/HomePage/HeroSection/hero-showroom.webp';
import heroVehicle from '../../../assets/HomePage/HeroSection/hero-vehicle-layer.webp';

const localPhotos = import.meta.glob(
  '../../../assets/HomePage/PhoneShowcase/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
);

function findPhoto(stem, preferredExtension) {
  const keys = Object.keys(localPhotos);
  const preferred = `${stem}.${preferredExtension}`.toLowerCase();
  const key = keys.find((path) => path.split('/').pop().toLowerCase() === preferred)
    || keys.find((path) => path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === stem.toLowerCase());
  return key ? localPhotos[key] : heroPhoto;
}

const showroom = findPhoto('Showroom', 'png');
const frontGrille = findPhoto('FrontGrille', 'jpeg');
const alloyWheel = findPhoto('AlloyWheel', 'jpeg');
const interior = findPhoto('Interior', 'jpg');
const sideProfile = findPhoto('SideProfile', 'webp');
const headlights = findPhoto('Headlights', 'jpg');
const dealerTeam = findPhoto('DealerTeam', 'avif');
const buyerMeeting = findPhoto('BuyerMeeting', 'jpeg');

const siteImages = {
  dealer: 'https://images.unsplash.com/photo-1794208709613-1750c1a0483e?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  auction: 'https://images.unsplash.com/photo-1493020258366-be3ead1b3027?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  website: 'https://images.unsplash.com/photo-1794208709907-d34f3540d076?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  dashboard: 'https://images.unsplash.com/photo-1670727229851-79aee0a1d1a9?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
};

export function useLocalPhoto(event, fallback) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = fallback;
}

export const showcaseContent = {
  title: 'Built for automotive businesses.',
  audiences: ['Car dealers', 'Marketplace owners', 'Spare parts sellers', 'Auto brokers'],
  description: `Manage your stock, connect with buyers and grow your sales.
Everything your automotive business needs, all in one place.`,
  primary: { label: 'Start Free Trial', to: '/free-trial' },
  secondary: { label: 'Book a Demo', to: '/book-a-demo' },
};

export const photo = (image, fallback = image) => ({ type: 'photo', image, fallback });
export const feature = (label, icon, tone) => ({ type: 'feature', label, icon, tone });

export const cardRows = [
  [
    photo(siteImages.dealer, dealerTeam),
    feature('Vehicle inventory', 'car', 'orange'),
    photo(showroom),
    feature('Test-drive booking', 'calendar', 'indigo'),
    photo(siteImages.auction, buyerMeeting),
    feature('Buyer inquiries', 'chat', 'cyan'),
    photo(frontGrille),
    feature('Sales analytics', 'chart', 'green'),
    photo(siteImages.dashboard, interior),
    feature('Lead management', 'users', 'pink'),
    photo(sideProfile),
    feature('Re-sell Hub', 'globe', 'violet'),
  ],
  [
    photo(buyerMeeting),
    feature('Parts catalogue', 'parts', 'red'),
    photo(alloyWheel),
    feature('Your own website', 'layout', 'violet'),
    photo(siteImages.website, dealerTeam),
    feature('Quotation builder', 'file', 'blue'),
    photo(headlights),
    feature('Multi-country selling', 'globe', 'pink'),
    photo(interior),
    feature('Theme customizer', 'layout', 'cyan'),
    photo(dealerTeam),
    feature('Customer chat', 'chat', 'green'),
  ],
];

export const mobileSite = { logo };

export const heroSlides = [
  {
    name: 'Car Dealer Website',
    title: 'Launch your own automotive website in days.',
    description: 'Manage your stock, connect with buyers and grow your sales. All in one place.',
    image: heroPhoto,
    vehicle: heroVehicle,
    tone: 'dealer',
    variant: 'hero',
  },
  {
    name: 'Multi-Vendor Car Dealer Website',
    title: 'Your marketplace. Every dealer.',
    description: 'Bring dealers and buyers together in one online marketplace.',
    tone: 'marketplace',
    variant: 'clean-grid',
    image: frontGrille,
    imageAlt: 'Premium automotive front grille',
    features: [
      { icon: 'layout', title: 'Dealer storefronts', description: 'A website for every seller.' },
      { icon: 'car', title: 'Vehicle listings', description: 'Manage stock in one place.' },
      { icon: 'chat', title: 'Buyer inquiries', description: 'Connect buyers with dealers.' },
    ],
  },
  {
    name: 'Spare Parts Website',
    title: 'The right part. Every time.',
    description: 'Showcase your parts and help buyers find the right fit.',
    tone: 'parts',
    variant: 'clean-feature',
    image: headlights,
    imageAlt: 'Automotive parts and vehicle details',
  },
];

export const heroInterval = 7000;

export function usePhoneShowcase() {
  const section = ref(null);
  const phoneViewport = ref(null);
  const inView = ref(false);
  const paused = ref(false);
  const reduced = ref(false);
  const pageVisible = ref(true);
  const activeIndex = ref(0);
  const playing = computed(() => inView.value && !paused.value && !reduced.value && pageVisible.value);
  let observer;
  let motion;
  let timer;

  function stopTimer() {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = undefined;
  }

  function scheduleSlide() {
    stopTimer();
    if (!playing.value) return;
    timer = window.setTimeout(() => {
      activeIndex.value = (activeIndex.value + 1) % heroSlides.length;
      scheduleSlide();
    }, heroInterval);
  }

  function selectSlide(index) {
    if (index < 0 || index >= heroSlides.length) return;
    activeIndex.value = index;
    scheduleSlide();
  }

  function togglePause() {
    paused.value = !paused.value;
  }

  function handleMotionChange(event) {
    reduced.value = event.matches;
  }

  function handleVisibility() {
    pageVisible.value = !document.hidden;
  }

  watch(playing, scheduleSlide);

  onMounted(() => {
    motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced.value = motion.matches;
    motion.addEventListener?.('change', handleMotionChange);
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);

    if ('IntersectionObserver' in window && phoneViewport.value) {
      observer = new IntersectionObserver(([entry]) => {
        inView.value = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      }, { threshold: [0, 0.15] });
      observer.observe(phoneViewport.value);
    } else {
      inView.value = true;
    }
  });

  onBeforeUnmount(() => {
    stopTimer();
    observer?.disconnect();
    motion?.removeEventListener?.('change', handleMotionChange);
    document.removeEventListener('visibilitychange', handleVisibility);
  });

  return { section, phoneViewport, activeIndex, playing, paused, reduced, selectSlide, togglePause };
}