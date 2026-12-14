import logo from '../../assets/header/veyogo-logo.png';

export { logo };

export const products = [
  { id: 'car', name: 'Car Dealer Website', slug: '/car-dealer-website' },
  { id: 'market', name: 'Multi-Vendor Car Dealer Website', slug: '/multi-vendor-car-dealer-website' },
  { id: 'parts', name: 'Spare Parts Website', slug: '/spare-parts-website' }
];

export const solutions = {
  car: [
    { name: 'Car Dealerships', slug: 'car-dealership-website' },
    { name: 'Used Car Dealers', slug: 'used-car-dealer-website' },
    { name: 'Auto Brokers', slug: 'auto-broker-website' },
    { name: 'Vehicle Importers & Exporters', slug: 'vehicle-importer-exporter-website' }
  ]
};

export const resources = [
  ['Blog', '/blog'],
  ['Guides', '/guides'],
  ['Help centre', '/help'],
  ['FAQs', '/faqs'],
  ['Compare', '/compare']
];

export const productPath = (product, slug = '') =>
  product.slug + (slug ? '/' + slug : '');

export const footerContact = {
  phone: '+94 11 200 0568',
  phoneHref: 'tel:+94112000568',
  email: ''
};

export const socialLinks = [];