import { createApp } from 'vue';
import App from './App.vue';
import router from './router.js';

// Global design system
import './styles.css';

// Section-specific styles — each component owns its styling.
import './components/AppHeader/AppHeader.css';
import './pages/Home/HeroSection/LegacyHero.css';
import './components/Preview/Preview.css';
import './components/ProductCards/ProductCards.css';
import './pages/Home/ResellHub/ResellHub.css';
import './pages/Home/BusinessTools/BusinessTools.css';
import './pages/Home/ThemeShowcase/ThemeShowcase.css';
import './pages/Home/Solutions/Solutions.css';
import './components/Comparison/Comparison.css';
import './components/FAQ/FAQ.css';
import './components/CTA/CTA.css';
import './components/AppFooter/AppFooter.css';
import './components/InnerPages/InnerHero/InnerHero.css';
import './components/InnerPages/FeatureDirectory/FeatureDirectory.css';
import './components/InnerPages/PricingContent/PricingContent.css';
import './components/LeadForm/LeadForm.css';
import './components/InnerPages/GuideArticle/GuideArticle.css';
import './components/AppHeader/AppHeaderEditorial.css';
import './pages/Home/HeroSection/HeroSection.css';
import './components/Icon/Icon.css';
import './components/InnerPages/ThemeContent/ThemeContent.css';
import './components/InnerPages/InnerPage/InnerPage.css';
import './components/InnerPages/NotFoundContent/NotFoundContent.css';
import './components/InnerPages/CompanyContent/CompanyContent.css';
import './components/InnerPages/CustomerContent/CustomerContent.css';
import './components/InnerPages/FAQContent/FAQContent.css';
import './components/InnerPages/ProductOverview/ProductOverview.css';
import './components/InnerPages/ResourceArticles/ResourceArticles.css';
import './components/InnerPages/ResourceDirectory/ResourceDirectory.css';
import './components/InnerPages/SolutionContent/SolutionContent.css';
import './components/InnerPages/FeatureDetail/FeatureDetail.css';
import './components/InnerPages/CompareContent/CompareContent.css';
import './components/InnerPages/FormContent/FormContent.css';
import './pages/Home/Home.css';
import './pages/Home/Customers/Customers.css';
import './pages/Home/ComparisonSection/ComparisonSection.css';
import './pages/Home/WhyVeyogo/WhyVeyogo.css';
import './pages/Home/Products/Products.css';

createApp(App).use(router).mount('#app');
