import logo from '../../assets/header/veyogo-logo.png';

export { logo };

/* =========================================
   FOOTER PRODUCTS
========================================= */

export const products = [
    {
        id: 'car',
        name: 'Car Dealer Website',
        slug: '/car-dealer-website'
    },
    {
        id: 'market',
        name: 'Multi-Vendor Car Dealer Website',
        slug: '/multi-vendor-car-dealer-website'
    },
    {
        id: 'parts',
        name: 'Spare Parts Website',
        slug: '/spare-parts-website'
    }
];

/* =========================================
   FOOTER SOLUTIONS
========================================= */

export const solutions = {
    car: [
        {
            name: 'Car Dealerships',
            slug: 'car-dealership-website'
        },
        {
            name: 'Used Car Dealers',
            slug: 'used-car-dealer-website'
        },
        {
            name: 'Auto Brokers',
            slug: 'auto-broker-website'
        },
        {
            name: 'Vehicle Importers & Exporters',
            slug: 'vehicle-importer-exporter-website'
        }
    ]
};

/* =========================================
   FOOTER RESOURCES
========================================= */

export const resources = [
    [
        'Blog',
        '/blog'
    ],
    [
        'Guides',
        '/guides'
    ],
    [
        'Help centre',
        '/help'
    ],
    [
        'FAQs',
        '/faqs'
    ],
    [
        'Compare',
        '/compare'
    ]
];

/* =========================================
   PRODUCT PATH
========================================= */

export const productPath = (product, slug = '') =>
    product.slug + (slug ? '/' + slug : '');

/* =========================================
   CONTACT DETAILS
========================================= */

export const footerContact = {
    phone: '+94 11 200 0568',
    phoneHref: 'tel:+94112000568',
    email: ''
};

/* =========================================
   SOCIAL LINKS
========================================= */

export const socialLinks = [];


export function createFooterWave(canvas) {
  if (!canvas) return null;
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) return null;
  const footer = canvas.closest('.vg-silk-footer');
  if (!footer) return null;

  const TAU = Math.PI * 2;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  let paused = false;
  let destroyed = false;
  let frame = 0;
  let previous = null;
  let elapsed = 0;
  let lastPaint = -Infinity;
  let width = 0;
  let height = 0;
  let pixels;
  let period = 14000;
  let softness = 1.28;
  let amplitude = 0.17;
  let teal = [18, 59, 72];

  function readSettings() {
    const styles = getComputedStyle(footer);
    const speed = styles.getPropertyValue('--vf-speed').trim();
    const n = parseFloat(speed);
    if (Number.isFinite(n) && n > 0) period = Math.max(1000, n * (speed.endsWith('ms') ? 1 : 1000));
    const soft = parseFloat(styles.getPropertyValue('--vf-wave-softness'));
    const amp = parseFloat(styles.getPropertyValue('--vf-wave-amplitude'));
    if (Number.isFinite(soft)) softness = Math.min(1.4, Math.max(0.08, soft));
    if (Number.isFinite(amp)) amplitude = Math.min(0.65, Math.max(0, amp));
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const sample = probe.getContext('2d');
    if (sample) {
      sample.fillStyle = '#123B48';
      sample.fillStyle = styles.getPropertyValue('--vf-teal').trim() || '#123B48';
      sample.fillRect(0, 0, 1, 1);
      teal = Array.from(sample.getImageData(0, 0, 1, 1).data.slice(0, 3));
    }
  }

  function smoothstep(value) {
    const v = Math.max(0, Math.min(1, value));
    return v * v * (3 - 2 * v);
  }

  function paint() {
    if (!pixels) return;
    const phase = TAU * (elapsed % period) / period;
    const data = pixels.data;
    for (let y = 0; y < height; y++) {
      const v = y / Math.max(1, height - 1);
      const verticalLight = 0.62 + 0.38 * smoothstep(v);
      const bend = amplitude * Math.sin(v * 3.7 + phase * 1.0 + 0.7);
      for (let x = 0; x < width; x++) {
        const u = x / Math.max(1, width - 1);
        const q = u * 0.83 - v * 0.30 + bend
          + 0.055 * Math.sin(u * 5.0 + v * 3.0 - phase);
        const ribbon = Math.cos(TAU * q - phase);
        const broadField = ribbon + (v - 0.52) * 0.34;
        const amount = smoothstep((broadField + 0.42) / softness)
          * verticalLight;
        const i = (y * width + x) * 4;
        data[i] = Math.round(teal[0] * amount);
        data[i + 1] = Math.round(teal[1] * amount);
        data[i + 2] = Math.round(teal[2] * amount);
        data[i + 3] = 255;
      }
    }
    context.putImageData(pixels, 0, 0);
  }

  function resize() {
    const rect = footer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(1, 480 / Math.max(rect.width, rect.height));
    width = Math.max(2, Math.round(rect.width * scale));
    height = Math.max(2, Math.round(rect.height * scale));
    canvas.width = width;
    canvas.height = height;
    pixels = context.createImageData(width, height);
    readSettings();
    paint();
  }

  function tick(now) {
    frame = 0;
    if (destroyed || paused || motion.matches || !visible || document.hidden) return;
    if (previous !== null) elapsed += Math.min(now - previous, 100);
    previous = now;
    if (now - lastPaint >= 1000 / 30) {
      paint();
      lastPaint = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previous = null;
    lastPaint = -Infinity;
    if (!destroyed && !paused && !motion.matches && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  const sizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  const viewObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }) : null;

  resize();
  sizeObserver?.observe(footer);
  viewObserver?.observe(footer);
  if (!sizeObserver) window.addEventListener('resize', resize);
  motion.addEventListener?.('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();

  return {
    setPaused(value) { paused = Boolean(value); sync(); },
    destroy() {
      destroyed = true;
      if (frame) cancelAnimationFrame(frame);
      sizeObserver?.disconnect();
      viewObserver?.disconnect();
      window.removeEventListener('resize', resize);
      motion.removeEventListener?.('change', sync);
      document.removeEventListener('visibilitychange', sync);
    },
  };
}