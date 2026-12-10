import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

import showroom from '../../../assets/HomePage/PhoneShowcase/Showroom.png';
import frontGrille from '../../../assets/HomePage/PhoneShowcase/FrontGrille.jpeg';
import alloyWheel from '../../../assets/HomePage/PhoneShowcase/AlloyWheel.jpeg';
import interior from '../../../assets/HomePage/PhoneShowcase/Interior.jpg';
import sideProfile from '../../../assets/HomePage/PhoneShowcase/SideProfile.webp';
import headlights from '../../../assets/HomePage/PhoneShowcase/Headlights.jpg';
import dealerTeam from '../../../assets/HomePage/PhoneShowcase/DealerTeam.avif';
import buyerMeeting from '../../../assets/HomePage/PhoneShowcase/BuyerMeeting.jpeg';

// Public images published on Veyogo's website. Each has a bundled fallback.
const siteImages = {
  dealer: 'https://veyogo.com/wp-content/uploads/2025/07/freepik__a-professional-digital-scene-showing-a-confident-m__44301-1-e1753699684515.webp',
  auction: 'https://veyogo.com/wp-content/uploads/2025/07/freepik_br_3855841e-7304-4434-9b0e-fa271c8cebb2.webp',
  website: 'https://veyogo.com/wp-content/uploads/2025/07/freepik_br_8f9b6330-7833-4769-8a6b-d90156581ff0.webp',
  dashboard: 'https://veyogo.com/wp-content/uploads/2025/06/ChatGPT-Image-Jun-30-2025-04_02_10-PM-1024x683.webp',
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
  description: 'Manage your stock, connect with buyers and grow your sales.\
Everything your automotive business needs, all in one place.',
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

// Illustrative values only; these are not actual Veyogo customer results.
export const dashboardViews = [
  {
    title: 'Weekly Overview', subtitle: 'Your automotive business at a glance',
    chartLabel: 'views this week', chartValue: '1,248', chartPeriod: 'Last week',
    points: [36, 78, 85, 62, 67, 48, 36, 77, 69, 74, 48, 44, 46, 28],
    stats: [{ value: '24', label: 'Active listings' }, { value: '08', label: 'New inquiries' }],
    update: { title: 'New vehicle inquiry', description: 'A buyer has asked about a listing.', icon: 'chat' },
  },
  {
    title: 'Lead Overview', subtitle: 'Stay on top of buyer conversations',
    chartLabel: 'inquiries this week', chartValue: '36', chartPeriod: 'Last week',
    points: [25, 45, 38, 67, 56, 81, 58, 86, 67, 74, 92],
    stats: [{ value: '12', label: 'Open leads' }, { value: '05', label: 'Test drives' }],
    update: { title: 'Test-drive request', description: 'A buyer is ready to visit your showroom.', icon: 'calendar' },
  },
  {
    title: 'Stock Overview', subtitle: 'Keep your vehicle listings organized',
    chartLabel: 'active listings', chartValue: '24', chartPeriod: 'Last week',
    points: [48, 61, 44, 70, 60, 52, 78, 67, 83, 69, 87],
    stats: [{ value: '18', label: 'Available' }, { value: '06', label: 'Reserved' }],
    update: { title: 'Vehicle listing updated', description: 'Your latest stock details are ready.', icon: 'car' },
  },
];

export const quickTools = [
  { title: 'Inventory', description: 'Manage your stock', badge: '24 vehicles', tone: 'green' },
  { title: 'Buyer leads', description: 'Connect with buyers', badge: '8 inquiries', tone: 'indigo' },
  { title: 'Quotations', description: 'Create an offer', badge: '3 quotes', tone: 'violet' },
  { title: 'Test drives', description: 'Plan a visit', badge: '5 bookings', tone: 'orange' },
];

export const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// Smooth cubic interpolation for the live SVG chart.
export function makeChartPath(points) {
  const coords = points.map((value, index) => [
    12 + index * (276 / (points.length - 1)),
    126 - value * 1.12,
  ]);
  return coords.reduce((path, [x, y], index) => {
    if (index === 0) return `M ${x} ${y}`;
    const [px, py] = coords[index - 1];
    const mid = (px + x) / 2;
    return `${path} C ${mid} ${py}, ${mid} ${y}, ${x} ${y}`;
  }, '');
}

export function usePhoneShowcase() {
  const section = ref(null);
  const activeIndex = ref(0);
  const toolIndex = ref(0);
  const visibleTools = computed(() => quickTools.map((_, i) => quickTools[(toolIndex.value + i) % quickTools.length]));
  function moveTools(direction) {
    toolIndex.value = (toolIndex.value + direction + quickTools.length) % quickTools.length;
  }
  const inView = ref(false);
  const paused = ref(false);
  const reduced = ref(false);
  const dashboard = computed(() => dashboardViews[activeIndex.value]);
  const chartPath = computed(() => makeChartPath(dashboard.value.points));
  const chartDot = computed(() => {
    const points = dashboard.value.points;
    const index = Math.floor(points.length / 3);
    return { x: 12 + index * (276 / (points.length - 1)), y: 126 - points[index] * 1.12 };
  });
  const areaPath = computed(() => `${chartPath.value} L 288 132 L 12 132 Z`);
  const playing = computed(() => inView.value && !paused.value && !reduced.value);
  let observer;
  let timer;
  let motion;

  function nextView() {
    activeIndex.value = (activeIndex.value + 1) % dashboardViews.length;
  }

  function selectView(index) {
    activeIndex.value = index;
  }

  function togglePause() {
    paused.value = !paused.value;
  }

  function handleMotionChange(event) {
    reduced.value = event.matches;
  }

  onMounted(() => {
    motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced.value = motion.matches;
    motion.addEventListener?.('change', handleMotionChange);

    if ('IntersectionObserver' in window && section.value) {
      observer = new IntersectionObserver(([entry]) => {
        inView.value = entry.isIntersecting;
      }, { threshold: 0.08 });
      observer.observe(section.value);
    } else {
      inView.value = true;
    }

    timer = window.setInterval(() => {
      if (playing.value && !document.hidden) nextView();
    }, 6000);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    window.clearInterval(timer);
    motion?.removeEventListener?.('change', handleMotionChange);
  });

  return { section, activeIndex, dashboard, chartPath, chartDot, areaPath, visibleTools, moveTools, playing, paused, reduced, nextView, selectView, togglePause };
}
