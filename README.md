# Veyogo — organized Vue 3 + Vite website | Global styles

This version retains all 129 original routes, their content, 404 page, separate page/section folders, photographic hero and scroll/rotation logic. The global CSS is consolidated into `src/styles.css`, following the numbered design-system structure of the supplied CSS reference. The new UI palette is based on four main tokens: burgundy `#4A2639`, hover burgundy `#63364E`, grey wordmark `#879397` and deep metallic teal `#123B48`. Former purple UI accents use matching derived tints and shades. The transparent Veyogo logo and original SUV image assets are unchanged.

## Run locally

Use Node.js 20.19+ or 22+ and npm. In VS Code, open this project folder and run:

```sh
npm install
npm run dev
```

For verification and production:

```sh
npm run check
npm run build
npm run preview
```

`npm run check` validates route records and local source references and regenerates the sitemap and route manifest. The original data and route objects were compared against the previous ZIP and matched exactly. All 166 Vue templates compiled successfully with the local Vue 3.5.13 browser compiler. CSS parsing, route/import checks and a Chromium style fixture test at 1440px, 768px and 390px passed; the fixture confirmed the primary button, hover, wordmark and teal footer colours and full-width hero. This fixture is not a full Vue application rendering. The page content, router, hero logic and image assets were compared byte-for-byte with the previous organized project and are unchanged. Vite dependencies are not installed in the authoring environment, so a full production build and full-site visual review still need to be performed on your machine.

## Folder conventions

Every page has its own folder with `Name.vue`, `Name.css` and `Name.js`. The JS file contains that page's metadata and feature/solution/article content (where applicable); the Vue file connects it to the reusable inner-page layout. Section-specific templates, styling and logic are split into their respective named folders. A CSS file can be a documented extension point when a page or section does not have unique styling; shared styling is deliberately not duplicated hundreds of times.

- `src/pages/Home/Home.vue`: the 11 homepage sections in their original order.
- `src/pages/Home/HeroSection/HeroSection.vue`: hero markup.
- `src/pages/Home/HeroSection/HeroSection.js`: headline, CTAs, image imports and scroll/rotation logic.
- `src/pages/Home/HeroSection/HeroSection.css`: hero appearance, sizing, clamp values and animation styles.
- `src/components/AppHeader/`: header markup, navigation logic, standard and editorial styles.
- `src/components/AppFooter/`: footer markup and styles.
- `src/pages/Products/`: product overview, feature, solution, theme and customer folders for each product.
- `src/components/InnerPages/`: reusable inner hero, overview, feature directory/detail, solution, theme, pricing, form, guide and other layout sections. Change these when you want to update a layout across multiple pages.
- `src/data/content.js`: aggregates product and feature/solution page data; also contains shared customer, pricing, resource and FAQ records.
- `src/data/routes.js`: aggregates each page's exported `page` record.
- `src/router.js`: explicit lazy import for every page component, route metadata and scroll behavior.
- `src/styles.css`: the single global design system. Its `:root` contains the four primary colours, matching colour scales, typography (using `clamp()`), spacing, radius and motion tokens. It also contains the reset, global headings, paragraphs, buttons, containers, cards, grids, animations and shared responsive/accessibility rules.
- `src/main.js`: imports `styles.css` first, then each section stylesheet. Component-specific responsive rules now live in the corresponding component CSS files. The legacy unused hero stylesheet is kept in the `HeroSection` folder.
- Change `--button-primary`, `--button-hover`, `--hero-wordmark` and `--car-teal` at the top of `src/styles.css` to customize the theme. Derived tints use `color-mix()`; target modern Chrome, Safari, Firefox or Edge. Neutral and status colours remain separate for readability. CSS does not recolour the existing vehicle photograph or logo.
- `src/assets/HomePage/HeroSection/`: generated SUV photo, foreground layer and reconstructed studio background. The original logo is retained beside the new supplied logo under `src/assets/header/`.

## Example: editing a feature page

Open the product folder under `src/pages/Products/`, then its `Features` folder, then the feature's folder. Change the `item` object in that feature's `.js` file. Its title, description and points feed both the individual page and the feature directory. The route stays unchanged unless you explicitly edit its path and the router mapping.

See `FOLDER-STRUCTURE.md` for a navigable folder tree and `ROUTES.md` for all 129 page URLs.

## Deployment


For standard hosting set the document root to `dist/`, and rewrite unknown routes to `index.html` (the included `_redirects` supports Netlify). For GitHub Pages: push to `main`, select Settings → Pages → GitHub Actions, and run the provided workflow. The workflow uses `/<repository-name>/` as Vite base and copies index.html to 404.html to enable client routing on refresh. GitHub Pages may still return an HTTP 404 on direct inner-page visits, so prefer a host with SPA rewrites for production SEO. For a custom root domain change `VITE_BASE_PATH` to `/`. The sitemap/canonical host is `https://veyogo.com`; adjust if needed. No account access or deployment is performed by this package.


## Required before production


- Verify URLs with the original SEO table, especially solution URL variants described as 'and similar' in the source. Preserve existing links with redirects where needed. The source does not enumerate exact slugs for every solution; the project uses descriptive slugs for these and adds directory/preview/guide routes for navigation.
- Replace original vector and dashboard concepts with approved Veyogo screenshots, product imagery, theme names, preview videos and live links. The mockups intentionally label sample numbers as demo data.
- Confirm spare-parts functionality: cart/checkout, bulk import, price groups, loyalty and other planned capabilities are not confirmed live. The project marks several selling/stock capabilities as planned and does not implement real commerce.
- Confirm Car Dealer pricing and yearly/multi-year discounts, and supply actual Multi-Vendor and Spare Parts pricing. No prices are invented for those two products.
- Obtain customer permission and replace draft case-study cards with approved material. Do not publish candidate names before approval. Verify marketplace claims.
- Add approved contact email/address/map/social links, legal wording, blog and help-centre material. Legal pages explicitly contain scope placeholders rather than invented legal terms.
- Integrate approved APIs for demo booking, trial registration, contact/reseller forms, login and password reset. Forms validate locally and never send or store submissions; do not enter real credentials in this preview.
- Perform browser, keyboard, mobile, accessibility, SEO and deployment tests. Production may benefit from SSR or prerendering rather than a client-only SPA.

