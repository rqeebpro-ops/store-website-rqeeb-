/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgrammingStoreModal } from './components/ProgrammingStoreModal';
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
import { ARTICLES_DATA_EN } from './data/articlesDataEn';
import { ServiceCategory, ServiceItem, Language } from './types';
import { checkIsAppUnlocked } from './utils/securityConfig';
import { 
  isAdminAuthenticated, 
  setAdminSession,
  getStoredServices, 
  getStoredArticles, 
  getStoredSettings,
  getStoredCategories,
  getStoredTheme,
  applyThemeToDocument
} from './utils/adminStorage';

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
  const [selectedServiceForDetails, setSelectedServiceForDetails] = useState<ServiceItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);
  const [isAppUnlocked, setIsAppUnlocked] = useState<boolean>(() => checkIsAppUnlocked());
  
  // Standalone Admin Auth State (used exclusively on admin3253.rqeebpro.store)
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => isAdminAuthenticated());

  const [orderModalServiceTitle, setOrderModalServiceTitle] = useState<string>('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  
  // Dynamic Services, Articles, and Categories loaded with localStorage persistence
  const allServices = useMemo(() => {
    return getStoredServices(lang);
  }, [lang, dataVersion]);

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
        phone={PHONE_NUMBER}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
        onOpenPinModal={() => setIsPinModalOpen(true)}
        isAppUnlocked={isAppUnlocked}
        categoriesList={categoriesList}
        appName={settings.appName}
        appSlogan={settings.appSlogan}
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
          onOpenPinModal={() => setIsPinModalOpen(true)}
          onOpenOrderModal={handleOpenOrderModal}
          onOpenProgrammingStore={() => openProgrammingStore('all')}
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
      />

      {/* Service Details & Step-by-step Modal */}
      <ServiceDetailsModal
        service={selectedServiceForDetails}
        onClose={() => setSelectedServiceForDetails(null)}
        phone={PHONE_NUMBER}
        onOpenOrderModal={handleOpenOrderModal}
        lang={lang}
      />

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
