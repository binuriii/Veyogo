import { ref } from 'vue';

// All copy comes from the Veyogo sitemap and page content document
// (Home FAQs, FAQs page, Pricing, Car Dealer Website and Free trial pages).
export const faqContent = {
    tag: 'FAQ',
    title: 'Good questions. Clear answers.',
    help: {
        text: 'Need a hand choosing a product?',
        label: 'Talk to our team',
        href: '/contact-us'
    },
    items: [
        {
            q: 'Can I use my own domain?',
            a: 'Yes. Every plan includes your own domain, and hosting is included. Your site runs with your logo, banner and colours, so buyers see your brand, not ours.'
        },
        {
            q: 'Can I change my theme without a developer?',
            a: 'Yes. Choose a professional theme, add your logo and colours, and edit the home page yourself. You can switch listing sections on or off and rewrite headings whenever you want.'
        },
        {
            q: 'Is there a limit on how many vehicles I can list?',
            a: 'Plans differ by limits such as the number of ads and countries. For example, Starter includes 15 ad posts, Professional 40, Business 100 and Enterprise is unlimited.'
        },
        {
            q: 'How does billing work?',
            a: 'Monthly billing carries a one-time setup fee of USD 100. Yearly and multi-year terms (2 to 5 years) are also available, with discounts on longer terms.'
        },
        {
            q: 'Can I try Veyogo before I buy?',
            a: 'Yes. Start a free trial: pick a product first, then enter your name, email, phone and business name. You can also book a demo if you would like to talk first.'
        },
        {
            q: 'What support do I get?',
            a: 'You get support from a real team, plus a help centre with setup and how-to articles for each product.'
        }
    ]
};

export function useFaq() {
    // Index of the open question (-1 = all closed). The first one starts open.
    const active = ref(0);
    const toggle = i => { active.value = active.value === i ? -1 : i; };
    return { active, toggle };
}