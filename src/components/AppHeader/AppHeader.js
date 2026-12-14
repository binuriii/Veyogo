import {
    computed,
    ref,
    watch,
    onMounted,
    onBeforeUnmount,
    nextTick
} from 'vue';

import { useRoute } from 'vue-router';

/* =========================================
   IMAGES
========================================= */

import heroPhoto from '../../assets/HomePage/HeroSection/hero-showroom.webp';
import carDealerImage from '../../assets/HomePage/WhyVeyogo/whyImage2.png';
import multiVendorImage from '../../assets/HomePage/WhyVeyogo/whyImage1.jpg';
import sparePartsImage from '../../assets/header/SpareParts.avif';
import resourcesImage from '../../assets/header/FrontGrille.avif';

/* =========================================
   MAIN NAVIGATION
========================================= */

export const navItems = [
    {
        key: 'products',
        label: 'Products',
        dropdown: true
    },
    {
        key: 'resell',
        label: 'Re-sell Hub',
        to: '/japan-car-auction'
    },
    {
        key: 'pricing',
        label: 'Pricing',
        to: '/pricing'
    },
    {
        key: 'resellers',
        label: 'Resellers',
        to: '/reseller-program'
    },
    {
        key: 'resources',
        label: 'Resources',
        dropdown: true
    }
];

/* =========================================
   PRODUCT IMAGES
========================================= */

export const productPhotos = {
    car: carDealerImage,
    market: multiVendorImage,
    parts: sparePartsImage
};

/* =========================================
   PRODUCT NAVIGATION
========================================= */

export const productTabs = [
    {
        id: 'car',
        label: 'Car Dealer Website',

        links: [
            {
                label: 'Features',
                to: '/car-dealer-website/car-dealer-software',
                icon: 'grid'
            },
            {
                label: 'Solutions',
                to: '/car-dealer-website/solutions',
                icon: 'users'
            },
            {
                label: 'Customers',
                to: '/car-dealer-website/customers',
                icon: 'chat'
            }
        ],

        promo: {
            tag: 'Car Dealer Website',
            title: 'Build your own car dealership website',
            description: 'Manage your vehicles, customer inquiries and sales from one powerful platform.',
            to: '/car-dealer-website',
            image: productPhotos.car || heroPhoto
        }
    },

    {
        id: 'market',
        label: 'Multi-Vendor Car Dealer Website',

        links: [
            {
                label: 'Features',
                to: '/multi-vendor-car-dealer-website/features',
                icon: 'grid'
            },
            {
                label: 'Solutions',
                to: '/multi-vendor-car-dealer-website/solutions',
                icon: 'users'
            },
            {
                label: 'Customers',
                to: '/multi-vendor-car-dealer-website/customers',
                icon: 'chat'
            }
        ],

        promo: {
            tag: 'Multi-Vendor Car Dealer Website',
            title: 'Launch your own automotive marketplace',
            description: 'Connect dealers, manage vehicle listings and grow your automotive marketplace.',
            to: '/multi-vendor-car-dealer-website',
            image: productPhotos.market || heroPhoto
        }
    },

    {
        id: 'parts',
        label: 'Spare Parts Website',

        links: [
            {
                label: 'Features',
                to: '/spare-parts-website/auto-parts-website-builder',
                icon: 'grid'
            },
            {
                label: 'Solutions',
                to: '/spare-parts-website/solutions',
                icon: 'users'
            },
            {
                label: 'Customers',
                to: '/spare-parts-website/customers',
                icon: 'chat'
            }
        ],

        promo: {
            tag: 'Spare Parts Website',
            title: 'Take your spare parts business online',
            description: 'Showcase your parts catalogue, manage inquiries and reach more customers.',
            to: '/spare-parts-website',
            image: productPhotos.parts || heroPhoto
        }
    }
];

/* =========================================
   RESOURCE NAVIGATION
========================================= */

export const resourceLinks = [
    {
        label: 'Blog',
        to: '/blog',
        description: 'Selling tips, SEO and product updates',
        icon: 'file'
    },
    {
        label: 'Guides',
        to: '/guides',
        description: 'Practical guides for automotive sellers',
        icon: 'file'
    },
    {
        label: 'Help centre',
        to: '/help',
        description: 'Setup and how-to articles for each product',
        icon: 'chat'
    },
    {
        label: 'FAQs',
        to: '/faqs',
        description: 'Domains, themes, limits, billing and support',
        icon: 'chat'
    },
    {
        label: 'Compare',
        to: '/compare',
        description: 'Compare Veyogo with custom development and other website options',
        icon: 'chart'
    }
];

export const resourcePromo = {
    tag: 'Resources',
    title: 'Guides and answers for automotive sellers',
    description: 'Everything you need to launch, grow and manage your automotive business online.',
    to: '/resources',
    image: resourcesImage
};

const menus = {
    products: productTabs
};

/* =========================================
   HEADER FUNCTIONALITY
========================================= */

