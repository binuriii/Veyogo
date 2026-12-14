import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const images = import.meta.glob(
    '../../../assets/HomePage/ProductShowcase/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    { eager: true, query: '?url', import: 'default' }
);
const pick = name => Object.entries(images).find(([path]) =>
    path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === name.toLowerCase()
)?.[1] ?? '';

export const showcaseContent = {
    tag: 'One website, three products',
    title: 'Pick the product that fits your business.',
    intro: 'Start from a ready-made, branded website, add your stock or catalogue, and sell on your own domain.',
    dealer: {
        title: 'Car Dealer Website',
        href: '/car-dealer-website/',
        text: 'Your showroom online, with stock, leads, test drives and quotations in one place.',
        panelTitle: 'Every buyer in one clear pipeline',
        panelText: 'Inquiries, quotations and test drives stay linked to the customer.',
        stages: ['Inquiry', 'Lead', 'Quotation', 'Test drive', 'Follow-up'],
        chips: [
            'Own domain and hosting', 'Quotation builder', 'Test-drive booking',
            'Live customer chat', '3CX phone integration', 'Live notifications',
            'Smart FAQs and vehicle PDFs', 'Multi-country and currency',
            'Staff roles and permissions'
        ]
    },
    market: {
        title: 'Multi-Vendor Car Dealer Website',
        href: '/multi-vendor-car-dealer-website/',
        text: 'Your own vehicle marketplace, where many dealers list their stock and each dealer also gets a website.',
        panelTitle: 'Marketplace back office',
        panelText: 'Approve dealers and ads, then assign plans.',
        label: 'Complete',
        rows: [
            { name: 'Dealer sign-up request', meta: 'Approve' },
            { name: 'Private seller ad', meta: 'Review' },
            { name: 'Subscription plan', meta: 'Assign' },
            { name: 'Dealer website', meta: 'Go live' }
        ],
        image: pick('marketImage'),
        video: ''
    },
    parts: {
        title: 'Spare Parts Website',
        href: '/spare-parts-website/',
        text: 'Your parts catalogue online, where customers pick their vehicle and see only the parts that fit.',
        cta: 'Start free trial',
        ctaHref: '/free-trial',
        note: '*Pick make, model and year once. Every page shows only the parts that fit.',
        image: pick('partsImage1'),
        checklist: [
            { text: 'Select the make', done: true },
            { text: 'Select the model', done: true },
            { text: 'Select the year to see parts that fit', done: false }
        ],
        phoneTitle: 'Find parts for your vehicle',
        phoneBadge: '3 steps',
        tiles: [
            { tag: 'Fitment', name: 'Make, model, year', text: 'Only parts that fit', tone: 'green' },
            { tag: 'Search', name: 'Part number', text: 'Name, SKU or OEM', tone: 'violet' },
            { tag: 'Store', name: 'Cart and checkout', text: 'Cards, transfer, COD', tone: 'orange' },
            { tag: 'Loyalty', name: 'Reward buyers', text: 'Points on every order', tone: 'blue' }
        ]
    },
    // Retained for compatibility with the original data export.
    insights: {
        title: 'Vehicle analytics',
        href: '/car-dealer-website/vehicle-analytics/',
        text: 'See which vehicles get attention and where your visitors come from.',
        panelTitle: 'Your showroom at a glance',
        image: pick('insightsImage'),
        rings: [
            { label: 'Inquiries replied', value: 86, tone: 'amber' },
            { label: 'Leads followed up', value: 100, tone: 'violet', big: true },
            { label: 'Quotations sent', value: 71, tone: 'red' }
        ],
        stats: [
            { title: 'New inquiries', value: '12', foot: '3 customer replies' },
            { title: 'Test drives', value: '07', foot: 'Booked this week' }
        ]
    },
    reminders: {
        title: 'Live notifications',
        href: '/car-dealer-website/lead-notifications/',
        text: 'Get an alert the moment a buyer sends an inquiry or replies.',
        rows: [
            [
                { title: 'Customer replied', text: 'Open the conversation thread', tone: 'violet' },
                { title: 'New inquiry', text: 'A buyer asked about a vehicle', tone: 'green' },
                { title: 'Quotation sent', text: 'Saved with the full history', tone: 'blue' }
            ],
            [
                { title: 'Test drive booked', text: 'Buyer and vehicle details attached', tone: 'amber' },
                { title: 'Lead moved to follow-up', text: 'Pinned from the inquiry inbox', tone: 'violet' },
                { title: 'Vehicle PDF shared', text: 'Downloaded from the vehicle page', tone: 'green' }
            ],
            [
                { title: 'Missed call logged', text: 'With agent and duration', tone: 'blue' },
                { title: 'Customer profile updated', text: 'History kept in one place', tone: 'amber' },
                { title: 'Staff activity', text: 'Visible to managers', tone: 'violet' }
            ],
            [
                { title: 'Best price unlocked', text: 'Shown to logged-in buyers', tone: 'green' },
                { title: 'Offer received', text: 'From the negotiation button', tone: 'amber' },
                { title: 'New chat message', text: 'Linked to the vehicle and inquiry', tone: 'blue' }
            ]
        ],
        notes: [
            { time: '10:42 AM', kind: 'New inquiry', title: 'A buyer asked about a vehicle', text: 'Open the thread and reply with a quotation.', primary: 'Reply now' },
            { time: '11:05 AM', kind: 'Customer replied', title: 'Your buyer sent a reply', text: 'The full conversation stays in one thread.', primary: 'Open chat' },
            { time: '02:30 PM', kind: 'Test drive', title: 'A test drive was booked', text: 'The booking arrives with the buyer and vehicle details.', primary: 'View booking' }
        ]
    }
};

