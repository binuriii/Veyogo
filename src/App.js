import {
    onMounted,
    onBeforeUnmount,
    watch,
    nextTick
} from 'vue';

import { useRoute } from 'vue-router';

export function useApp() {
    const route = useRoute();

    let observer;

    function observe() {
        observer?.disconnect();

        const nodes = document.querySelectorAll('[data-reveal]');

        if (
            !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            nodes.forEach(e => e.classList.add('is-visible'));
            return;
        }

        observer = new IntersectionObserver(
            entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-visible');
                        observer.unobserve(e.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -20px 0px'
            }
        );

        nodes.forEach(e => {
            e.classList.add('reveal-ready');
            observer.observe(e);
        });
    }

    onMounted(observe);

    watch(
        () => route.fullPath,
        async () => {
            await nextTick();
            observe();
        }
    );

    onBeforeUnmount(() => {
        observer?.disconnect();
    });

    return { route };
}
