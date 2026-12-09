import React, { useState } from 'react';
import {
  Settings,
  Gamepad2,
  GraduationCap,
  Smartphone,
  Tablet,
  Monitor,
  Download,
  Tag,
  Code,
  Rocket,
  Search,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  CheckCircle2,
  Flame,
  Landmark,
  Globe,
  Store,
  Calculator,
  Megaphone,
  ShieldCheck
} from 'lucide-react';
import { ApkItem, Language } from '../types';
import { STORE_PROMO_RACING_IMG } from '../data/storeProductsData';
import { SolutionCatalogType } from '../data/solutionTemplatesData';
import { ApkIconRenderer } from './ProductCustomArtwork';

interface StoreHeroShowcaseProps {
  lang: Language;
  apks: ApkItem[];
  onFilterApks: (filter: 'all' | 'apps' | 'games' | 'tools') => void;
  onScrollToApks: () => void;
  onScrollToProducts: () => void;
  onFocusSearch: () => void;
  onSelectApk: (apk: ApkItem) => void;
  onRequestCustomApp: () => void;
  onOrderService?: (serviceTitle: string) => void;
  onOpenProgrammingStore?: () => void;
  onOpenEducationalPlatforms?: () => void;
  onOpenWebsiteTemplates?: () => void;
  onOpenSolutionCatalog?: (type: SolutionCatalogType) => void;
  phone: string;
}

