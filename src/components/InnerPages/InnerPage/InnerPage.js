import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { products, features, solutions, customers, plans, resources, faqs, productPath } from '../../../data/content.js';
import { getProduct, guideArticles } from '../../../data/routes.js';
export function useInnerPage() {
    const route = useRoute();
    const page = computed(() => route.meta.page);
    const p = computed(() => getProduct(page.value.product));
    const k = computed(() => page.value.kind);
    const item = computed(() => page.value.item);
    const query = ref('');
    const billing = ref('monthly');
    const activeProduct = ref(p.value?.id || 'car');
    const isForm = computed(() => ['free-trial', 'book-a-demo', 'contact-us', 'login'].includes(k.value));
    const hasPreview = computed(() => ['product', 'feature', 'solution', 'themes', 'theme-preview'].includes(k.value));
    const featureList = computed(() => p.value ? features[p.value.id] : []);
    const matches = computed(() => featureList.value.filter(f => (f.name + ' ' + f.description + ' ' + f.group).toLowerCase().includes(query.value.toLowerCase())));
    const grouped = computed(() => p.value?.groups.map(group => ({ group, items: matches.value.filter(f => f.group === group) })).filter(g => g.items.length) || []);
    const related = computed(() => { if (!p.value)
        return []; return featureList.value.filter(f => f.slug !== item.value?.slug).sort((a, b) => Number(b.group === item.value?.group) - Number(a.group === item.value?.group)).slice(0, 4); });
    const info = {
        'japan-car-auction': { desc: 'Re-sell Hub gives dealers Japanese auction data for sourcing and importing vehicles for resale, linked to their Veyogo website.', blocks: [['Search auction data', 'Find vehicles that fit your dealership and customer requirements.'], ['Choose and import', 'Choose a vehicle and arrange the sourcing and import process.'], ['List for sale', 'Connect your stock to your Veyogo Car Dealer Website.']] },
        'reseller-program': { desc: 'Agencies and consultants can join the reseller programme and sell Veyogo packages at a discount that grows with their level.', blocks: [
                ['Apply and get approved', 'Submit your application to join the programme.'], ['Sell packages and earn the margin', 'A discount per package, level and billing term.'], ['Progress through levels', 'Levels based on paid package revenue over an evaluation period.'], ['Manage your orders', 'Reseller dashboard with orders and status.']
            ] },
        'about-us': { desc: 'Veyogo is built for car dealerships, used car sellers, auto brokers, vehicle importers, car rental businesses, commercial vendors, marketplace owners and spare parts sellers.', blocks: [['Our mission', 'Help automotive businesses launch a branded website without a long development project.'], ['What makes Veyogo different', 'One website platform with automotive-specific tools, ready-made themes and your own domain.'], ['Our team and support', 'Get support from a real team as you set up and run your website.']] },
        'terms': { desc: 'Terms for using the platform and client websites. Approved legal wording is required before publication.', blocks: [['Scope', 'Use of the platform and client websites.'], ['Publication status', 'Legal counsel must supply and approve the terms.']] },
        'privacy-policy': { desc: 'Information about what data is collected and how it is used. Approved legal wording is required before publication.', blocks: [['Scope', 'Data collection and use.'], ['Publication status', 'Legal counsel must supply and approve the privacy policy.']] },
        'refund-policy': { desc: 'Refund and cancellation terms for subscriptions and setup fees. Approved legal wording is required before publication.', blocks: [['Scope', 'Subscription refunds, cancellations and setup fees.'], ['Publication status', 'Legal counsel must supply and approve the refund policy.']] }
    };
    const pageDescription = computed(() => page.value.description || info[k.value]?.desc || ({
        pricing: 'Choose a product and the plan that fits your business. Every plan includes your own domain and a theme.', 'free-trial': 'Choose your product and enter your details to get started.', 'book-a-demo': 'Explore Veyogo with a guided demonstration of your chosen product.', 'contact-us': 'Choose the product you are interested in and talk to our team.', 'login': 'For dealers, parts sellers and resellers.', 'customers': 'Customer examples are subject to approval before publication.'
    }[k.value] || ''));
    return {
        route, page, p, k, item, query, billing, activeProduct, isForm, hasPreview, featureList, matches, grouped, related, info, pageDescription
    };
}