export function useAppHeader() {

    const route = useRoute();

    const header = ref(null);
    const dropdown = ref(null);
    const open = ref('');
    const mobile = ref(false);
    const activeTab = ref('');
    const pastHero = ref(false);
    const curtainH = ref(0);

    const activeResource = ref(resourceLinks[0].to);

    const selectedResource = computed(() =>
        resourceLinks.find(
            item => item.to === activeResource.value
        ) || resourceLinks[0]
    );

    const tabs = computed(() =>
        menus[open.value] || []
    );

    const selected = computed(() =>
        tabs.value.find(
            tab => tab.id === activeTab.value
        ) || tabs.value[0]
    );

    const expanded = computed(() =>
        Boolean(open.value || mobile.value)
    );

    let desktop;
    let lastTrigger;
    let hoverTimer;
    let sizeObserver;

    /* Curtain height = bottom of the open panel */

    function measureCurtain() {
        const el = dropdown.value;

        if (!el || mobile.value) return;

        curtainH.value = Math.round(
            el.getBoundingClientRect().bottom + 28
        );
    }

    watch(dropdown, (el) => {
        sizeObserver?.disconnect();
        sizeObserver = undefined;

        if (el && typeof ResizeObserver !== 'undefined') {
            sizeObserver = new ResizeObserver(measureCurtain);
            sizeObserver.observe(el);
        }
    });

    /* Close dropdown */

    function closeMenu() {
        clearTimeout(hoverTimer);
        open.value = '';
        activeTab.value = '';
    }

    function close() {
        closeMenu();
        mobile.value = false;
    }

    /* Open / toggle dropdown */

    function openMenu(key, event) {
        lastTrigger = event?.currentTarget;
        open.value = key;

        if (key === 'resources') {
            activeResource.value = resourceLinks[0].to;
        }

        activeTab.value = menus[key]?.[0]?.id || '';

        nextTick(measureCurtain);
    }

    function toggle(key, event) {
        if (open.value === key) {
            if (event?.pointerType === 'mouse') return;
            closeMenu();
            return;
        }

        openMenu(key, event);
    }

    /* Hover open / close (mouse only) */

    function hoverOpen(key, event) {
        if (event.pointerType !== 'mouse' || mobile.value) return;
        clearTimeout(hoverTimer);
        if (open.value !== key) openMenu(key, event);
    }

    function holdOpen() {
        clearTimeout(hoverTimer);
    }

    function hoverClose(event) {
        if (event.pointerType !== 'mouse' || mobile.value) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(closeMenu, 180);
    }

    /* Resource tabs */

    function selectResource(to) {
        activeResource.value = to;
    }

    function hoverResource(to, event) {
        if (event.pointerType === 'mouse') {
            selectResource(to);
        }
    }

    /* Product tabs */

    function selectTab(id) {
        activeTab.value = id;
    }

    function hoverTab(id, event) {
        if (event.pointerType === 'mouse') {
            selectTab(id);
        }
    }

    /* Mobile navigation */

    function toggleMobile(event) {

        if (mobile.value) {
            close();
        } else {
            lastTrigger = event?.currentTarget;
            closeMenu();
            mobile.value = true;
        }
    }

    /* Outside click */

    function outside(event) {
        if (!header.value?.contains(event.target)) {
            close();
        }
    }

    /* Escape key */

    function escape(event) {

        if (
            event.key !== 'Escape' ||
            !expanded.value
        ) {
            return;
        }

        event.preventDefault();

        const wasMobile = mobile.value;

        close();

        nextTick(() => {
            const target = wasMobile
                ? header.value?.querySelector('.vg-header__toggle')
                : lastTrigger;

            target?.focus();
        });
    }

    function onResize() {
        close();
    }

    /* =====================================
       TRANSPARENT HERO HEADER
    ===================================== */

    function checkHero() {

        const hero = document.querySelector('.hr-card');

        if (route.path !== '/' || !hero) {
            pastHero.value = true;
        } else {
            pastHero.value =
                hero.getBoundingClientRect().bottom <= 80;
        }

        if (open.value && !mobile.value) {
            measureCurtain();
        }
    }

    /* Route changes */

    watch(
        () => route.fullPath,
        () => {
            close();
            nextTick(checkHero);
        }
    );

    /* Mount */

    onMounted(() => {

        document.addEventListener(
            'pointerdown',
            outside
        );

        document.addEventListener(
            'keydown',
            escape
        );

        desktop = window.matchMedia(
            '(min-width: 1001px)'
        );

        desktop.addEventListener(
            'change',
            onResize
        );

        window.addEventListener(
            'scroll',
            checkHero,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            checkHero
        );

        nextTick(checkHero);
    });

    /* Cleanup */

    onBeforeUnmount(() => {

        clearTimeout(hoverTimer);
        sizeObserver?.disconnect();

        document.removeEventListener(
            'pointerdown',
            outside
        );

        document.removeEventListener(
            'keydown',
            escape
        );

        desktop?.removeEventListener(
            'change',
            onResize
        );

        window.removeEventListener(
            'scroll',
            checkHero
        );

        window.removeEventListener(
            'resize',
            checkHero
        );
    });

    return {
        route,
        header,
        dropdown,
        open,
        mobile,
        tabs,
        selected,
        activeTab,
        expanded,
        curtainH,
        close,
        toggle,
        selectTab,
        hoverTab,
        toggleMobile,
        activeResource,
        selectedResource,
        selectResource,
        hoverResource,
        pastHero,
        hoverOpen,
        holdOpen,
        hoverClose,
        measureCurtain
    };
}