export const StoreHeroShowcase: React.FC<StoreHeroShowcaseProps> = ({
  lang,
  apks,
  onFilterApks,
  onScrollToApks,
  onScrollToProducts,
  onFocusSearch,
  onSelectApk,
  onRequestCustomApp,
  onOrderService,
  onOpenProgrammingStore,
  onOpenEducationalPlatforms,
  onOpenWebsiteTemplates,
  onOpenSolutionCatalog
}) => {
  const isAr = lang === 'ar';
  const [phoneSearch, setPhoneSearch] = useState('');

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const filteredPhoneApps = apks.filter((a) => {
    if (!phoneSearch.trim()) return true;
    const q = phoneSearch.toLowerCase();
    return a.title.toLowerCase().includes(q) || a.categoryName.toLowerCase().includes(q);
  });

  const latestPhoneApps = filteredPhoneApps.slice(0, 4);
  const topDownloadedApps = [...filteredPhoneApps]
    .sort((a, b) => b.downloadsCount - a.downloadsCount)
    .slice(0, 4);

  const racingApk = apks.find((a) => a.id === 'racing-game-pro') || apks.find((a) => a.category === 'games') || apks[0];

  const handleCategoryJump = (filter: 'all' | 'apps' | 'games' | 'tools') => {
    onFilterApks(filter);
    onScrollToApks();
  };

  return (
    <div
      className="rounded-3xl bg-gradient-to-b from-white via-[#F4F9FF] to-[#EAF3FF] border border-blue-100/90 shadow-[0_12px_40px_rgba(37,99,235,0.08)] p-4 sm:p-8 lg:p-10 mb-12 relative overflow-hidden"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Subtle Ambient Sky Wash */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 -right-24 w-80 h-80 bg-sky-200/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6 sm:space-y-8">
        {/* Top Store Brand Header */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-start">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-0.5 bg-gradient-to-br from-amber-400 via-amber-200 to-blue-600 shadow-lg shrink-0 overflow-hidden">
            <img
              src="/assets/aistudio/1796761209584_4d954da4.jpg"
              alt={isAr ? 'متجر رقيب برو' : 'Rqeeb Pro Store'}
              className="w-full h-full object-cover rounded-xl bg-white"
            />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
              {isAr ? 'متجر رقيب برو للتطبيقات والمنتجات' : 'Rqeeb Pro Store & Apps'}
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#1E3A8A]">
              Rqeeb Pro Store • {isAr ? 'كل ما تحتاجه من تطبيقات أندرويد ومنتجات في مكان واحد' : 'All the Android apps & gear you need in one place'}
            </p>
          </div>
        </div>

        {/* Category & Digital Solutions Feature Cards */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {/* Card 1: Service Apps */}
          <button
            type="button"
            onClick={() => handleCategoryJump('tools')}
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center group-hover:scale-105 transition">
              <Settings className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'تطبيقات خدمية' : 'Utility Apps'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? 'خدمات رقمية متكاملة' : 'Complete digital tools'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 2: Fun Games */}
          <button
            type="button"
            onClick={() => handleCategoryJump('games')}
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition">
              <Gamepad2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'ألعاب ممتعة' : 'Fun Games'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? 'العب وتعلم واستمتع' : 'Play, learn & enjoy'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 3: Educational Platforms */}
          <button
            type="button"
            onClick={() => (onOpenEducationalPlatforms ? onOpenEducationalPlatforms() : handleCategoryJump('apps'))}
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:scale-105 transition">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'منصات تعليمية' : 'Edu Platforms'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? 'منصات ونماذج جاهزة' : 'Platforms & templates'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 4: Android Apps */}
          <button
            type="button"
            onClick={() => handleCategoryJump('all')}
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 text-[#22C55E] flex items-center justify-center group-hover:scale-105 transition">
              <Smartphone className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'تطبيقات أندرويد' : 'Android Apps'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? 'تطبيقات مميزة ومفيدة' : 'Featured & verified'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 5: Websites */}
          <button
            type="button"
            onClick={() =>
              onOpenWebsiteTemplates
                ? onOpenWebsiteTemplates()
                : onOrderService
                ? onOrderService(isAr ? 'مواقع ويب - تصميم وبرمجة احترافية' : 'Custom Websites Development')
                : onOpenProgrammingStore?.()
            }
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:scale-105 transition">
              <Globe className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'مواقع ويب' : 'Websites'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? '6 قوالب مواقع جاهزة' : '6 ready web templates'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 6: Online Stores */}
          <button
            type="button"
            onClick={() =>
              onOpenSolutionCatalog
                ? onOpenSolutionCatalog('ecommerce')
                : onOrderService
                ? onOrderService(isAr ? 'متاجر إلكترونية متكاملة' : 'E-Commerce Online Store')
                : onOpenProgrammingStore?.()
            }
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center group-hover:scale-105 transition">
              <Store className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'متاجر إلكترونية' : 'Online Stores'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? '4 قوالب متاجر جاهزة' : '4 ready store templates'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 7: Admin & Accounting Systems */}
          <button
            type="button"
            onClick={() =>
              onOpenSolutionCatalog
                ? onOpenSolutionCatalog('erp')
                : onOrderService
                ? onOrderService(isAr ? 'أنظمة إدارية ومحاسبية متكاملة' : 'ERP & Accounting Systems')
                : onOpenProgrammingStore?.()
            }
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition">
              <Calculator className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'أنظمة إدارية ومحاسبية' : 'Admin & Accounting'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? '4 أنظمة إدارية جاهزة' : '4 ready ERP templates'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 8: Digital Marketing */}
          <button
            type="button"
            onClick={() =>
              onOpenSolutionCatalog
                ? onOpenSolutionCatalog('marketing')
                : onOrderService
                ? onOrderService(isAr ? 'تسويق رقمي وحملات إعلانية ممولة' : 'Digital Marketing & Ad Campaigns')
                : onOpenProgrammingStore?.()
            }
            className="w-[calc(50%-6px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition">
              <Megaphone className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'تسويق رقمي' : 'Digital Marketing'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? '4 نماذج حملات جاهزة' : '4 marketing kits'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>

          {/* Card 9: Cybersecurity Services */}
          <button
            type="button"
            onClick={() =>
              onOrderService
                ? onOrderService(isAr ? 'خدمات أمن سيبراني وحماية الأنظمة' : 'Cybersecurity & Protection Services')
                : onOpenProgrammingStore?.()
            }
            className="w-full sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] group bg-white rounded-2xl border border-blue-100 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center justify-between gap-3"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-105 transition">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'خدمات أمن سيبراني' : 'Cybersecurity'}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                <span>{isAr ? 'فحص ثغرات وحماية متقدمة' : 'Security audits & defense'}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white inline-flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Android Device Compatibility Strip */}
        <div className="bg-white/95 rounded-2xl border border-blue-100 px-4 sm:px-6 py-3.5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#22C55E] flex items-center justify-center shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-black text-[#0F172A]">
                {isAr ? 'متوافقة مع أجهزة الأندرويد' : 'Compatible with Android Devices'}
              </div>
              <div className="text-xs text-slate-500">
                {isAr ? 'تثبيت مباشر بصيغة APK وفحص أمني معتمد' : 'Direct APK installation with verified security scan'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-xs font-bold text-slate-700">
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#2563EB]" />
              <span>{isAr ? 'هواتف' : 'Phones'}</span>
            </div>
            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <Tablet className="w-4 h-4 text-[#2563EB]" />
              <span>{isAr ? 'أجهزة لوحية' : 'Tablets'}</span>
            </div>
            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <Monitor className="w-4 h-4 text-[#2563EB]" />
              <span>{isAr ? 'أجهزة ذكية' : 'Smart Devices'}</span>
            </div>
          </div>
        </div>

        {/* Store Action Controls Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onScrollToApks}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'تحميل التطبيقات إلى الهاتف' : 'Download Apps to Phone'}</span>
          </button>

          <button
            type="button"
            onClick={onScrollToProducts}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] hover:from-[#5B21B6] hover:to-[#4338CA] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Tag className="w-4 h-4" />
            <span>{isAr ? 'متجر الأجهزة والمنتجات' : 'Devices & Products Store'}</span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenProgrammingStore ? onOpenProgrammingStore() : onRequestCustomApp())}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Code className="w-4 h-4" />
            <span>{isAr ? 'متجر البرمجة وطلب الخدمة' : 'Programming Store'}</span>
          </button>

          <button
            type="button"
            onClick={onRequestCustomApp}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50 text-[#0F172A] border border-blue-200 text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Rocket className="w-4 h-4 text-[#2563EB]" />
            <span>{isAr ? 'نشر تطبيقك في المتجر' : 'Publish Your App'}</span>
          </button>

          <button
            type="button"
            onClick={onFocusSearch}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50 text-[#0F172A] border border-blue-200 text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#2563EB]" />
            <span>{isAr ? 'البحث في المتجر' : 'Search Store'}</span>
          </button>
        </div>

        {/* Interactive Phone Mockup + Side Promo Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          {/* Interactive Smartphone Store Frame */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-[360px] rounded-[2.5rem] bg-[#0B1120] p-2.5 shadow-2xl border-4 border-slate-800 relative">
              {/* Phone Screen */}
              <div className="bg-[#F8FAFF] rounded-[2rem] overflow-hidden border border-slate-200">
                {/* Status bar */}
                <div className="px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-bold text-slate-600">
                  <span className="tabular-nums">13:33</span>
                  <div className="w-16 h-3.5 rounded-full bg-slate-900" />
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <span className="w-3.5 h-2 rounded-xs bg-emerald-500 inline-block" />
                  </div>
                </div>

                {/* Mini Store Header */}
                <div className="px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-sm flex items-center justify-center shadow-xs">
                      R
                    </div>
                    <div>
                      <div className="text-[11px] font-black text-slate-900 leading-tight">Rqeeb Pro Apps</div>
                      <div className="text-[10px] font-bold text-blue-600 leading-tight">
                        {isAr ? 'تطبيقات رقيب برو' : 'Official App Store'}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {apks.length} APK
                  </span>
                </div>

                {/* Phone Search Input */}
                <div className="px-4 pb-2.5">
                  <div className="relative flex items-center bg-white border border-blue-100 rounded-full px-3 py-1.5 shadow-xs">
                    <input
                      type="text"
                      value={phoneSearch}
                      onChange={(e) => setPhoneSearch(e.target.value)}
                      placeholder={isAr ? 'ابحث عن التطبيقات...' : 'Search apps...'}
                      className="w-full text-[11px] text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
                    />
                    <Search className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  </div>
                </div>

                {/* Featured Banner inside phone */}
                <div className="px-4 pb-3">
                  <div className="rounded-2xl bg-gradient-to-r from-[#0A2351] via-[#13387D] to-[#1D4ED8] p-3.5 text-white flex items-center justify-between gap-2 relative overflow-hidden">
                    <div className="space-y-1.5 z-10">
                      <div className="text-xs font-black">{isAr ? 'تطبيقات مميزة' : 'Featured Apps'}</div>
                      <div className="text-[10px] text-blue-100">{isAr ? 'اكتشف أفضل التطبيقات' : 'Discover top releases'}</div>
                      <button
                        type="button"
                        onClick={onScrollToApks}
                        className="px-3 py-1 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-[10px] transition cursor-pointer"
                      >
                        {isAr ? 'تصفح الآن' : 'Browse Now'}
                      </button>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-lime-400 text-slate-900 flex items-center justify-center shadow-md shrink-0">
                      <Smartphone className="w-7 h-7" />
                    </div>
                  </div>
                </div>

                {/* 4 Quick Category Icons inside phone */}
                <div className="px-4 pb-3 grid grid-cols-4 gap-2 text-center">
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('games')}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                      <Gamepad2 className="w-5 h-5" />
                    </span>
                    <span className="text-[9px] font-bold text-slate-700">{isAr ? 'الألعاب' : 'Games'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => (onOpenEducationalPlatforms ? onOpenEducationalPlatforms() : handleCategoryJump('apps'))}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <span className="text-[9px] font-bold text-slate-700">{isAr ? 'التعليمية' : 'Education'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('tools')}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                      <Settings className="w-5 h-5" />
                    </span>
                    <span className="text-[9px] font-bold text-slate-700">{isAr ? 'الخدمات' : 'Tools'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('all')}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                      <LayoutGrid className="w-5 h-5" />
                    </span>
                    <span className="text-[9px] font-bold text-slate-700">{isAr ? 'جميع الأقسام' : 'All'}</span>
                  </button>
                </div>

                {/* Latest Apps Row inside phone */}
                <div className="px-4 pb-3 space-y-2">
                  <div className="text-[11px] font-black text-slate-900">
                    {isAr ? 'أحدث التطبيقات' : 'Latest Releases'}
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {latestPhoneApps.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => onSelectApk(app)}
                        className="flex flex-col items-center gap-1 text-center cursor-pointer group"
                      >
                        <ApkIconRenderer
                          iconValue={app.icon}
                          alt={app.title}
                          className="w-11 h-11 group-hover:scale-105 transition"
                        />
                        <span className="text-[9px] font-semibold text-slate-700 line-clamp-2 leading-tight">
                          {app.title.replace('تطبيق ', '')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Top Downloaded Row inside phone */}
                <div className="px-4 pb-4 space-y-2">
                  <div className="text-[11px] font-black text-slate-900">
                    {isAr ? 'الأكثر تحميلاً' : 'Most Downloaded'}
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {topDownloadedApps.map((app) => (
                      <button
                        key={`top-${app.id}`}
                        type="button"
                        onClick={() => onSelectApk(app)}
                        className="flex flex-col items-center gap-1 text-center cursor-pointer group"
                      >
                        <ApkIconRenderer
                          iconValue={app.icon}
                          alt={app.title}
                          className="w-11 h-11 group-hover:scale-105 transition"
                        />
                        <span className="text-[9px] font-semibold text-slate-700 line-clamp-2 leading-tight">
                          {app.title.replace('تطبيق ', '')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right/Left Side Promo Cards Stack */}
          <div className="lg:col-span-5 space-y-3.5">
            {/* Racing Game Featured Promo Card */}
            <button
              type="button"
              onClick={() => racingApk && onSelectApk(racingApk)}
              className="w-full relative h-32 sm:h-36 rounded-2xl overflow-hidden shadow-md group cursor-pointer block border border-amber-300/40 text-start"
            >
              <img
                src={STORE_PROMO_RACING_IMG}
                alt="Racing Game Pro"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-black tracking-wide inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  HOT
                </span>
                <span className="text-sm sm:text-base font-black text-white">
                  Racing Game Pro
                </span>
              </div>
            </button>

            {/* Blue Promo Tile */}
            <button
              type="button"
              onClick={() => handleCategoryJump('apps')}
              className="w-full p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0F4C81] to-[#1D4ED8] hover:from-[#1E3A8A] hover:to-[#2563EB] text-white shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-4 text-start"
            >
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-black leading-snug">
                  {isAr ? 'تطبيقات تعليمية واستفادة أكبر' : 'Educational Apps & Smart Learning'}
                </div>
                <div className="text-xs text-blue-100 mt-0.5">
                  {isAr ? 'بنوك أسئلة الثانوي ومساعد المعلم الذكي' : 'Secondary school banks & smart teacher tools'}
                </div>
              </div>
            </button>

            {/* Orange Promo Tile */}
            <button
              type="button"
              onClick={() => handleCategoryJump('tools')}
              className="w-full p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#F59E0B] hover:from-[#C2410C] hover:to-[#D97706] text-white shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-4 text-start"
            >
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-black leading-snug">
                  {isAr ? 'تطبيقات وخدمات تقنية مميزة' : 'Premium Utility & Tech Tools'}
                </div>
                <div className="text-xs text-amber-50 mt-0.5">
                  {isAr ? 'رقيب للهواتف، أدوات الصيانة، وشجين للسفريات' : 'Mobile tools, diagnostics, and travel apps'}
                </div>
              </div>
            </button>

            {/* Purple Promo Tile */}
            <button
              type="button"
              onClick={() => handleCategoryJump('games')}
              className="w-full p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] hover:from-[#6D28D9] hover:to-[#7E22CE] text-white shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-4 text-start"
            >
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-black leading-snug">
                  {isAr ? 'ألعاب ممتعة لجميع الأعمار' : 'Exciting Games for All Ages'}
                </div>
                <div className="text-xs text-purple-100 mt-0.5">
                  {isAr ? 'ألعاب سباق وأمان وتحدي بدون إنترنت' : 'Offline racing, puzzle & defense games'}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
