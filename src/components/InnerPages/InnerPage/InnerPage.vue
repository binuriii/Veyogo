<script setup>
import InnerHero from '../InnerHero/InnerHero.vue';
import ProductOverview from '../ProductOverview/ProductOverview.vue';
import FeatureDirectory from '../FeatureDirectory/FeatureDirectory.vue';
import FeatureDetail from '../FeatureDetail/FeatureDetail.vue';
import SolutionContent from '../SolutionContent/SolutionContent.vue';
import ThemeContent from '../ThemeContent/ThemeContent.vue';
import CustomerContent from '../CustomerContent/CustomerContent.vue';
import PricingContent from '../PricingContent/PricingContent.vue';
import FormContent from '../FormContent/FormContent.vue';
import ResourceDirectory from '../ResourceDirectory/ResourceDirectory.vue';
import ResourceArticles from '../ResourceArticles/ResourceArticles.vue';
import GuideArticle from '../GuideArticle/GuideArticle.vue';
import FAQContent from '../FAQContent/FAQContent.vue';
import CompareContent from '../CompareContent/CompareContent.vue';
import CompanyContent from '../CompanyContent/CompanyContent.vue';
import NotFoundContent from '../NotFoundContent/NotFoundContent.vue';
import CTA from '../../CTA/CTA.vue';
import { useInnerPage } from './InnerPage.js';
const { k, isForm, p, info } = useInnerPage();
</script>

<template>
  <InnerHero />
  <ProductOverview v-if="k==='product'" />
  <FeatureDirectory v-else-if="k==='features'" />
  <FeatureDetail v-else-if="k==='feature'" />
  <SolutionContent v-else-if="k==='solutions'||k==='solution'" />
  <ThemeContent v-else-if="k==='themes'||k==='theme-preview'" />
  <CustomerContent v-else-if="k==='customers'" />
  <PricingContent v-else-if="k==='pricing'" />
  <FormContent v-else-if="isForm" />
  <ResourceDirectory v-else-if="k==='resources'" />
  <ResourceArticles v-else-if="k==='guides'||k==='blog'||k==='help'" />
  <GuideArticle v-else-if="k==='article'" />
  <FAQContent v-else-if="k==='faqs'" />
  <CompareContent v-else-if="k==='compare'" />
  <CompanyContent v-else-if="info[k]" />
  <NotFoundContent v-else-if="k==='404'" />
  <CTA v-if="!isForm&&!['terms','privacy-policy','refund-policy','404'].includes(k)" :product="p?.id||''"/>
</template>
