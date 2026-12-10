import {
    ref,
    computed,
    onMounted,
    onBeforeUnmount,
    nextTick
} from 'vue';

// Load local images
const images = import.meta.glob(
    '/src/assets/HomePage/Testimonials/*.{jpg,jpeg,png,webp,avif,svg,JPG,JPEG,PNG,WEBP,AVIF,SVG}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

// Find images regardless of filename capitalization
const pick = (name) => {
    const key = Object.keys(images).find((path) => {
        const fileName = path
            .split('/')
            .pop()
            .replace(/\.[^.]+$/, '')
            .toLowerCase();

        return fileName === name.toLowerCase();
    });

    if (!key) {
        console.warn(`[Testimonials] Image not found: ${name}`);
    }

    return key ? images[key] : '';
};

console.log('[Testimonials] Loaded images:', images);

// Testimonials content
export const testimonialsContent = {
    tag: 'Our customers',
    
    title: 'What businesses are achieving with Veyogo',

    trust: {
        label: 'Dealers already selling with Veyogo',

        counts: [1, 2, 3, 4],

        visible: 3,

        avatars: [
            {
                name: 'Autosale',
                letter: 'A',
                image: pick('avatar1')
            },
            {
                name: 'Nikoba Global',
                letter: 'N',
                image: pick('avatar2')
            },
            {
                name: 'JPNAUTO',
                letter: 'J',
                image: pick('avatar3')
            },
            {
                name: 'Machi Impex',
                letter: 'M',
                image: pick('avatar1')
            }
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

export function useTestimonials() {
    const t = testimonialsContent.trust;

    const root = ref(null);
    const tick = ref(0);
    const shift = ref(0);
    const animate = ref(true);

    const n = t.avatars.length;

    // Seamless card scrolling
    const cards = [
        ...testimonialsContent.cards,
        ...testimonialsContent.cards
    ];

    // Repeated avatars for seamless animation
    const faces = [
        ...t.avatars,
        ...t.avatars.slice(0, t.visible)
    ];

    // Animated count
    const sequence = [
        ...t.counts,
        ...t.counts.slice(1, -1).reverse()
    ];

    const count = computed(() =>
        sequence[tick.value % sequence.length]
    );

    const digits = computed(() =>
        String(count.value).split('').map(Number)
    );

    let timer = 0;
    let observer;

    const step = () => {
        tick.value++;
        shift.value++;
    };

    const onSlideEnd = async () => {
        if (shift.value < n) return;

        animate.value = false;
        shift.value = 0;

        await nextTick();

        requestAnimationFrame(() => {
            animate.value = true;
        });
    };

    const start = () => {
        if (!timer) {
            timer = window.setInterval(step, 2200);
        }
    };

    const stop = () => {
        clearInterval(timer);
        timer = 0;
    };

    onMounted(() => {
        if (!root.value) return;

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            return;
        }

        observer = new IntersectionObserver(
            ([entry]) => {
                entry.isIntersecting ? start() : stop();
            },
            {
                threshold: 0.2
            }
        );

        observer.observe(root.value);
    });

    onBeforeUnmount(() => {
        stop();
        observer?.disconnect();
    });

    return {
        root,
        cards,
        count: testimonialsContent.cards.length,
        faces,
        shift,
        animate,
        digits,
        onSlideEnd
    };
}