const STEP_MS = 1500;

export function useShowcase() {
    const root = ref(null);
    const dealerPanel = ref(null);
    const marketPanel = ref(null);
    const chipsRail = ref(null);
    const floatingCard = ref(null);
    const marketCard = ref(null);
    const marketVideo = ref(null);

    const stage = ref(0);
    const row = ref(0);
    const chipsRunning = ref(false);
    const floatRunning = ref(false);
    const videoPlaying = ref(false);
    const staticMode = ref(false);
    const inView = ref(false);
    const stageCount = showcaseContent.dealer.stages.length;
    const rowCount = showcaseContent.market.rows.length;
    const progress = computed(() => Math.round(row.value / rowCount * 100));

    let observer = null;
    let motionQuery = null;
    let timer = null;
    let disposed = false;
    const visible = new Set();
    let dealerActive = false;
    let marketActive = false;

    const stop = () => {
        if (timer !== null) clearInterval(timer);
        timer = null;
    };
    const start = () => {
        if (timer !== null) return;
        timer = window.setInterval(() => {
            if (dealerActive) stage.value = (stage.value + 1) % (stageCount + 1);
            if (marketActive) row.value = (row.value + 1) % (rowCount + 1);
        }, STEP_MS);
    };

    // Optional video never autoplays outside the visible marketplace card.
    let videoRequested = false;
    const syncVideo = (shouldPlay) => {
        const video = marketVideo.value;
        if (!video) return;
        if (!shouldPlay) {
            videoRequested = false;
            video.pause();
            videoPlaying.value = false;
            return;
        }
        if (videoRequested) return;
        videoRequested = true;
        const promise = video.play();
        promise?.catch(() => {
            // Keep the still photo if playback is blocked.
            videoPlaying.value = false;
        });
    };
    const onVideoPlaying = () => {
        if (!disposed && videoRequested) videoPlaying.value = true;
    };
    const onVideoPaused = () => { videoPlaying.value = false; };

    const update = () => {
        if (disposed) return;
        const canAnimate = !document.hidden && !staticMode.value;
        const isVisible = element => visible.has(element.value);
        dealerActive = canAnimate && isVisible(dealerPanel);
        marketActive = canAnimate && isVisible(marketPanel);
        chipsRunning.value = canAnimate && isVisible(chipsRail);
        floatRunning.value = canAnimate && isVisible(floatingCard);
        inView.value = isVisible(root);
        if (dealerActive || marketActive) start();
        else stop();
        syncVideo(canAnimate && isVisible(marketCard));
    };

    const onMotionChange = () => {
        staticMode.value = !!motionQuery?.matches || !('IntersectionObserver' in window);
        if (staticMode.value) {
            stage.value = Math.min(3, stageCount);
            row.value = Math.min(3, rowCount);
        }
        update();
    };

    onMounted(() => {
        if (!root.value) return;
        motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        document.addEventListener('visibilitychange', update);
        if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
        else motionQuery.addListener?.(onMotionChange);
        onMotionChange();
        if (!('IntersectionObserver' in window)) return;
        observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    visible.add(entry.target);
                } else {
                    visible.delete(entry.target);
                }
            }
            update();
        }, { threshold: 0 });
        for (const target of [root, dealerPanel, marketPanel, chipsRail, floatingCard, marketCard]) {
            if (target.value) observer.observe(target.value);
        }
    });

    onBeforeUnmount(() => {
        disposed = true;
        stop();
        observer?.disconnect();
        visible.clear();
        document.removeEventListener('visibilitychange', update);
        if (motionQuery?.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
        else motionQuery?.removeListener?.(onMotionChange);
        syncVideo(false);
    });

    return {
        root, dealerPanel, marketPanel, chipsRail, floatingCard, marketCard, marketVideo,
        stage, row, progress, inView, chipsRunning, floatRunning, staticMode,
        videoPlaying, onVideoPlaying, onVideoPaused
    };
}