import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

export const aboutContent = {
    tag: 'About us',
    title: 'Built for automotive businesses.',
    // The first part is dark, the second part is grey.
    lead: 'Veyogo gives vehicle dealers, marketplace owners and spare parts sellers a ready-made, branded website with the tools to manage stock, answer buyers and grow sales.',
    leadMuted: 'No coding, no long development project.',
    stats: [
        { value: 3, label: 'Products' },
        { value: 18, label: 'Dealer tools' },
        { value: 21, label: 'Business types' }
    ]
};

export function useAbout() {
    const root = ref(null);
    const progress = ref(0); // 0 to 1
    let frame = 0;
    let observer;

    // Numbers count up once, when the section first scrolls into view.
    const numbers = computed(() =>
        aboutContent.stats.map(s => Math.round(s.value * progress.value))
    );

    const run = () => {
        const began = performance.now();
        const tick = now => {
            const t = Math.min((now - began) / 1400, 1);
            progress.value = 1 - Math.pow(1 - t, 3); // ease out
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
    };

    onMounted(() => {
        // Reduced motion: show the final numbers straight away.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            progress.value = 1;
            return;
        }
        observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            run();
            observer.disconnect();
        }, { threshold: 0.3 });
        observer.observe(root.value);
    });

    onBeforeUnmount(() => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
    });

    return { root, numbers };
}