/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgrammingStoreModal } from './components/ProgrammingStoreModal';
import { EducationalPlatformsModal } from './components/EducationalPlatformsModal';
import { WebsiteTemplatesModal } from './components/WebsiteTemplatesModal';
import { SolutionTemplatesModal } from './components/SolutionTemplatesModal';
import { SolutionCatalogType } from './data/solutionTemplatesData';
import { ServiceDetailsModal } from './components/ServiceDetailsModal';
import { RequestServiceModal } from './components/RequestServiceModal';
import { AppDownloadModal } from './components/AppDownloadModal';
import { AppDownloadSection } from './components/AppDownloadSection';
import { PinActivationModal } from './components/PinActivationModal';
import { ArticlesSection } from './components/ArticlesSection';
import { ApkStoreSection } from './components/ApkStoreSection';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { WorkflowSection } from './components/WorkflowSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ProgrammingHighlightsSection } from './components/ProgrammingHighlightsSection';
import { Footer } from './components/Footer';
import { SocialFloatingBar } from './components/SocialFloatingBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { StoreCartDrawer } from './components/StoreCartDrawer';
import { ARTICLES_DATA_EN } from './data/articlesDataEn';
import { ServiceCategory, ServiceItem, Language, CartItem, StoreProduct } from './types';
import { checkIsAppUnlocked } from './utils/securityConfig';
import { ShoppingCart, CheckCircle2 } from 'lucide-react';
import { 
  isAdminAuthenticated, 
  setAdminSession,
  getStoredServices, 
  getStoredArticles, 
  getStoredSettings,
  getStoredCategories,
  getStoredApks,
  getStoredTheme,
  applyThemeToDocument
} from './utils/adminStorage';

const CART_STORAGE_KEY = 'raqeeb_store_cart_v1';

