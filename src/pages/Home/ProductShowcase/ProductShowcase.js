import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

// Loads whatever images exist in src/assets/HomePage/ProductShowcase.
// A missing image is skipped, so the build never breaks.
// Expected names: marketImage, partsImage, insightsImage (jpg, jpeg, png or webp).
const images = import.meta.glob('../../../assets/HomePage/ProductShowcase/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default'
});
const pick = name => Object.entries(images).find(([path]) => path.includes(`/${name}.`))?.[1] ?? '';

// All copy comes from the Veyogo sitemap and page content document.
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
            'Own domain and hosting',
            'Quotation builder',
            'Test-drive booking',
            'Live customer chat',
            '3CX phone integration',
            'Live notifications',
            'Smart FAQs and vehicle PDFs',
            'Multi-country and currency',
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
        // Optional: path to a looping .mp4/.webm to play behind this card instead of the image.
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
        // Background cards: rows 1 and 3 slide left, rows 2 and 4 slide right.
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

export function useShowcase() {
    const root = ref(null);
    const tick = ref(0);
    const inView = ref(false);
    const stageCount = showcaseContent.dealer.stages.length;
    const rowCount = showcaseContent.market.rows.length;
    const noteCount = showcaseContent.reminders.notes.length;
    const stage = computed(() => tick.value % (stageCount + 1));
    const row = computed(() => tick.value % (rowCount + 1));
    const note = computed(() => Math.floor(tick.value / 2) % noteCount);
    const progress = computed(() => Math.round((row.value / rowCount) * 100));
    let timer = 0;
    let observer;

    const start = () => { if (!timer) timer = window.setInterval(() => { tick.value++; }, 1500); };
    const stop = () => { clearInterval(timer); timer = 0; };

    onMounted(() => {
        // Reduced motion: show a calm, partly completed state and never animate.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            tick.value = 3;
            inView.value = true;
            return;
        }
        observer = new IntersectionObserver(([entry]) => {
            inView.value = entry.isIntersecting;
            entry.isIntersecting ? start() : stop();
        }, { threshold: 0.2 });
        observer.observe(root.value);
    });

    onBeforeUnmount(() => {
        stop();
        observer?.disconnect();
    });

    return { root, stage, row, note, progress, inView };
}