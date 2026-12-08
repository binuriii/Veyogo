import { createRouter, createWebHistory } from 'vue-router';
import { pages } from './data/routes.js';
import { page as notFoundPage } from './pages/NotFound/NotFound.js';
const pageComponents = {
    "/": () => import("./pages/Home/Home.vue"),
    "/car-dealer-website": () => import("./pages/Products/CarDealerWebsite/CarDealerWebsite.vue"),
    "/car-dealer-website/car-dealer-software": () => import("./pages/Products/CarDealerWebsite/Features/AllFeatures/AllFeatures.vue"),
    "/car-dealer-website/solutions": () => import("./pages/Products/CarDealerWebsite/Solutions/AllSolutions/AllSolutions.vue"),
    "/car-dealer-website/customers": () => import("./pages/Products/CarDealerWebsite/Customers/Customers.vue"),
    "/car-dealer-website/car-dealer-website-templates": () => import("./pages/Products/CarDealerWebsite/Themes/Themes.vue"),
    "/car-dealer-website/car-dealer-website-templates/preview": () => import("./pages/Products/CarDealerWebsite/Themes/PreviewTheme/PreviewTheme.vue"),
    "/car-dealer-website/car-dealer-website-templates/light-preview": () => import("./pages/Products/CarDealerWebsite/Themes/LightPreviewTheme/LightPreviewTheme.vue"),
    "/car-dealer-website/car-dealer-website-builder": () => import("./pages/Products/CarDealerWebsite/Features/CarDealerWebsiteBuilder/CarDealerWebsiteBuilder.vue"),
    "/car-dealer-website/car-dealer-website-design": () => import("./pages/Products/CarDealerWebsite/Features/CarDealerWebsiteDesign/CarDealerWebsiteDesign.vue"),
    "/car-dealer-website/vehicle-search-filters": () => import("./pages/Products/CarDealerWebsite/Features/VehicleSearchFilters/VehicleSearchFilters.vue"),
    "/car-dealer-website/vehicle-inventory-management-software": () => import("./pages/Products/CarDealerWebsite/Features/VehicleInventoryManagementSoftware/VehicleInventoryManagementSoftware.vue"),
    "/car-dealer-website/multi-country-multi-currency": () => import("./pages/Products/CarDealerWebsite/Features/MultiCountryMultiCurrency/MultiCountryMultiCurrency.vue"),
    "/car-dealer-website/vehicle-marketplace-listing": () => import("./pages/Products/CarDealerWebsite/Features/VehicleMarketplaceListing/VehicleMarketplaceListing.vue"),
    "/car-dealer-website/auto-dealer-crm": () => import("./pages/Products/CarDealerWebsite/Features/AutoDealerCrm/AutoDealerCrm.vue"),
    "/car-dealer-website/vehicle-quotation-software": () => import("./pages/Products/CarDealerWebsite/Features/VehicleQuotationSoftware/VehicleQuotationSoftware.vue"),
    "/car-dealer-website/live-chat-for-car-dealers": () => import("./pages/Products/CarDealerWebsite/Features/LiveChatForCarDealers/LiveChatForCarDealers.vue"),
    "/car-dealer-website/3cx-phone-integration": () => import("./pages/Products/CarDealerWebsite/Features/3cxPhoneIntegration/3cxPhoneIntegration.vue"),
    "/car-dealer-website/lead-notifications": () => import("./pages/Products/CarDealerWebsite/Features/LeadNotifications/LeadNotifications.vue"),
    "/car-dealer-website/test-drive-booking": () => import("./pages/Products/CarDealerWebsite/Features/TestDriveBooking/TestDriveBooking.vue"),
    "/car-dealer-website/price-negotiation": () => import("./pages/Products/CarDealerWebsite/Features/PriceNegotiation/PriceNegotiation.vue"),
    "/car-dealer-website/vehicle-faqs-pdf-sharing": () => import("./pages/Products/CarDealerWebsite/Features/VehicleFaqsPdfSharing/VehicleFaqsPdfSharing.vue"),
    "/car-dealer-website/vehicle-analytics": () => import("./pages/Products/CarDealerWebsite/Features/VehicleAnalytics/VehicleAnalytics.vue"),
    "/car-dealer-website/car-dealer-seo": () => import("./pages/Products/CarDealerWebsite/Features/CarDealerSeo/CarDealerSeo.vue"),
    "/car-dealer-website/staff-roles-permissions": () => import("./pages/Products/CarDealerWebsite/Features/StaffRolesPermissions/StaffRolesPermissions.vue"),
    "/car-dealer-website/multi-branch-dealership": () => import("./pages/Products/CarDealerWebsite/Features/MultiBranchDealership/MultiBranchDealership.vue"),
    "/car-dealer-website/car-dealership-website": () => import("./pages/Products/CarDealerWebsite/Solutions/CarDealershipWebsite/CarDealershipWebsite.vue"),
    "/car-dealer-website/used-car-dealer-website": () => import("./pages/Products/CarDealerWebsite/Solutions/UsedCarDealerWebsite/UsedCarDealerWebsite.vue"),
    "/car-dealer-website/auto-broker-website": () => import("./pages/Products/CarDealerWebsite/Solutions/AutoBrokerWebsite/AutoBrokerWebsite.vue"),
    "/car-dealer-website/vehicle-importer-exporter-website": () => import("./pages/Products/CarDealerWebsite/Solutions/VehicleImporterExporterWebsite/VehicleImporterExporterWebsite.vue"),
    "/car-dealer-website/car-rental-website": () => import("./pages/Products/CarDealerWebsite/Solutions/CarRentalWebsite/CarRentalWebsite.vue"),
    "/car-dealer-website/commercial-vehicle-dealer-website": () => import("./pages/Products/CarDealerWebsite/Solutions/CommercialVehicleDealerWebsite/CommercialVehicleDealerWebsite.vue"),
    "/pricing/car-dealer-website": () => import("./pages/Pricing/CarDealerWebsitePricing/CarDealerWebsitePricing.vue"),
    "/multi-vendor-car-dealer-website": () => import("./pages/Products/MultiVendorCarDealerWebsite/MultiVendorCarDealerWebsite.vue"),
    "/multi-vendor-car-dealer-website/features": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/AllFeatures/AllFeatures.vue"),
    "/multi-vendor-car-dealer-website/solutions": () => import("./pages/Products/MultiVendorCarDealerWebsite/Solutions/AllSolutions/AllSolutions.vue"),
    "/multi-vendor-car-dealer-website/customers": () => import("./pages/Products/MultiVendorCarDealerWebsite/Customers/Customers.vue"),
    "/multi-vendor-car-dealer-website/car-listing-website": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/CarListingWebsite/CarListingWebsite.vue"),
    "/multi-vendor-car-dealer-website/car-classified-website": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/CarClassifiedWebsite/CarClassifiedWebsite.vue"),
    "/multi-vendor-car-dealer-website/marketplace-home-page": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/MarketplaceHomePage/MarketplaceHomePage.vue"),
    "/multi-vendor-car-dealer-website/vehicle-brands-models-database": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/VehicleBrandsModelsDatabase/VehicleBrandsModelsDatabase.vue"),
    "/multi-vendor-car-dealer-website/dealer-management": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerManagement/DealerManagement.vue"),
    "/multi-vendor-car-dealer-website/dealer-website": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerWebsite/DealerWebsite.vue"),
    "/multi-vendor-car-dealer-website/dealer-subscription-plans": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerSubscriptionPlans/DealerSubscriptionPlans.vue"),
    "/multi-vendor-car-dealer-website/reseller-management": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/ResellerManagement/ResellerManagement.vue"),
    "/multi-vendor-car-dealer-website/multi-country-multi-currency": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/MultiCountryMultiCurrency/MultiCountryMultiCurrency.vue"),
    "/multi-vendor-car-dealer-website/marketplace-analytics": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/MarketplaceAnalytics/MarketplaceAnalytics.vue"),
    "/multi-vendor-car-dealer-website/customer-management": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/CustomerManagement/CustomerManagement.vue"),
    "/multi-vendor-car-dealer-website/staff-roles-permissions": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/StaffRolesPermissions/StaffRolesPermissions.vue"),
    "/multi-vendor-car-dealer-website/dealer-inquiries": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerInquiries/DealerInquiries.vue"),
    "/multi-vendor-car-dealer-website/dealer-leads": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerLeads/DealerLeads.vue"),
    "/multi-vendor-car-dealer-website/dealer-customers": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerCustomers/DealerCustomers.vue"),
    "/multi-vendor-car-dealer-website/dealer-3cx-integration": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/Dealer3cxIntegration/Dealer3cxIntegration.vue"),
    "/multi-vendor-car-dealer-website/dealer-car-dealer-website-builder": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerCarDealerWebsiteBuilder/DealerCarDealerWebsiteBuilder.vue"),
    "/multi-vendor-car-dealer-website/dealer-car-dealer-website-design": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerCarDealerWebsiteDesign/DealerCarDealerWebsiteDesign.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-search-filters": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleSearchFilters/DealerVehicleSearchFilters.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-inventory-management-software": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleInventoryManagementSoftware/DealerVehicleInventoryManagementSoftware.vue"),
    "/multi-vendor-car-dealer-website/dealer-multi-country-multi-currency": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerMultiCountryMultiCurrency/DealerMultiCountryMultiCurrency.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-marketplace-listing": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleMarketplaceListing/DealerVehicleMarketplaceListing.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-quotation-software": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleQuotationSoftware/DealerVehicleQuotationSoftware.vue"),
    "/multi-vendor-car-dealer-website/dealer-live-chat-for-car-dealers": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerLiveChatForCarDealers/DealerLiveChatForCarDealers.vue"),
    "/multi-vendor-car-dealer-website/dealer-lead-notifications": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerLeadNotifications/DealerLeadNotifications.vue"),
    "/multi-vendor-car-dealer-website/dealer-test-drive-booking": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerTestDriveBooking/DealerTestDriveBooking.vue"),
    "/multi-vendor-car-dealer-website/dealer-price-negotiation": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerPriceNegotiation/DealerPriceNegotiation.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-faqs-pdf-sharing": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleFaqsPdfSharing/DealerVehicleFaqsPdfSharing.vue"),
    "/multi-vendor-car-dealer-website/dealer-vehicle-analytics": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerVehicleAnalytics/DealerVehicleAnalytics.vue"),
    "/multi-vendor-car-dealer-website/dealer-car-dealer-seo": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerCarDealerSeo/DealerCarDealerSeo.vue"),
    "/multi-vendor-car-dealer-website/dealer-staff-roles-permissions": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerStaffRolesPermissions/DealerStaffRolesPermissions.vue"),
    "/multi-vendor-car-dealer-website/dealer-multi-branch-dealership": () => import("./pages/Products/MultiVendorCarDealerWebsite/Features/DealerMultiBranchDealership/DealerMultiBranchDealership.vue"),
    "/multi-vendor-car-dealer-website/marketplace-owners": () => import("./pages/Products/MultiVendorCarDealerWebsite/Solutions/MarketplaceOwners/MarketplaceOwners.vue"),
    "/multi-vendor-car-dealer-website/dealer-associations": () => import("./pages/Products/MultiVendorCarDealerWebsite/Solutions/DealerAssociations/DealerAssociations.vue"),
    "/multi-vendor-car-dealer-website/vehicle-export-networks": () => import("./pages/Products/MultiVendorCarDealerWebsite/Solutions/VehicleExportNetworks/VehicleExportNetworks.vue"),
    "/multi-vendor-car-dealer-website/media-publishers": () => import("./pages/Products/MultiVendorCarDealerWebsite/Solutions/MediaPublishers/MediaPublishers.vue"),
    "/pricing/multi-vendor-car-dealer-website": () => import("./pages/Pricing/MultiVendorCarDealerWebsitePricing/MultiVendorCarDealerWebsitePricing.vue"),
    "/spare-parts-website": () => import("./pages/Products/SparePartsWebsite/SparePartsWebsite.vue"),
    "/spare-parts-website/auto-parts-website-builder": () => import("./pages/Products/SparePartsWebsite/Features/AllFeatures/AllFeatures.vue"),
    "/spare-parts-website/solutions": () => import("./pages/Products/SparePartsWebsite/Solutions/AllSolutions/AllSolutions.vue"),
    "/spare-parts-website/customers": () => import("./pages/Products/SparePartsWebsite/Customers/Customers.vue"),
    "/spare-parts-website/auto-parts-website-templates": () => import("./pages/Products/SparePartsWebsite/Themes/Themes.vue"),
    "/spare-parts-website/auto-parts-website-templates/preview": () => import("./pages/Products/SparePartsWebsite/Themes/PreviewTheme/PreviewTheme.vue"),
    "/spare-parts-website/auto-parts-website-templates/light-preview": () => import("./pages/Products/SparePartsWebsite/Themes/LightPreviewTheme/LightPreviewTheme.vue"),
    "/spare-parts-website/year-make-model-search": () => import("./pages/Products/SparePartsWebsite/Features/YearMakeModelSearch/YearMakeModelSearch.vue"),
    "/spare-parts-website/auto-parts-catalog-software": () => import("./pages/Products/SparePartsWebsite/Features/AutoPartsCatalogSoftware/AutoPartsCatalogSoftware.vue"),
    "/spare-parts-website/oem-part-number-search": () => import("./pages/Products/SparePartsWebsite/Features/OemPartNumberSearch/OemPartNumberSearch.vue"),
    "/spare-parts-website/bulk-parts-import": () => import("./pages/Products/SparePartsWebsite/Features/BulkPartsImport/BulkPartsImport.vue"),
    "/spare-parts-website/auto-parts-inventory-software": () => import("./pages/Products/SparePartsWebsite/Features/AutoPartsInventorySoftware/AutoPartsInventorySoftware.vue"),
    "/spare-parts-website/sell-auto-parts-online": () => import("./pages/Products/SparePartsWebsite/Features/SellAutoPartsOnline/SellAutoPartsOnline.vue"),
    "/spare-parts-website/parts-inquiry-quotation": () => import("./pages/Products/SparePartsWebsite/Features/PartsInquiryQuotation/PartsInquiryQuotation.vue"),
    "/spare-parts-website/wholesale-auto-parts-pricing": () => import("./pages/Products/SparePartsWebsite/Features/WholesaleAutoPartsPricing/WholesaleAutoPartsPricing.vue"),
    "/spare-parts-website/customer-accounts-my-garage": () => import("./pages/Products/SparePartsWebsite/Features/CustomerAccountsMyGarage/CustomerAccountsMyGarage.vue"),
    "/spare-parts-website/multi-country-multi-currency": () => import("./pages/Products/SparePartsWebsite/Features/MultiCountryMultiCurrency/MultiCountryMultiCurrency.vue"),
    "/spare-parts-website/loyalty-program": () => import("./pages/Products/SparePartsWebsite/Features/LoyaltyProgram/LoyaltyProgram.vue"),
    "/spare-parts-website/auto-parts-website-design": () => import("./pages/Products/SparePartsWebsite/Features/AutoPartsWebsiteDesign/AutoPartsWebsiteDesign.vue"),
    "/spare-parts-website/auto-parts-seo": () => import("./pages/Products/SparePartsWebsite/Features/AutoPartsSeo/AutoPartsSeo.vue"),
    "/spare-parts-website/reports-dashboard": () => import("./pages/Products/SparePartsWebsite/Features/ReportsDashboard/ReportsDashboard.vue"),
    "/spare-parts-website/staff-roles-permissions": () => import("./pages/Products/SparePartsWebsite/Features/StaffRolesPermissions/StaffRolesPermissions.vue"),
    "/spare-parts-website/motorcycle-parts-website": () => import("./pages/Products/SparePartsWebsite/Solutions/MotorcyclePartsWebsite/MotorcyclePartsWebsite.vue"),
    "/spare-parts-website/car-spare-parts-website": () => import("./pages/Products/SparePartsWebsite/Solutions/CarSparePartsWebsite/CarSparePartsWebsite.vue"),
    "/spare-parts-website/truck-parts-website": () => import("./pages/Products/SparePartsWebsite/Solutions/TruckPartsWebsite/TruckPartsWebsite.vue"),
    "/spare-parts-website/three-wheeler-parts-website": () => import("./pages/Products/SparePartsWebsite/Solutions/ThreeWheelerPartsWebsite/ThreeWheelerPartsWebsite.vue"),
    "/spare-parts-website/machinery-parts-website": () => import("./pages/Products/SparePartsWebsite/Solutions/MachineryPartsWebsite/MachineryPartsWebsite.vue"),
    "/spare-parts-website/auto-parts-retailers": () => import("./pages/Products/SparePartsWebsite/Solutions/AutoPartsRetailers/AutoPartsRetailers.vue"),
    "/spare-parts-website/auto-parts-wholesalers": () => import("./pages/Products/SparePartsWebsite/Solutions/AutoPartsWholesalers/AutoPartsWholesalers.vue"),
    "/spare-parts-website/auto-parts-importers-exporters": () => import("./pages/Products/SparePartsWebsite/Solutions/AutoPartsImportersExporters/AutoPartsImportersExporters.vue"),
    "/spare-parts-website/auto-parts-manufacturers": () => import("./pages/Products/SparePartsWebsite/Solutions/AutoPartsManufacturers/AutoPartsManufacturers.vue"),
    "/spare-parts-website/auto-parts-workshops": () => import("./pages/Products/SparePartsWebsite/Solutions/AutoPartsWorkshops/AutoPartsWorkshops.vue"),
    "/spare-parts-website/used-parts-sellers": () => import("./pages/Products/SparePartsWebsite/Solutions/UsedPartsSellers/UsedPartsSellers.vue"),
    "/pricing/spare-parts-website": () => import("./pages/Pricing/SparePartsWebsitePricing/SparePartsWebsitePricing.vue"),
    "/japan-car-auction": () => import("./pages/JapanCarAuction/JapanCarAuction.vue"),
    "/pricing": () => import("./pages/Pricing/Pricing.vue"),
    "/reseller-program": () => import("./pages/ResellerProgram/ResellerProgram.vue"),
    "/resources": () => import("./pages/Resources/Resources.vue"),
    "/about-us": () => import("./pages/Company/AboutUs/AboutUs.vue"),
    "/contact-us": () => import("./pages/Company/ContactUs/ContactUs.vue"),
    "/free-trial": () => import("./pages/Account/FreeTrial/FreeTrial.vue"),
    "/book-a-demo": () => import("./pages/Account/BookADemo/BookADemo.vue"),
    "/login": () => import("./pages/Account/Login/Login.vue"),
    "/terms": () => import("./pages/Legal/Terms/Terms.vue"),
    "/privacy-policy": () => import("./pages/Legal/PrivacyPolicy/PrivacyPolicy.vue"),
    "/refund-policy": () => import("./pages/Legal/RefundPolicy/RefundPolicy.vue"),
    "/blog": () => import("./pages/Resources/Blog/Blog.vue"),
    "/guides": () => import("./pages/Resources/Guides/Guides.vue"),
    "/help": () => import("./pages/Resources/Help/Help.vue"),
    "/faqs": () => import("./pages/Resources/Faqs/Faqs.vue"),
    "/compare": () => import("./pages/Resources/Compare/Compare.vue"),
    "/guides/start-selling-vehicles-online": () => import("./pages/Resources/Guides/StartSellingVehiclesOnline/StartSellingVehiclesOnline.vue"),
    "/guides/start-an-online-spare-parts-business": () => import("./pages/Resources/Guides/StartAnOnlineSparePartsBusiness/StartAnOnlineSparePartsBusiness.vue"),
    "/guides/build-a-parts-catalogue-with-fitment-data": () => import("./pages/Resources/Guides/BuildAPartsCatalogueWithFitmentData/BuildAPartsCatalogueWithFitmentData.vue"),
    "/guides/launch-a-vehicle-marketplace": () => import("./pages/Resources/Guides/LaunchAVehicleMarketplace/LaunchAVehicleMarketplace.vue")
};
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        ...pages.map(p => ({
            path: p.path, name: p.path === '/' ? 'home' : p.path, component: pageComponents[p.path], meta: { page: p }
        })),
        {
            path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./pages/NotFound/NotFound.vue'), meta: { page: notFoundPage }
        }
    ],
    scrollBehavior(to, from, saved) {
        if (saved)
            return saved;
        if (to.hash)
            return {
                el: to.hash, top: 90, behavior: 'smooth'
            };
        return { top: 0 };
    }
});
router.afterEach(to => { const page = to.meta.page; document.title = `${page.title} | Veyogo`; const set = (name, value) => { let el = document.querySelector(`meta[name="${name}"]`); if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.append(el);
} el.content = value; }; set('description', page.description || `${page.title}. Explore Veyogo automotive website solutions.`); set('robots', page.noindex ? 'noindex, follow' : 'index, follow'); let canonical = document.querySelector('link[rel="canonical"]'); if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
} canonical.href = 'https://veyogo.com' + (to.path === '/' ? '/' : to.path.replace(/\/$/, '') + '/'); });
export default router;
