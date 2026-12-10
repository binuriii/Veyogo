// Loads whatever images exist in src/assets/HomePage/Testimonials.
// A missing image is skipped (a tinted gradient is used instead), so the build never breaks.
// Expected names: card1 ... card6 (jpg, jpeg, png or webp). Optional avatars: avatar1 ... avatar3.
const images = import.meta.glob('../../../assets/HomePage/Testimonials/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default'
});
const pick = name => Object.entries(images).find(([path]) => path.includes(`/${name}.`))?.[1] ?? '';

// All copy comes from the Veyogo sitemap and page content document.
// Each card is a business type (from the Solutions pages) with the main message of its page.
export const testimonialsContent = {
    title: 'What businesses are achieving with Veyogo',
    // "Customers" page: Autosale, Nikoba Global, JPNAUTO, Machi Impex (each subject to agreeing to be named).
    trust: {
        label: 'Dealers already selling with Veyogo',
        extra: 1,
        avatars: [
            { name: 'Autosale', letter: 'A', image: pick('avatar1') },
            { name: 'Nikoba Global', letter: 'N', image: pick('avatar2') },
            { name: 'JPNAUTO', letter: 'J', image: pick('avatar3') }
        ],
        stars: 5
    },
    cards: [
        {
            name: 'Car Dealership',
            role: 'Car Dealer Website',
            text: 'Every buyer conversation in one clear thread',
            tone: 'sky',
            image: pick('card1')
        },
        {
            name: 'Used Car Seller',
            role: 'Car Dealer Website',
            text: 'Detailed listings with condition, mileage, images and FAQs',
            tone: 'warm',
            image: pick('card2')
        },
        {
            name: 'Auto Broker',
            role: 'Car Dealer Website',
            stat: 'In minutes',
            text: 'Send a professional quotation',
            tone: 'rust',
            image: pick('card3')
        },
        {
            name: 'Importer & Exporter',
            role: 'Car Dealer Website',
            text: 'Reach buyers in every country you ship to',
            tone: 'night',
            image: pick('card4')
        },
        {
            name: 'Marketplace Owner',
            role: 'Multi-Vendor Website',
            text: 'Launched a vehicle marketplace without building one',
            tone: 'sky',
            image: pick('card5')
        },
        {
            name: 'Motorcycle Parts Seller',
            role: 'Spare Parts Website',
            stat: '3 steps',
            text: 'Make, model, year, then only the parts that fit',
            tone: 'rust',
            image: pick('card6')
        }
    ]
};

export function useTestimonials() {
    // Seamless marquee: the list is rendered twice and moved by half its width.
    const cards = [...testimonialsContent.cards, ...testimonialsContent.cards];
    return { cards, count: testimonialsContent.cards.length };
}