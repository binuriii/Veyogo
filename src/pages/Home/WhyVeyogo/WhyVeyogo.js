
import { ref, onMounted, onBeforeUnmount } from 'vue';

/* =========================================
   IMAGE IMPORTS
========================================= */

const images = import.meta.glob(
    '/src/assets/HomePage/WhyVeyogo/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

/* Find images regardless of filename capitalization */

const pick = (name) => {
    const key = Object.keys(images).find((path) => {
        const fileName = path
            .split('/')
            .pop()
            .replace(/\.[^.]+$/, '')
            .toLowerCase();

        return fileName === name.toLowerCase();
    });

    return key ? images[key] : '';
};

/* =========================================
   SECTION CONTENT
========================================= */

export const whyContent = {
    tag: 'Why Veyogo',

    title: 'Why Veyogo Stands Out',

    intro: 'A ready-made, branded website with the tools to manage stock, answer buyers and grow sales. No coding, no long development project.',

    features: [
        {
            title: 'Your own domain and branding',

            text: 'Your logo, banner and colours on your own domain.',

            icon: [
                'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
                'M2 12h20',
                'M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z'
            ]
        },

        {
            title: 'Hosting included',

            text: 'Custom domain with hosting included in every plan.',

            icon: [
                'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z'
            ]
        },

        {
            title: 'Ready-made themes',

            text: 'Pick a professional theme and edit your home page yourself.',

            icon: [
                'M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',

                'M4 14h7a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z',

                'M17 14h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z'
            ]
        },

        {
            title: 'Support from a real team',

            text: 'Setup and how-to help from the Veyogo team.',

            icon: [
                'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'
            ]
        }
    ],

    /* =====================================
       IMAGE CARDS
    ===================================== */

    slides: [
        {
            size: 'tall',
            tone: 'night',
            image: pick('whyImage1')
        },

        {
            size: 'short',
            tone: 'steel',
            image: pick('whyImage2')
        },

        {
            size: 'short',
            tone: 'rust',
            image: pick('whyImage3')
        },

        {
            size: 'tall',
            tone: 'steel',
            image: pick('whyImage4')
        },

        {
            size: 'short',
            tone: 'night',
            image: pick('whyImage5')
        },

        {
            size: 'short',
            tone: 'rust',
            image: pick('whyImage6')
        }
    ]
};

/* =========================================
   OPTIMIZED MARQUEE COMPOSABLE
========================================= */

export function useWhy() {
    const rail = ref(null);

    const visible = ref(false);
    const staticMode = ref(false);

    const count = whyContent.slides.length;

    /* Duplicate slides for seamless animation */

    const slides = [
        ...whyContent.slides,
        ...whyContent.slides
    ];

    let observer = null;
    let motionQuery = null;
    let isInViewport = false;

    /* =====================================
       UPDATE ANIMATION STATE
    ===================================== */

    const updateAnimation = () => {
        const pageVisible = !document.hidden;

        const reducedMotion =
            motionQuery?.matches ?? false;

        visible.value =
            isInViewport &&
            pageVisible &&
            !reducedMotion &&
            !staticMode.value;
    };

    /* =====================================
       REDUCED MOTION HANDLER
    ===================================== */

    const handleMotionChange = () => {
        staticMode.value =
            motionQuery?.matches === true ||
            !('IntersectionObserver' in window);

        updateAnimation();
    };

    /* =====================================
       MOUNT
    ===================================== */

    onMounted(() => {
        if (!rail.value) return;

        motionQuery = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        staticMode.value =
            motionQuery.matches ||
            !('IntersectionObserver' in window);

        /* Pause when browser tab becomes inactive */

        document.addEventListener(
            'visibilitychange',
            updateAnimation
        );

        /* Respond to motion preference changes */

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
            return;
        }

        /* Observe only the image row */

        observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return;

                isInViewport = entry.isIntersecting;

                updateAnimation();
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0
            }
        );

        observer.observe(rail.value);
    });

    /* =====================================
       CLEANUP
    ===================================== */

    onBeforeUnmount(() => {
        if (observer) {
            observer.disconnect();
            observer = null;
        }

        document.removeEventListener(
            'visibilitychange',
            updateAnimation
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
        isInViewport = false;
        visible.value = false;
    });

    return {
        rail,
        visible,
        staticMode,
        slides,
        count
    };
}
