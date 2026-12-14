const images = import.meta.glob(
    '/src/assets/HomePage/LaunchBanner/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

const pick = (name) => {
    const key = Object.keys(images).find(path =>
        path
            .split('/')
            .pop()
            .replace(/\.[^.]+$/, '')
            .toLowerCase() === name.toLowerCase()
    );

    return key ? images[key] : '';
};

export const launchContent = {
    tag: 'Get started',

    title: 'Pick a product, then go live on your own domain.',

    banner: {
        image: pick('bannerImage'),

        imageAlt: 'Premium automotive showroom',

        description:
            'Veyogo gives vehicle dealers, marketplace owners and spare parts sellers everything they need to launch their own branded automotive website. No coding, no long development project — just your business, online and ready to grow.',

        insight: {
            label: 'Your website. Your brand.',

            value: 'Go live',

            highlight: 'in days',

            description:
                'Launch your own automotive website with hosting included in every plan.',

            cta: 'Start free trial',

            ctaHref: '/free-trial'
        },

        feature: {
            image: pick('bannerImage2') || pick('bannerImage'),

            imageAlt: 'Automotive business with Veyogo',

            title: 'Built for your business',

            description:
                'Manage your stock, connect with buyers and grow under your own brand.'
        }
    }
};