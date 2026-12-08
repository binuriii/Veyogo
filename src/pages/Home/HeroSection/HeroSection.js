import { ref, onMounted, onBeforeUnmount } from 'vue';
import cleanStudio from '../../../assets/HomePage/HeroSection/hero-studio-clean.webp';
import showroom from '../../../assets/HomePage/HeroSection/hero-showroom.webp';
import vehicleLayer from '../../../assets/HomePage/HeroSection/hero-vehicle-layer.webp';
export const heroContent = {
    "wordmark": "veyogo",
    "title": "Launch your own automotive website in days.",
    "description": "Veyogo gives vehicle dealers, marketplace owners and spare parts sellers a ready-made, branded website with the tools to manage stock, answer buyers and grow sales. No coding, no long development project.",
    "primaryText": "Start Free Trial",
    "primaryHref": "/free-trial",
    "secondaryText": "Book a Demo",
    "secondaryHref": "/book-a-demo"
};
export { cleanStudio, showroom, vehicleLayer };
export function useHeroSection() {
    const track = ref(null);
    const hero = ref(null);
    let frame = 0;
    let media, observer;
    let enabled = false;
    const clamp = v => Math.max(0, Math.min(1, v));
    const ease = v => v * v * (3 - 2 * v);
    function updateScroll() {
        frame = 0;
        if (!enabled || !track.value || !hero.value)
            return;
        const section = track.value;
        const stage = hero.value;
        const header = document.querySelector('.site-header--editorial');
        const headerHeight = header?.getBoundingClientRect().height || 0;
        const height = stage.offsetHeight;
        const viewport = window.innerHeight;
        const pinned = height + headerHeight <= viewport + 12;
        const distance = Math.round(Math.max(360, viewport * .82));
        section.style.setProperty('--hero-pin-top', `${headerHeight}px`);
        section.style.setProperty('--hero-scroll-distance', `${pinned ? distance : 0}px`);
        section.classList.toggle('is-pinned', pinned);
        const start = section.getBoundingClientRect().top + window.scrollY - headerHeight;
        const p = clamp((window.scrollY - Math.max(0, start)) / (pinned ? distance : Math.max(220, height * .65)));
        const t = ease(p);
        const small = window.innerWidth <= 650;
        const style = stage.style;
        style.setProperty('--hero-word-y', `${-t * Math.min(small ? 18 : 52, stage.clientWidth * .033)}px`);
        style.setProperty('--hero-word-scale', `${1 - t * .12}`);
        style.setProperty('--hero-car-y', '0px');
        // Compensate for perspective foreshortening; never scale the SUV down.
        const turn = t * (small ? 4 : 8);
        style.setProperty('--hero-car-scale', `${1 / Math.cos(turn * Math.PI / 180)}`);
        style.setProperty('--hero-car-turn', `${-turn}deg`);
        style.setProperty('--hero-car-roll', '0deg');
        style.setProperty('--hero-clean', `${ease(clamp(p / .12))}`);
    }
    function queueScroll() {
        if (enabled && !frame)
            frame = requestAnimationFrame(updateScroll);
    }
    function syncMotion() {
        enabled = !media.matches;
        if (enabled) {
            queueScroll();
            return;
        }
        if (frame)
            cancelAnimationFrame(frame);
        frame = 0;
        track.value?.classList.remove('is-pinned');
        track.value?.removeAttribute('style');
        hero.value?.removeAttribute('style');
    }
    onMounted(() => {
        media = window.matchMedia('(prefers-reduced-motion: reduce)');
        media.addEventListener('change', syncMotion);
        window.addEventListener('scroll', queueScroll, { passive: true });
        window.addEventListener('resize', queueScroll, { passive: true });
        if ('ResizeObserver' in window) {
            observer = new ResizeObserver(queueScroll);
            observer.observe(hero.value);
        }
        syncMotion();
    });
    onBeforeUnmount(() => {
        enabled = false;
        if (frame)
            cancelAnimationFrame(frame);
        observer?.disconnect();
        media?.removeEventListener('change', syncMotion);
        window.removeEventListener('scroll', queueScroll);
        window.removeEventListener('resize', queueScroll);
    });
    return { track, hero };
}
