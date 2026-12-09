import React, { useState, useRef, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  ChevronDown, 
  ShieldCheck, 
  Radio, 
  Lock, 
  UserCheck, 
  HardDrive, 
  Code, 
  TrendingUp, 
  Menu, 
  X, 
  Copy, 
  Check, 
  Layers,
  Globe,
  Download,
  Smartphone,
  Gamepad2,
  Search,
  ArrowRight,
  ArrowLeft,
  ShoppingCart,
  ShoppingBag,
  GraduationCap,
  Store,
  BarChart3,
  Megaphone,
  Award,
  BookOpen
} from 'lucide-react';
import { ServiceCategory, Language } from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { ARTICLES_DATA_EN } from '../data/articlesDataEn';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { APK_DOWNLOAD_URL } from './AppDownloadModal';
import { getStoredCategories, CategoryOrderItem } from '../utils/adminStorage';
import { OWNER_SOCIAL_LINKS, getSocialIconComponent } from './OwnerSocialIcons';
import { SolutionCatalogType } from '../data/solutionTemplatesData';

interface NavbarProps {
  activeCategory: ServiceCategory;
  onSelectCategory: (cat: ServiceCategory) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenOrderModal: (serviceTitle?: string) => void;
  onOpenProgrammingStore: (cat?: ServiceCategory) => void;
  onOpenEducationalPlatforms?: () => void;
  onOpenWebsiteTemplates?: () => void;
  onOpenSolutionCatalog?: (type: SolutionCatalogType) => void;
  phone: string;
  lang: Language;
  onToggleLanguage: () => void;
  onOpenDownloadModal: () => void;
  categoriesList?: CategoryOrderItem[];
  appName?: string;
  appSlogan?: string;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectArticle,
  onOpenOrderModal,
  onOpenProgrammingStore,
  onOpenEducationalPlatforms,
  onOpenWebsiteTemplates,
  onOpenSolutionCatalog,
  phone,
  lang,
  onToggleLanguage,
  onOpenDownloadModal,
  categoriesList,
  appName,
  appSlogan,
  onOpenSearch,
  onOpenCart,
  cartCount
}) => {
  const t = UI_TRANSLATIONS[lang];
  const isAr = lang === 'ar';
  const categories = categoriesList && categoriesList.length > 0 
    ? categoriesList 
    : getStoredCategories(lang);
  const articles = isAr ? ARTICLES_DATA : ARTICLES_DATA_EN;

  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [articlesDropdownOpen, setArticlesDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesRef = useRef<HTMLDivElement>(null);
  const articlesRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
      if (articlesRef.current && !articlesRef.current.contains(event.target as Node)) {
        setArticlesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Listen for global open sidebar event (e.g. from mobile bottom nav or banners)
  useEffect(() => {
    const handleOpenEvent = () => setSidebarOpen(true);
    window.addEventListener('raqeeb:open_sidebar', handleOpenEvent);
    return () => window.removeEventListener('raqeeb:open_sidebar', handleOpenEvent);
  }, []);

  // Prevent background scroll when sidebar drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryIcon = (id: ServiceCategory) => {
    switch (id) {
      case 'unlocking': return <Radio className="w-4 h-4 text-[#3B82F6]" />;
      case 'screen_locks': return <Lock className="w-4 h-4 text-[#3B82F6]" />;
      case 'account_recovery': return <UserCheck className="w-4 h-4 text-[#3B82F6]" />;
      case 'data_recovery': return <HardDrive className="w-4 h-4 text-[#3B82F6]" />;
      case 'programming': return <Code className="w-4 h-4 text-[#3B82F6]" />;
      case 'marketing': return <TrendingUp className="w-4 h-4 text-[#3B82F6]" />;
      default: return <Layers className="w-4 h-4 text-[#3B82F6]" />;
    }
  };

  return (
    <header 
      className="sticky top-0 z-50 text-white shadow-xl border-b border-blue-900/50 transition-colors select-none"
      style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
    >
      
      {/* Top Mini Contact Ribbon */}
      <div 
        className="border-b border-blue-900/40 text-xs py-1.5 px-3 sm:px-4"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.22)' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-blue-100/90">
          
          {/* Guarantee / Title Badge */}
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="flex items-center gap-1.5 text-blue-300 font-bold truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span className="text-[11px] sm:text-xs truncate">{t.topRibbon}</span>
            </span>
          </div>

          {/* Quick Contact & Official Channels in Ribbon */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Phone Number */}
            <div className="hidden sm:flex items-center gap-1.5 bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-800/40">
              <Phone className="w-3 h-3 text-[#3B82F6]" />
              <a 
                href={`tel:${phone}`} 
                dir="ltr"
                className="font-mono font-bold text-white hover:text-blue-300 transition text-[11px] tabular-nums"
              >
                {phone}
              </a>
              <button 
                onClick={handleCopyPhone}
                className="hover:text-white text-blue-300 transition cursor-pointer p-0.5"
                title={t.copyNumber}
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>

            {/* Direct WhatsApp */}
            <a 
              href={`https://wa.me/967${phone}`} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1 bg-[#22C55E]/90 hover:bg-[#16A34A] text-white px-2.5 py-0.5 rounded-full font-bold text-[11px] transition shadow-sm"
            >
              <MessageSquare className="w-3 h-3" />
              <span className="hidden xs:inline">{t.whatsapp}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div className="relative flex items-center gap-2 sm:gap-3 min-w-0 shrink max-w-[140px] xs:max-w-[200px] sm:max-w-none">
            <button
              onClick={handleLogoClick}
              type="button"
              className="flex items-center gap-2 sm:gap-3 group text-right cursor-pointer select-none bg-transparent border-none p-0 focus:outline-none min-w-0"
              title={isAr ? 'شعار متجر رقيب برو' : 'Rqeeb Pro Store Logo'}
            >
              {/* Official Brand Logo */}
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-md shadow-amber-500/20 group-hover:shadow-amber-500/40 group-hover:scale-105 transition-all shrink-0">
                <img 
                  src="/assets/aistudio/1796761209584_4d954da4.jpg" 
                  alt={appName && isAr ? appName : t.brandName}
                  className="w-full h-full object-cover rounded-full bg-white"
                  loading="eager"
                />
              </div>
              <div className="flex flex-col min-w-0 truncate">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-sm xs:text-base sm:text-xl lg:text-2xl font-black tracking-tight text-white group-hover:text-blue-200 transition truncate">
                    {appName && isAr ? appName : t.brandName}
                  </span>
                  <span className="hidden sm:inline-block text-[9px] sm:text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-blue-500/30 text-blue-200 border border-blue-400/30 shrink-0">
                    {t.brandBadge}
                  </span>
                </div>
                <span className="text-[10px] sm:text-xs text-blue-200/80 font-medium truncate hidden sm:block">
                  {appSlogan && isAr ? appSlogan : t.brandSub}
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links & Dropdowns (Clean White Links) */}
          <nav className="hidden lg:flex items-center gap-1">
            <a 
              href="#home" 
              className="px-3 py-2 text-sm font-bold text-white hover:text-blue-300 rounded-lg hover:bg-blue-900/30 transition"
            >
              {t.home}
            </a>

            {/* APK Apps & Games Store Navigation Link */}
            <a 
              href="#apk-store-section" 
              className="px-3 py-2 text-sm font-bold text-blue-200 hover:text-white rounded-lg hover:bg-blue-900/40 transition flex items-center gap-1.5"
            >
              <Gamepad2 className="w-4 h-4 text-[#3B82F6]" />
              <span>{isAr ? 'متجر تطبيقات وألعاب APK' : 'APK Store'}</span>
              <span className="text-[9px] bg-emerald-600 text-white px-1.5 py-0.5 rounded-full font-bold">APK</span>
            </a>

            {/* Programming Store Button */}
            <button
              type="button"
              onClick={() => onOpenProgrammingStore('all')}
              className="px-3 py-2 text-sm font-bold text-cyan-200 hover:text-white rounded-lg bg-blue-900/40 hover:bg-blue-800/60 border border-blue-700/40 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Code className="w-4 h-4 text-cyan-300" />
              <span>{t.programmingStore}</span>
            </button>

            {/* Dropdown 1: Categories & Services inside Programming Store */}
            <div className="relative" ref={servicesRef}>
              <button
                onClick={() => {
                  setServicesDropdownOpen(!servicesDropdownOpen);
                  setArticlesDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-white hover:text-blue-300 rounded-lg hover:bg-blue-900/30 transition group cursor-pointer"
              >
                <span>{t.serviceCategories}</span>
                <ChevronDown className={`w-4 h-4 text-blue-300 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-white' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div className={`absolute top-full ${isAr ? 'right-0' : 'left-0'} mt-2 w-80 bg-white border border-[#DBEAFE] rounded-2xl shadow-2xl p-2 z-50 text-[#0F172A]`}>
                  <div className="text-[11px] font-bold text-[#64748B] px-3 py-1.5 border-b border-[#DBEAFE]">
                    {t.programmingStore}
                  </div>
                  <div className="mt-1 space-y-1">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setServicesDropdownOpen(false);
                          onOpenProgrammingStore(cat.id);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-[#0F172A] hover:bg-blue-50 rounded-xl transition cursor-pointer ${isAr ? 'text-right' : 'text-left'}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="p-1.5 rounded-lg bg-blue-50 text-[#3B82F6]">
                            {getCategoryIcon(cat.id)}
                          </span>
                          <span>{cat.name}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-[#2563EB] font-bold">
                          {cat.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown 2: Articles and Guides */}
            <div className="relative" ref={articlesRef}>
              <button
                onClick={() => {
                  setArticlesDropdownOpen(!articlesDropdownOpen);
                  setServicesDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-white hover:text-blue-300 rounded-lg hover:bg-blue-900/30 transition group cursor-pointer"
              >
                <span>{t.articlesAndGuides}</span>
                <ChevronDown className={`w-4 h-4 text-blue-300 transition-transform duration-200 ${articlesDropdownOpen ? 'rotate-180 text-white' : ''}`} />
              </button>

              {articlesDropdownOpen && (
                <div className={`absolute top-full ${isAr ? 'right-0' : 'left-0'} mt-2 w-80 bg-white border border-[#DBEAFE] rounded-2xl shadow-2xl p-2 z-50 text-[#0F172A]`}>
                  <div className="text-[11px] font-bold text-[#64748B] px-3 py-1.5 border-b border-[#DBEAFE]">
                    {t.articlesAndGuides}
                  </div>
                  <div className="mt-1 space-y-1 max-h-72 overflow-y-auto">
                    {articles.map((art) => (
                      <button
                        key={art.id}
                        onClick={() => {
                          onSelectArticle(art.id);
                          setArticlesDropdownOpen(false);
                          const el = document.getElementById('articles-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-full p-2.5 rounded-xl hover:bg-blue-50 transition ${isAr ? 'text-right' : 'text-left'}`}
                      >
                        <div className="text-xs font-bold text-[#0F172A] line-clamp-1">{art.title}</div>
                        <div className="text-[10px] text-[#64748B] mt-0.5">{art.category} • {art.readTime}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a 
              href="#process-section" 
              className="px-3 py-2 text-sm font-bold text-white hover:text-blue-300 rounded-lg hover:bg-blue-900/30 transition"
            >
              {t.howWeWork}
            </a>

            <a 
              href="#contact-section" 
              className="px-3 py-2 text-sm font-bold text-white hover:text-blue-300 rounded-lg hover:bg-blue-900/30 transition"
            >
              {t.contactUs}
            </a>
          </nav>

          {/* Right Header Controls (Search + Cart + Sidebar Drawer Toggle + Language + Download APK) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 z-20">
            
            {/* GLOBAL SEARCH ICON BUTTON */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-950/80 hover:bg-blue-900 text-cyan-200 hover:text-white border border-blue-700/50 transition cursor-pointer active:scale-95 shrink-0"
              title={isAr ? 'البحث عن أي منتج أو خدمة أو تطبيق' : 'Search anything'}
              aria-label={isAr ? 'بحث شامل' : 'Global search'}
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* UNIFIED CART ICON BUTTON */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center justify-center gap-1.5 px-2.5 h-10 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white border border-indigo-400/50 text-xs font-bold transition cursor-pointer shadow-md active:scale-95 shrink-0"
              title={isAr ? 'سلة المشتريات والخدمات — متابعة الشراء' : 'Cart & Continue Purchase'}
              aria-label={isAr ? 'سلة المشتريات' : 'Shopping Cart'}
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xl:inline">{isAr ? 'السلة' : 'Cart'}</span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black inline-flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {/* UNIFIED SIDEBAR TOGGLE BUTTON: ALWAYS PROMINENT ON MOBILE & DESKTOP! */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white border border-blue-400/40 text-xs font-bold transition cursor-pointer shadow-md shadow-blue-950/40 active:scale-95 shrink-0 min-h-[40px]"
              title={isAr ? 'فتح القائمة الجانبية الشاملة' : 'Open Comprehensive Sidebar'}
              aria-label="Open sidebar menu"
              id="mobile-main-hamburger-menu"
            >
              <Menu className="w-5 h-5 text-white" />
              <span className="hidden sm:inline">{isAr ? 'القائمة' : 'Menu'}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={onToggleLanguage}
              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-blue-950/80 hover:bg-blue-900 text-blue-200 hover:text-white border border-blue-700/50 text-xs font-bold transition flex items-center gap-1 cursor-pointer shrink-0 min-h-[40px]"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-300" />
              <span className="hidden xs:inline">{lang === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            {/* Official Android APK Download Button */}
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold shadow-md shadow-emerald-900/30 transition cursor-pointer shrink-0"
            >
              <Smartphone className="w-4 h-4" />
              <span>{isAr ? 'تحميل APK' : 'Download APK'}</span>
              <span className="text-[9px] bg-emerald-950/40 px-1.5 py-0.5 rounded font-mono font-bold">v2.2</span>
            </a>

            {/* Direct Order Modal CTA */}
            <button
              onClick={() => onOpenOrderModal()}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition cursor-pointer shrink-0"
            >
              <span>{t.requestService}</span>
            </button>

          </div>

        </div>
      </div>

      {/* =========================================================================
          STOREFRONT SIDEBAR DRAWER (E-Commerce & Tech Store Navigation)
          ========================================================================= */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-200">
          
          {/* Backdrop overlay */}
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs cursor-pointer"
          />

          {/* Slide-over Store Drawer Panel */}
          <aside 
            aria-label={isAr ? 'قائمة المتجر' : 'Store Menu'}
            className={`relative w-[88vw] max-w-md h-full bg-[#F8FAFF] text-[#0F172A] border-s border-blue-100 shadow-2xl flex flex-col z-10 overflow-hidden ${isAr ? 'text-right' : 'text-left'}`}
            dir={isAr ? 'rtl' : 'ltr'}
          >
            {/* Branded Store Header */}
            <div 
              className="px-5 py-4 text-white border-b border-blue-900/30 flex items-center justify-between gap-3 shrink-0"
              style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-sm shrink-0">
                  <img 
                    src="/assets/aistudio/1796761209584_4d954da4.jpg" 
                    alt={appName && isAr ? appName : t.brandName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full bg-white"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-black text-white truncate">
                    {appName && isAr ? appName : t.brandName}
                  </h3>
                  <p className="text-[11px] text-blue-200/85 truncate">
                    {isAr ? 'المركز التقني والتجاري الأول في اليمن' : 'The #1 Tech & Commercial Center in Yemen'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onToggleLanguage}
                  className="px-2.5 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 text-xs font-bold transition cursor-pointer"
                  title={isAr ? 'تغيير اللغة' : 'Switch Language'}
                >
                  {lang === 'ar' ? 'EN' : 'عربي'}
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label={isAr ? 'إغلاق القائمة' : 'Close sidebar'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Search & Shopping Cart Bar */}
            <div className="p-4 bg-white border-b border-slate-200/80 space-y-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-blue-50/70 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-semibold transition cursor-pointer"
              >
                <span className="flex items-center gap-2 truncate">
                  <Search className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="truncate">
                    {isAr ? 'ابحث عن منتج، تطبيق، خدمة أو قالب...' : 'Search products, apps, services, templates...'}
                  </span>
                </span>
                <span className="text-[10px] font-bold text-[#2563EB] shrink-0">
                  {isAr ? 'بحث' : 'Search'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onOpenCart();
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-sm transition cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-bold">
                  <ShoppingCart className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'سلة المشتريات والخدمات' : 'Shopping & Service Cart'}</span>
                </span>
                <span className="flex items-center gap-2 text-xs font-black tabular-nums">
                  <span>{cartCount > 0 ? (isAr ? `${cartCount} عنصر • متابعة الشراء` : `${cartCount} • Checkout`) : (isAr ? 'فتح السلة' : 'Open Cart')}</span>
                  {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </span>
              </button>
            </div>

            {/* Scrollable Store Directory */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">

              {/* Section 1: Store Departments & Solutions */}
              <div className="space-y-2">
                <div className="px-1 text-xs font-bold text-slate-500">
                  {isAr ? 'أقسام المتجر والمنصات' : 'Store Departments & Solutions'}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 overflow-hidden shadow-2xs">
                  <a
                    href="#store-products-header"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-4 h-4" />
                      </span>
                      <span>{isAr ? 'متجر المنتجات والإلكترونيات' : 'Products & Electronics Store'}</span>
                    </span>
                    {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                  </a>

                  <a
                    href="#store-apk-grid"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Gamepad2 className="w-4 h-4" />
                      </span>
                      <span>{isAr ? 'تطبيقات وألعاب الأندرويد (APK)' : 'Android Apps & Games (APK)'}</span>
                    </span>
                    {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onOpenProgrammingStore('all');
                    }}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <Code className="w-4 h-4" />
                      </span>
                      <span>{t.programmingStore}</span>
                    </span>
                    {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                  </button>

                  {onOpenEducationalPlatforms && (
                    <button
                      type="button"
                      onClick={() => {
                        setSidebarOpen(false);
                        onOpenEducationalPlatforms();
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-4 h-4" />
                        </span>
                        <span>{isAr ? 'المنصات التعليمية والنماذج الجاهزة' : 'Educational Platforms & Models'}</span>
                      </span>
                      {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                    </button>
                  )}

                  {onOpenWebsiteTemplates && (
                    <button
                      type="button"
                      onClick={() => {
                        setSidebarOpen(false);
                        onOpenWebsiteTemplates();
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center shrink-0">
                          <Globe className="w-4 h-4" />
                        </span>
                        <span>{isAr ? 'قوالب مواقع ويب جاهزة' : 'Ready Website Templates'}</span>
                      </span>
                      {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                    </button>
                  )}

                  {onOpenSolutionCatalog && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setSidebarOpen(false);
                          onOpenSolutionCatalog('ecommerce');
                        }}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                            <Store className="w-4 h-4" />
                          </span>
                          <span>{isAr ? 'نماذج المتاجر الإلكترونية' : 'E-Commerce Templates'}</span>
                        </span>
                        {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSidebarOpen(false);
                          onOpenSolutionCatalog('erp');
                        }}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                            <BarChart3 className="w-4 h-4" />
                          </span>
                          <span>{isAr ? 'الأنظمة الإدارية والمحاسبية' : 'ERP & Accounting Systems'}</span>
                        </span>
                        {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSidebarOpen(false);
                          onOpenSolutionCatalog('marketing');
                        }}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                            <Megaphone className="w-4 h-4" />
                          </span>
                          <span>{isAr ? 'التسويق الرقمي وإدارة الحملات' : 'Digital Marketing & Ads'}</span>
                        </span>
                        {isAr ? <ArrowLeft className="w-4 h-4 text-slate-400" /> : <ArrowRight className="w-4 h-4 text-slate-400" />}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Section 2: Technical Service Categories */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1 text-xs font-bold text-slate-500">
                  <span>{isAr ? 'تصنيفات الخدمات التقنية' : 'Technical Service Categories'}</span>
                  <span className="tabular-nums">{categories.length}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSidebarOpen(false);
                        onOpenProgrammingStore(cat.id);
                      }}
                      className={`p-2.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 flex items-center justify-between gap-2 border border-slate-200 hover:border-blue-300 transition cursor-pointer text-xs font-bold shadow-2xs ${isAr ? 'text-right' : 'text-left'}`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        {getCategoryIcon(cat.id)}
                        <span className="truncate">{cat.name}</span>
                      </span>
                      <span className="text-[11px] text-[#2563EB] font-bold tabular-nums shrink-0">
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 3: Site Navigation Links */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href="#home"
                  onClick={() => setSidebarOpen(false)}
                  className="py-2.5 px-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-[#2563EB] text-[11px] font-bold text-center transition"
                >
                  {t.home}
                </a>
                <a
                  href="#process-section"
                  onClick={() => setSidebarOpen(false)}
                  className="py-2.5 px-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-[#2563EB] text-[11px] font-bold text-center transition flex items-center justify-center gap-1"
                >
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t.howWeWork}</span>
                </a>
                <a
                  href="#articles-section"
                  onClick={() => setSidebarOpen(false)}
                  className="py-2.5 px-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-[#2563EB] text-[11px] font-bold text-center transition flex items-center justify-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{isAr ? 'المقالات' : 'Guides'}</span>
                </a>
              </div>

              {/* Section 4: Official Android App Compact Banner */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {isAr ? 'تطبيق متجر رقيب للأندرويد' : 'Rqeeb Store Android App'}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {isAr ? 'تصفح وطلب أسرع من جوالك' : 'Fast mobile store access'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={APK_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSidebarOpen(false)}
                    className="px-3 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold inline-flex items-center gap-1 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>APK</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onOpenDownloadModal();
                    }}
                    className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                  >
                    QR
                  </button>
                </div>
              </div>

              {/* Section 5: Direct Contact & Social Channels */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">
                    {isAr ? 'خدمة العملاء والتواصل المباشر' : 'Customer Support & Direct Contact'}
                  </span>
                  <a
                    href="https://www.rqeebpro.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-mono font-bold text-[#2563EB] hover:underline text-[11px]"
                  >
                    www.rqeebpro.online
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onOpenOrderModal();
                    }}
                    className="py-2.5 px-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold text-center transition cursor-pointer"
                  >
                    {t.requestService}
                  </button>

                  <a
                    href={`https://wa.me/967${phone}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t.whatsapp}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2 text-slate-700 font-mono font-bold tabular-nums" dir="ltr">
                    <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                    <a href={`tel:${phone}`} className="hover:text-[#2563EB]">{phone}</a>
                    <span className="text-slate-300">/</span>
                    <a href="tel:785500075" className="hover:text-[#2563EB]">785500075</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {OWNER_SOCIAL_LINKS.map((item) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={isAr ? item.name : item.nameEn}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white hover:opacity-90 transition"
                        style={{ backgroundColor: item.badgeColor }}
                      >
                        {getSocialIconComponent(item.id, 'w-3.5 h-3.5 text-white')}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </aside>

        </div>
      )}

    </header>
  );
};
