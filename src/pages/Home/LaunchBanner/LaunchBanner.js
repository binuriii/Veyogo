// Loads whatever images exist in src/assets/HomePage/LaunchBanner.
// A missing image is skipped (a tinted gradient is used instead), so the build never breaks.
// Expected name: bannerImage (jpg, jpeg, png, webp or avif).
const images = import.meta.glob(
    '/src/assets/HomePage/LaunchBanner/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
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

// All copy comes from the Veyogo sitemap and page content document.
// Home page headline: "Launch your own automotive website in days".
// Start free trial page: pick a product first, then enter your details.
export const launchContent = {
    tag: 'Get started',
    title: 'Pick a product, then go live on your own domain.',
    banner: {
        // The headline is split over three lines, like the reference.
        lines: ['Launch your', 'automotive website', 'in days'],
        noteTop: 'Veyogo gives vehicle dealers, marketplace owners and spare parts sellers a ready-made, branded website.',
        noteBottom: 'No coding, no long development project.',
        image: pick('bannerImage'),
        imageAlt: 'A branded automotive website built with Veyogo',
        badge: {
            big: 'Own domain',
            small: 'Hosting included with every plan.'
        },
        cta: 'Start free trial',
        ctaHref: '/free-trial'
    }
};