export default function App() {
  const [dataVersion, setDataVersion] = useState<number>(0);
  const settings = useMemo(() => getStoredSettings(), [dataVersion]);
  const PHONE_NUMBER = settings.ownerPhone || '785502919';

  // Detect standalone Owner & Admin subdomain: admin3253.rqeebpro.store
  const isAdminHost = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname.toLowerCase();
    return host === 'admin3253.rqeebpro.store' || host.startsWith('admin3253.');
  }, []);

  // Apply theme dynamically to document root whenever theme or dataVersion changes
  useEffect(() => {
    const theme = getStoredTheme();
    applyThemeToDocument(theme);
  }, [dataVersion]);

  const [lang, setLang] = useState<Language>('ar');

  // Synchronize document lang, dir, title, and robots meta tag
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    if (isAdminHost) {
      document.title = lang === 'ar'
        ? 'لوحة تحكم المالك | متجر رقيب برو'
        : 'Owner Control Panel | Rqeeb Pro Store';
      const robotsMeta = document.querySelector('meta[name="robots"]');
      if (robotsMeta) {
        robotsMeta.setAttribute('content', 'noindex, nofollow');
      }
    } else if (lang === 'ar') {
      document.title = 'متجر رقيب برو (Rqeeb Pro Store) | للتطبيقات، المنتجات وخدمات البرمجة';
    } else {
      document.title = 'Rqeeb Pro Store | Apps, Products & Programming Solutions';
    }
  }, [lang, isAdminHost]);

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isProgrammingStoreOpen, setIsProgrammingStoreOpen] = useState<boolean>(false);
  const [isEducationalPlatformsOpen, setIsEducationalPlatformsOpen] = useState<boolean>(false);
  const [isWebsiteTemplatesOpen, setIsWebsiteTemplatesOpen] = useState<boolean>(false);
  const [activeSolutionCatalog, setActiveSolutionCatalog] = useState<SolutionCatalogType | null>(null);
  const [selectedServiceForDetails, setSelectedServiceForDetails] = useState<ServiceItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);
  const [isAppUnlocked, setIsAppUnlocked] = useState<boolean>(() => checkIsAppUnlocked());
  
  // Standalone Admin Auth State (used exclusively on admin3253.rqeebpro.store)
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => isAdminAuthenticated());

  const [orderModalServiceTitle, setOrderModalServiceTitle] = useState<string>('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // Unified Store + Service Cart & Global Search State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [cartToastTitle, setCartToastTitle] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const showCartToast = (title: string) => {
    setCartToastTitle(title);
    setTimeout(() => {
      setCartToastTitle((prev) => (prev === title ? null : prev));
    }, 3200);
  };

  const handleAddProductToCart = (product: StoreProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showCartToast(lang === 'ar' ? product.title : product.titleEn);
  };

  const handleAddServiceToCart = (service: ServiceItem) => {
    const asCartProduct: StoreProduct = {
      id: `srv-${service.id}`,
      title: service.title,
      titleEn: service.title,
      category: 'all',
      categoryName: service.categoryName,
      categoryNameEn: service.categoryName,
      description: service.shortDesc,
      descriptionEn: service.shortDesc,
      priceYer: 0,
      priceUsd: 0,
      soldCount: service.badge || service.categoryName,
      soldCountEn: service.badge || service.categoryName,
      itemType: 'service',
      priceLabelAr: 'التسعير حسب الفحص والاتفاق',
      priceLabelEn: 'Custom Quote Upon Review'
    };
    handleAddProductToCart(asCartProduct);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };
  
  // Dynamic Services, Articles, APKs, and Categories loaded with localStorage persistence
  const allServices = useMemo(() => {
    return getStoredServices(lang);
  }, [lang, dataVersion]);

  const allApks = useMemo(() => {
    return getStoredApks();
  }, [dataVersion]);

  const allArticles = useMemo(() => {
    return lang === 'ar' ? getStoredArticles() : ARTICLES_DATA_EN;
  }, [lang, dataVersion]);

  const categoriesList = useMemo(() => {
    return getStoredCategories(lang);
  }, [lang, dataVersion]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  const openProgrammingStore = (cat?: ServiceCategory) => {
    if (cat) setActiveCategory(cat);
    setIsProgrammingStoreOpen(true);
  };

  const handleOpenOrderModal = (serviceTitle?: string) => {
    setOrderModalServiceTitle(serviceTitle || '');
    setIsOrderModalOpen(true);
  };

  const handleSelectArticleFromNav = (articleId: string) => {
    setSelectedArticleId(articleId);
  };

  if (isAdminHost) {
    return (
      <div
        className="min-h-screen bg-slate-950 text-white"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        style={{ fontFamily: 'var(--theme-font-family, "Cairo", "Tajawal", sans-serif)' }}
      >
        {!isAdminLoggedIn ? (
          <AdminLoginModal
            isOpen={true}
            standalone={true}
            onClose={() => {
              window.location.href = 'https://rqeebpro.store';
            }}
            onLoginSuccess={() => {
              setIsAdminLoggedIn(true);
            }}
            lang={lang}
          />
        ) : (
          <AdminDashboardModal
            isOpen={true}
            standalone={true}
            onClose={() => {
              setAdminSession(false);
              setIsAdminLoggedIn(false);
            }}
            lang={lang}
            onDataChanged={() => {
              setDataVersion(v => v + 1);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen text-[#0F172A] flex flex-col selection:bg-blue-600 selection:text-white transition-colors"
      style={{
        background: 'linear-gradient(to bottom, var(--body-bg-start, #F8FAFF), #FFFFFF, var(--body-bg-end, #E6F0FF))',
        fontFamily: 'var(--theme-font-family, "Cairo", "Tajawal", sans-serif)'
      }}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      
      {/* Top Navigation Bar with dropdowns, language switch, and contact */}
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(cat) => openProgrammingStore(cat)}
        onSelectArticle={handleSelectArticleFromNav}
        onOpenOrderModal={handleOpenOrderModal}
        onOpenProgrammingStore={openProgrammingStore}
        onOpenEducationalPlatforms={() => setIsEducationalPlatformsOpen(true)}
        onOpenWebsiteTemplates={() => setIsWebsiteTemplatesOpen(true)}
        onOpenSolutionCatalog={(type) => setActiveSolutionCatalog(type)}
        phone={PHONE_NUMBER}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
        categoriesList={categoriesList}
        appName={settings.appName}
        appSlogan={settings.appSlogan}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartItems}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero
          phone={PHONE_NUMBER}
          heroBadgeText={settings.heroBadgeText}
          lang={lang}
        />

        {/* Dedicated APK Android Apps & Games Store Section */}
        <ApkStoreSection 
          lang={lang}
          phone={PHONE_NUMBER}
          cart={cart}
          onAddToCart={handleAddProductToCart}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenPinModal={() => setIsPinModalOpen(true)}
          onOpenOrderModal={handleOpenOrderModal}
          onOpenProgrammingStore={() => openProgrammingStore('all')}
          onOpenEducationalPlatforms={() => setIsEducationalPlatformsOpen(true)}
          onOpenWebsiteTemplates={() => setIsWebsiteTemplatesOpen(true)}
          onOpenSolutionCatalog={(type) => setActiveSolutionCatalog(type)}
          isAppUnlocked={isAppUnlocked}
        />

        {/* Workflow 4-Step Process Section */}
        <WorkflowSection lang={lang} />

        {/* Illustrated Articles & Workflow Step Guides Section */}
        <ArticlesSection
          phone={PHONE_NUMBER}
          selectedArticleId={selectedArticleId}
          lang={lang}
          articles={allArticles}
        />

        {/* Dedicated Official Android App Download Section (APK v2.2) */}
        <AppDownloadSection
          lang={lang}
          onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
          onOpenPinModal={() => setIsPinModalOpen(true)}
          isAppUnlocked={isAppUnlocked}
        />

        {/* Testimonials and Trust Stories */}
        <TestimonialsSection lang={lang} />

        {/* Contact and Direct Consultation Section */}
        <ContactSection phone={PHONE_NUMBER} lang={lang} />

        {/* Bottom Programming Highlights, Action Controls, Social Bar & Trust Statistics Section */}
        <ProgrammingHighlightsSection
          lang={lang}
          phone={PHONE_NUMBER}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenOrderModal={handleOpenOrderModal}
          onOpenProgrammingStore={openProgrammingStore}
          onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
          onOpenPinModal={() => setIsPinModalOpen(true)}
          isAppUnlocked={isAppUnlocked}
          statsOrdersCompleted={settings.statsOrdersCompleted}
          statsSuccessRate={settings.statsSuccessRate}
          statsSupportAvailability={settings.statsSupportAvailability}
        />

      </main>

      {/* Footer with links, phone number and copyright */}
      <Footer
        phone={PHONE_NUMBER}
        onSelectCategory={(cat) => openProgrammingStore(cat)}
        lang={lang}
        onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
        appName={settings.appName}
        appSlogan={settings.appSlogan}
      />

      {/* Floating Action Bar with Phone & WhatsApp 785502919 */}
      <SocialFloatingBar 
        phone={PHONE_NUMBER} 
        lang={lang} 
        onOpenPinModal={() => setIsPinModalOpen(true)}
        isAppUnlocked={isAppUnlocked}
      />

      {/* Native Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        lang={lang}
        phone={PHONE_NUMBER}
        onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
        onOpenProgrammingStore={() => openProgrammingStore('all')}
        onOpenSidebar={() => {
          window.dispatchEvent(new CustomEvent('raqeeb:open_sidebar'));
        }}
      />

      {/* Programming Store Modal (Houses recovery, unlocking, software & service ordering) */}
      <ProgrammingStoreModal
        isOpen={isProgrammingStoreOpen}
        onClose={() => setIsProgrammingStoreOpen(false)}
        lang={lang}
        phone={PHONE_NUMBER}
        services={allServices}
        categoriesList={categoriesList}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onViewDetails={(s) => setSelectedServiceForDetails(s)}
        onOrderService={(serviceTitle) => handleOpenOrderModal(serviceTitle)}
        onAddToCart={handleAddServiceToCart}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartItems}
      />

      {/* Educational Platforms & Ready Templates Showcase Modal */}
      <EducationalPlatformsModal
        isOpen={isEducationalPlatformsOpen}
        onClose={() => setIsEducationalPlatformsOpen(false)}
        lang={lang}
        phone={PHONE_NUMBER}
        onOrderTemplate={(serviceTitle) => handleOpenOrderModal(serviceTitle)}
        onAddTemplateToCart={handleAddProductToCart}
        onJumpToEduApks={() => {
          window.dispatchEvent(new CustomEvent('raqeeb:jump_edu_apks'));
        }}
      />

      {/* Ready Website Templates Modal */}
      <WebsiteTemplatesModal
        isOpen={isWebsiteTemplatesOpen}
        onClose={() => setIsWebsiteTemplatesOpen(false)}
        lang={lang}
        phone={PHONE_NUMBER}
        onOrderTemplate={(serviceTitle) => handleOpenOrderModal(serviceTitle)}
        onAddTemplateToCart={handleAddProductToCart}
      />

      {/* Ready E-Commerce, ERP & Marketing Templates Modal */}
      <SolutionTemplatesModal
        isOpen={activeSolutionCatalog !== null}
        catalogType={activeSolutionCatalog}
        onClose={() => setActiveSolutionCatalog(null)}
        lang={lang}
        phone={PHONE_NUMBER}
        onOrderTemplate={(serviceTitle) => handleOpenOrderModal(serviceTitle)}
        onAddTemplateToCart={handleAddProductToCart}
      />

      {/* Service Details & Step-by-step Modal */}
      <ServiceDetailsModal
        service={selectedServiceForDetails}
        onClose={() => setSelectedServiceForDetails(null)}
        phone={PHONE_NUMBER}
        onOpenOrderModal={handleOpenOrderModal}
        onAddToCart={handleAddServiceToCart}
        lang={lang}
      />

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        lang={lang}
        services={allServices}
        apks={allApks}
        articles={allArticles}
        cartCount={totalCartItems}
        onAddProductToCart={handleAddProductToCart}
        onAddServiceToCart={handleAddServiceToCart}
        onOrderService={handleOpenOrderModal}
        onViewServiceDetails={(s) => setSelectedServiceForDetails(s)}
        onOpenSolutionCatalog={(type) => setActiveSolutionCatalog(type)}
        onOpenWebsiteTemplates={() => setIsWebsiteTemplatesOpen(true)}
        onOpenEducationalPlatforms={() => setIsEducationalPlatformsOpen(true)}
        onSelectArticle={handleSelectArticleFromNav}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Unified Shopping Cart & Services Checkout Drawer */}
      <StoreCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        lang={lang}
        phone={PHONE_NUMBER}
      />

      {/* Quick Cart Add Confirmation Toast with Direct "Continue Purchase" Button */}
      {cartToastTitle && (
        <div
          className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-[95] flex justify-center sm:justify-end pointer-events-none"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="pointer-events-auto flex items-center gap-3 bg-[#0A2351] text-white border border-blue-400/40 rounded-2xl px-4 py-3 shadow-2xl max-w-md w-full sm:w-auto animate-in slide-in-from-bottom-3 duration-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-black truncate">{cartToastTitle}</div>
              <div className="text-[11px] text-blue-200">
                {lang === 'ar' ? 'أُضيف إلى السلة بنجاح' : 'Added to your cart'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartToastTitle(null);
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black shrink-0 transition cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'متابعة الشراء' : 'Checkout'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Request & WhatsApp Order Modal */}
      <RequestServiceModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        phone={PHONE_NUMBER}
        initialServiceTitle={orderModalServiceTitle}
        lang={lang}
      />

      {/* Official Android App Download & QR Modal */}
      <AppDownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        lang={lang}
      />

      {/* 4-Digit PIN Security & Activation Modal */}
      <PinActivationModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        phone={PHONE_NUMBER}
        lang={lang}
        onActivatedSuccess={() => {
          setIsAppUnlocked(true);
        }}
      />

    </div>
  );
}
