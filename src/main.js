import { createApp } from 'vue';
import App from './App.vue';
import router from './router.js';

/* =========================================
   GLOBAL DESIGN SYSTEM
========================================= */

import './styles.css';

/* =========================================
   SHARED COMPONENT STYLES
========================================= */

import './components/AppHeader/AppHeader.css';
import './components/AppHeader/AppHeaderEditorial.css';
import './components/AppFooter/AppFooter.css';
import './components/FAQ/FAQ.css';
import './components/CTA/CTA.css';
import './components/Icon/Icon.css';

/* =========================================
   HOME PAGE STYLES
========================================= */

import './pages/Home/HeroSection/LegacyHero.css';
import './pages/Home/HeroSection/HeroSection.css';
import './pages/Home/Home.css';
import './pages/Home/WhyVeyogo/WhyVeyogo.css';

/* =========================================
   APPLICATION
========================================= */

createApp(App)
    .use(router)
    .mount('#app');
