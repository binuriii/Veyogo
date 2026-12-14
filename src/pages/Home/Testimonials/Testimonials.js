
import {
    ref,
    computed,
    onMounted,
    onBeforeUnmount
} from 'vue';

/* =========================================
   IMAGE IMPORTS
========================================= */

const images = import.meta.glob(
    '/src/assets/HomePage/Testimonials/*.{jpg,jpeg,png,webp,avif,svg,JPG,JPEG,PNG,WEBP,AVIF,SVG}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

/* Find image regardless of filename capitalization */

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
        console.warn(
            `[Testimonials] Image not found: ${name}`
        );
    }

    return key ? images[key] : '';
};

/* =========================================
   SECTION CONTENT
========================================= */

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

    /* =====================================
       TESTIMONIAL CARDS
    ===================================== */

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

/* =========================================
   ANIMATION SETTINGS
========================================= */

const STEP_MS = 2200;
const SLIDE_MS = 700;

/* =========================================
   OPTIMIZED TESTIMONIALS COMPOSABLE
========================================= */

export function useTestimonials() {
    const t = testimonialsContent.trust;

    /* =====================================
       ELEMENT REFERENCES
    ===================================== */

    const root = ref(null);
    const rail = ref(null);
    const trust = ref(null);

    /* =====================================
       ANIMATION STATES
    ===================================== */

    const railVisible = ref(false);
    const trustActive = ref(false);
    const staticMode = ref(false);

    const tick = ref(0);
    const shift = ref(0);
    const animate = ref(true);

    const n = t.avatars.length;

    const count = testimonialsContent.cards.length;

    /* =====================================
       DUPLICATED CARDS FOR SEAMLESS MARQUEE
    ===================================== */

    const cards = [
        ...testimonialsContent.cards,
        ...testimonialsContent.cards
    ];

    /* =====================================
       AVATAR STRIP
    ===================================== */

    const faces = [
        ...t.avatars,
        ...t.avatars.slice(0, t.visible)
    ];

    /* =====================================
       COUNTER SEQUENCE
       1 → 2 → 3 → 4 → 3 → 2
    ===================================== */

    const sequence = [
        ...t.counts,
        ...t.counts.slice(1, -1).reverse()
    ];

    const currentCount = computed(() => {
        return sequence[tick.value % sequence.length];
    });

    const digits = computed(() => {
        return String(currentCount.value)
            .split('')
            .map(Number);
    });

    /* =====================================
       INTERNAL REFERENCES
    ===================================== */

    let timer = null;
    let resetTimer = null;
    let observer = null;
    let motionQuery = null;

    let railInView = false;
    let trustInView = false;

    /* =====================================
       RESET AVATAR STRIP WITHOUT ANIMATION
    ===================================== */

    const resetStrip = () => {
        animate.value = false;
        shift.value = 0;
    };

    /* =====================================
       AVATAR AND COUNTER STEP
    ===================================== */

    const step = () => {
        if (!trustActive.value) return;

        /*
         * Safety check:
         * Prevent shifting beyond the duplicated avatars.
         */

        if (shift.value >= n) {
            clearTimeout(resetTimer);
            resetTimer = null;

            resetStrip();
            return;
        }

        animate.value = true;

        tick.value =
            (tick.value + 1) % sequence.length;

        shift.value += 1;

        /* Reset after reaching the duplicate set */

        if (shift.value >= n) {
            clearTimeout(resetTimer);

            resetTimer = window.setTimeout(() => {
                resetTimer = null;
                resetStrip();
            }, SLIDE_MS + 80);
        }
    };

    /* =====================================
       START TRUST ANIMATIONS
    ===================================== */

    const start = () => {
        if (timer !== null) return;

        if (!trustActive.value) return;

        if (!n || !sequence.length) return;

        timer = window.setInterval(
            step,
            STEP_MS
        );
    };

    /* =====================================
       STOP TRUST ANIMATIONS
    ===================================== */

    const stop = () => {
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }

        if (resetTimer !== null) {
            clearTimeout(resetTimer);
            resetTimer = null;
        }

        /*
         * If paused during the final avatar transition,
         * reset immediately to avoid an empty strip.
         */

        if (shift.value >= n) {
            resetStrip();
        }
    };

    /* =====================================
       CENTRAL ANIMATION CONTROLLER
    ===================================== */

    const updateAnimation = () => {
        const pageVisible = !document.hidden;

        const reducedMotion =
            motionQuery?.matches ?? false;

        const canAnimate =
            pageVisible &&
            !reducedMotion &&
            !staticMode.value;

        /*
         * The marquee and trust animations operate
         * independently.
         */

        railVisible.value =
            canAnimate && railInView;

        trustActive.value =
            canAnimate && trustInView;

        if (trustActive.value) {
            start();
        } else {
            stop();
        }
    };

    /* =====================================
       BROWSER TAB VISIBILITY
    ===================================== */

    const handleVisibility = () => {
        updateAnimation();
    };

    /* =====================================
       REDUCED MOTION CHANGE
    ===================================== */

    const handleMotionChange = () => {
        staticMode.value =
            motionQuery?.matches === true ||
            !('IntersectionObserver' in window);

        updateAnimation();
    };

    /* =====================================
       COMPONENT MOUNT
    ===================================== */

    onMounted(() => {
        if (!root.value) return;

        motionQuery = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        staticMode.value =
            motionQuery.matches ||
            !('IntersectionObserver' in window);

        /* Pause all ongoing animation in hidden tabs */

        document.addEventListener(
            'visibilitychange',
            handleVisibility
        );

        /* Listen for reduced motion preference changes */

        if (motionQuery.addEventListener) {
            motionQuery.addEventListener(
                'change',
                handleMotionChange
            );
        } else if (motionQuery.addListener) {
            motionQuery.addListener(
                handleMotionChange
            );
        }

        /* Manual scrolling fallback */

        if (!('IntersectionObserver' in window)) {
            staticMode.value = true;
            updateAnimation();
            return;
        }

        /* =================================
           ONE OBSERVER — TWO ELEMENTS
        ================================= */

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    /* Image marquee visibility */

                    if (entry.target === rail.value) {
                        railInView =
                            entry.isIntersecting;
                    }

                    /* Trust block visibility */

                    if (entry.target === trust.value) {
                        trustInView =
                            entry.isIntersecting;
                    }
                });

                updateAnimation();
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0
            }
        );

        /* Observe only the animated elements */

        if (rail.value) {
            observer.observe(rail.value);
        }

        if (trust.value) {
            observer.observe(trust.value);
        }

        updateAnimation();
    });

    /* =====================================
       COMPLETE COMPONENT CLEANUP
    ===================================== */

    onBeforeUnmount(() => {
        stop();

        if (observer) {
            observer.disconnect();
            observer = null;
        }

        document.removeEventListener(
            'visibilitychange',
            handleVisibility
        );

        if (motionQuery?.removeEventListener) {
            motionQuery.removeEventListener(
                'change',
                handleMotionChange
            );
        } else if (motionQuery?.removeListener) {
            motionQuery.removeListener(
                handleMotionChange
            );
        }

        motionQuery = null;

        railInView = false;
        trustInView = false;

        railVisible.value = false;
        trustActive.value = false;
    });

    /* =====================================
       EXPOSE TEMPLATE VALUES
    ===================================== */

    return {
        root,
        rail,
        trust,

        railVisible,
        trustActive,
        staticMode,

        cards,
        count,
        faces,

        shift,
        animate,
        digits
    };
}
