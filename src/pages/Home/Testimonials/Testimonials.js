import {
    ref,
    computed,
    nextTick,
    onMounted,
    onBeforeUnmount
} from 'vue';

// Loads whatever images exist in src/assets/HomePage/Testimonials.
// A missing image is skipped (a letter or gradient is used instead), so the build never breaks.
// Expected names: avatar1 ... avatar3, card1 ... card6 (jpg, jpeg, png, webp, avif or svg).
const images = import.meta.glob(
    '/src/assets/HomePage/Testimonials/*.{jpg,jpeg,png,webp,avif,svg,JPG,JPEG,PNG,WEBP,AVIF,SVG}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

// Finds an image regardless of filename capitalization
const pick = (name) => {
    const key = Object.keys(images).find((path) => {
        const fileName = path
            .split('/')
            .pop()
            .replace(/\.[^.]+$/, '')
            .toLowerCase();

        return fileName === name.toLowerCase();
    });

    if (!key && import.meta.env.DEV) {
        console.warn(`[Testimonials] Image not found: ${name}`);
    }

    return key ? images[key] : '';
};

export const testimonialsContent = {
    tag: 'Our customers',

    title: 'What businesses are achieving with Veyogo',

    trust: {
        label: 'Dealers already selling with Veyogo',

        counts: [1, 2, 3, 4],

        visible: 3,

        avatars: [
            { name: 'Autosale', letter: 'A', image: pick('avatar1') },
            { name: 'Nikoba Global', letter: 'N', image: pick('avatar2') },
            { name: 'JPNAUTO', letter: 'J', image: pick('avatar3') },
            { name: 'Machi Impex', letter: 'M', image: pick('avatar1') }
        ],

        stars: 5
    },

    cards: [
        {
            name: 'Car Dealership',
            role: 'Car Dealer Website',
            text: 'Every buyer conversation\nin one clear thread',
            tone: 'sky',
            image: pick('card1')
        },
        {
            name: 'Used Car Seller',
            role: 'Car Dealer Website',
            text: 'Detailed listings with condition,\nmileage, images and FAQs',
            tone: 'warm',
            image: pick('card2')
        },
        {
            name: 'Auto Broker',
            role: 'Car Dealer Website',
            stat: 'In minutes',
            text: 'Send a professional quotation',
            tone: 'rust',
            image: pick('card3')
        },
        {
            name: 'Importer & Exporter',
            role: 'Car Dealer Website',
            text: 'Reach buyers in every\ncountry you ship to',
            tone: 'night',
            image: pick('card4')
        },
        {
            name: 'Marketplace Owner',
            role: 'Multi-Vendor Website',
            text: 'Launched a vehicle marketplace\nwithout building one',
            tone: 'sky',
            image: pick('card5')
        },
        {
            name: 'Motorcycle Parts Seller',
            role: 'Spare Parts Website',
            stat: '3 steps',
            text: 'Make, model, year, then only\nthe parts that fit',
            tone: 'rust',
            image: pick('card6')
        }
    ]
};

const STEP_MS = 2200;   // time between avatar steps
const SLIDE_MS = 700;   // must match the strip transition in the CSS

export function useTestimonials() {
    const t = testimonialsContent.trust;

    const root = ref(null);
    const tick = ref(0);
    const shift = ref(0);
    const animate = ref(true);

    const n = t.avatars.length;

    // Marquee: cards are rendered twice and moved by half their width
    const cards = [...testimonialsContent.cards, ...testimonialsContent.cards];

    // Avatar strip: the first `visible` faces are repeated at the end,
    // so jumping back to 0 after `n` steps looks seamless
    const faces = [...t.avatars, ...t.avatars.slice(0, t.visible)];

    // Count goes up and back down: 1 2 3 4 3 2
    const sequence = [...t.counts, ...t.counts.slice(1, -1).reverse()];

    const count = computed(() => sequence[tick.value % sequence.length]);
    const digits = computed(() => String(count.value).split('').map(Number));

    let timer = 0;
    let resetTimer = 0;
    let observer;
    let inView = false;

    // Jump back to the start without animating.
    // Driven by a timer instead of `transitionend`, which can be missed
    // (hidden tab, cancelled transition) and would leave the strip empty.
    const resetStrip = () => {
        animate.value = false;
        shift.value = 0;

        nextTick(() => {
            // Two frames, so the browser applies the jump before transitions come back
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    animate.value = true;
                });
            });
        });
    };

    const step = () => {
        tick.value++;
        shift.value++;

        if (shift.value >= n) {
            clearTimeout(resetTimer);
            resetTimer = window.setTimeout(resetStrip, SLIDE_MS + 80);
        }
    };

    const start = () => {
        if (!timer) timer = window.setInterval(step, STEP_MS);
    };

    const stop = () => {
        clearInterval(timer);
        timer = 0;
    };

    // Pause while the tab is in the background
    const onVisibility = () => {
        if (document.hidden) stop();
        else if (inView) start();
    };

    onMounted(() => {
        if (!root.value) return;

        // Reduced motion: no timer, no animation
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;

            if (inView && !document.hidden) start();
            else stop();
        });

        observer.observe(root.value);
        document.addEventListener('visibilitychange', onVisibility);
    });

    onBeforeUnmount(() => {
        stop();
        clearTimeout(resetTimer);
        observer?.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
    });

    return {
        root,
        cards,
        count: testimonialsContent.cards.length,
        faces,
        shift,
        animate,
        digits
    };
}