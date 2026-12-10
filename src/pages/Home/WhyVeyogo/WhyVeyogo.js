// Loads whatever images exist in src/assets/HomePage/WhyVeyogo.
// A missing image is skipped (a dark gradient is used instead), so the build never breaks.
// Expected names: whyImage1 ... whyImage6 (jpg, jpeg, png, webp or avif).
const images = import.meta.glob(
    '/src/assets/HomePage/WhyVeyogo/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

// Finds an image regardless of filename capitalization
const pick = name => {
    const key = Object.keys(images).find(path =>
        path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === name.toLowerCase()
    );
    return key ? images[key] : '';
};

// All copy comes from the Veyogo sitemap and page content document (Home page, "Why Veyogo").
// Each icon is a list of SVG path strings (24 x 24, stroke style).
export const whyContent = {
    tag: 'Why Veyogo',
    title: 'Why Veyogo Stands Out',
    intro: 'A ready-made, branded website with the tools to manage stock, answer buyers and grow sales. No coding, no long development project.',
    features: [
        {
            title: 'Your own domain and branding',
            text: 'Your logo, banner and colours on your own domain.',
            icon: [
                'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
                'M2 12h20',
                'M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z'
            ]
        },
        {
            title: 'Hosting included',
            text: 'Custom domain with hosting included in every plan.',
            icon: ['M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z']
        },
        {
            title: 'Ready-made themes',
            text: 'Pick a professional theme and edit your home page yourself.',
            icon: [
                'M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',
                'M4 14h7a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z',
                'M17 14h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z'
            ]
        },
        {
            title: 'Support from a real team',
            text: 'Setup and how-to help from the Veyogo team.',
            icon: [
                'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'
            ]
        }
    ],
    // Tall and short cards alternate like the reference. `tone` is the fallback when no photo is added.
    slides: [
        { size: 'tall',  tone: 'night', image: pick('whyImage1') },
        { size: 'short', tone: 'steel', image: pick('whyImage2') },
        { size: 'short', tone: 'rust',  image: pick('whyImage3') },
        { size: 'tall',  tone: 'steel', image: pick('whyImage4') },
        { size: 'short', tone: 'night', image: pick('whyImage5') },
        { size: 'short', tone: 'rust',  image: pick('whyImage6') }
    ]
};

export function useWhy() {
    // Seamless marquee: the list is rendered twice and moved by half its width.
    const slides = [...whyContent.slides, ...whyContent.slides];
    return { slides, count: whyContent.slides.length };
}