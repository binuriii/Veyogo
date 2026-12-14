import { ref, onMounted, onBeforeUnmount } from 'vue';

// Loads whatever images exist in src/assets/HomePage/HeroSection.
// A missing image is skipped (a gradient is used instead), so the build never breaks.
// Expected names: heroImage3 (or heroImage), heroAvatar1 ... heroAvatar5
// (jpg, jpeg, png, webp or avif).
const images = import.meta.glob(
    '/src/assets/HomePage/HeroSection/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

// Finds an image regardless of filename capitalization
const pick = name => {
    const key = Object.keys(images).find(path =>
        path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === name.toLowerCase()
    );
    return key ? images[key] : '';
};

// Copy comes from the Veyogo sitemap and page content document.
// Proof line uses counted facts: 3 products, 21 business types.
export const heroContent = {
    image: pick('heroImage3') || pick('heroImage'),
    imageAlt: 'A branded automotive website built with Veyogo',
    avatars: [1, 2, 3, 4, 5].map(n => pick(`heroAvatar${n}`)),
    proof: '3 products, 21 business types',
    title: 'Launch your own automotive website in days',
    text: 'A ready-made, branded website for dealers, marketplace owners',
    cta: 'Start free trial',
    ctaHref: '/free-trial'
};

export function useHero() {
    const root = ref(null);

    // Reduced motion: never hide or animate anything.
    // Checked up front so content doesn't flash visible, then hide, then reveal.
    const reduce =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const armed = ref(!reduce); // armed from the first render, so there is no flash
    const shown = ref(false);   // true while the reveal is playing

    let observer;
    let failsafe;

    onMounted(() => {
        if (reduce || !root.value) return;

        // Never leave content hidden if the observer doesn't fire in time
        failsafe = setTimeout(() => {
            shown.value = true;
        }, 1200);

        observer = new IntersectionObserver(([entry]) => {
            // Fully outside the viewport: reset so the reveal can play again
            if (!entry.isIntersecting) {
                shown.value = false;
                return;
            }

            // Play at 30% visible, or when the visible part fills 30% of the screen
            const viewH = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
            const fillsScreen = entry.intersectionRect.height >= viewH * 0.3;

            if (entry.intersectionRatio >= 0.3 || fillsScreen) {
                shown.value = true;
                clearTimeout(failsafe);
            }
        }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] });

        observer.observe(root.value);
    });

    onBeforeUnmount(() => {
        observer?.disconnect();
        clearTimeout(failsafe);
    });

    return { root, armed, shown };
}