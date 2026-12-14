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
import carDealerImage from '../../assets/header/CarDealer.avif';
import multiVendorImage from '../../assets/header/MultiVendor.avif';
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
   No external content or catalog imports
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
    const open = ref('');
    const mobile = ref(false);
    const activeTab = ref('');
    const pastHero = ref(false);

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

    /* Close dropdown */

    function closeMenu() {
        open.value = '';
        activeTab.value = '';
    }

    function close() {
        closeMenu();
        mobile.value = false;
    }

    /* Toggle dropdown */

    function toggle(key, event) {

        if (open.value === key) {
            closeMenu();
            return;
        }

        lastTrigger = event?.currentTarget;

        open.value = key;

        if (key === 'resources') {
            activeResource.value = resourceLinks[0].to;
        }

        activeTab.value = menus[key]?.[0]?.id || '';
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
            return;
        }

        pastHero.value =
            hero.getBoundingClientRect().bottom <= 80;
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
        open,
        mobile,
        tabs,
        selected,
        activeTab,
        expanded,
        close,
        toggle,
        selectTab,
        hoverTab,
        toggleMobile,
        activeResource,
        selectedResource,
        selectResource,
        hoverResource,
        pastHero
    };
}
