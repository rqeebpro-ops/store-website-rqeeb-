import React from 'react';
import {
  Code,
  Radio,
  Lock,
  HardDrive,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Zap,
  Search,
  Phone,
  Send,
  Smartphone,
  Download,
  KeyRound,
  ShoppingBag
} from 'lucide-react';
import { Language, ServiceCategory } from '../types';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { APK_DOWNLOAD_URL } from './AppDownloadModal';
import { OwnerSocialBar } from './OwnerSocialIcons';

interface ProgrammingHighlightsSectionProps {
  lang: Language;
  phone: string;
  searchQuery: string;
  onSearchChange: (term: string) => void;
  onOpenOrderModal: () => void;
  onOpenProgrammingStore: (cat?: ServiceCategory) => void;
  onOpenDownloadModal?: () => void;
  onOpenPinModal?: () => void;
  isAppUnlocked?: boolean;
  statsOrdersCompleted?: string;
  statsSuccessRate?: string;
  statsSupportAvailability?: string;
}

export const ProgrammingHighlightsSection: React.FC<ProgrammingHighlightsSectionProps> = ({
  lang,
  phone,
  searchQuery,
  onSearchChange,
  onOpenOrderModal,
  onOpenProgrammingStore,
  onOpenDownloadModal,
  onOpenPinModal,
  isAppUnlocked = false,
  statsOrdersCompleted,
  statsSuccessRate,
  statsSupportAvailability
}) => {
  const isAr = lang === 'ar';
  const t = UI_TRANSLATIONS[lang];
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenProgrammingStore('all');
  };

  const stats = [
    { value: isAr && statsOrdersCompleted ? statsOrdersCompleted : '+9,850', label: t.stat1 },
    { value: isAr && statsSuccessRate ? statsSuccessRate : '100%', label: t.stat2 },
    { value: isAr && statsSupportAvailability ? statsSupportAvailability : '24/7', label: t.stat3 },
    { value: '100%', label: t.stat4 }
  ];

  const highlights: {
    cat: ServiceCategory;
    titleAr: string;
    titleEn: string;
    subAr: string;
    subEn: string;
    icon: React.ReactNode;
  }[] = [
    {
      cat: 'unlocking',
      titleAr: 'فك الشفرات',
      titleEn: 'Network Unlocking',
      subAr: 'سيرفرات رسمية فورية',
      subEn: 'Instant Official Servers',
      icon: <Radio className="w-4 h-4" />
    },
    {
      cat: 'screen_locks',
      titleAr: 'تخطي FRP',
      titleEn: 'FRP & Screen Bypass',
      subAr: 'لكافة الأجهزة والأنظمة',
      subEn: 'All Android & iOS',
      icon: <Lock className="w-4 h-4" />
    },
    {
      cat: 'data_recovery',
      titleAr: 'استرجاع البيانات',
      titleEn: 'Data Recovery',
      subAr: 'ذواكر تالفة وفورمات',
      subEn: 'Damaged & Formatted',
      icon: <HardDrive className="w-4 h-4" />
    },
    {
      cat: 'marketing',
      titleAr: 'تسويق رقمي',
      titleEn: 'Digital Marketing',
      subAr: 'حملات ممولة مستهدفة',
      subEn: 'Targeted Ad Campaigns',
      icon: <TrendingUp className="w-4 h-4" />
    }
  ];

  const quickTags = isAr
    ? [
        { label: 'فك شفرات الشبكات', cat: 'unlocking' as ServiceCategory },
        { label: 'فك أقفال الشاشة وFRP', cat: 'screen_locks' as ServiceCategory },
        { label: 'استرجاع صور وملفات محذوفة', cat: 'data_recovery' as ServiceCategory },
        { label: 'استرداد حسابات واتساب وفيسبوك', cat: 'account_recovery' as ServiceCategory },
        { label: 'زيادة متابعين وتفاعل السوشيال', cat: 'marketing' as ServiceCategory },
        { label: 'حملات تسويق ممولة', cat: 'marketing' as ServiceCategory }
      ]
    : [
        { label: 'Carrier Network Unlocking', cat: 'unlocking' as ServiceCategory },
        { label: 'Screen & FRP Bypass', cat: 'screen_locks' as ServiceCategory },
        { label: 'Deleted Data & Photo Recovery', cat: 'data_recovery' as ServiceCategory },
        { label: 'Account Restoration', cat: 'account_recovery' as ServiceCategory },
        { label: 'Followers & Engagement Growth', cat: 'marketing' as ServiceCategory },
        { label: 'Digital Ads & Marketing', cat: 'marketing' as ServiceCategory }
      ];

  return (
    <section
      id="programming-highlights-section"
      className="py-12 sm:py-16 bg-gradient-to-b from-white via-[#F8FAFF] to-[#EEF5FF] border-t border-[#DBEAFE]"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Moved Action Hub, Search, APK/PIN, Social Channels & Store Brand Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left/Right Controls Column */}
          <div className={`lg:col-span-7 space-y-5 ${isAr ? 'text-right' : 'text-left'}`}>
            {/* Interactive Search Bar for Programming Services */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl w-full">
              <div className="relative flex items-center shadow-[0_4px_20px_rgba(37,99,235,0.08)] rounded-2xl overflow-hidden border border-[#DBEAFE] focus-within:border-[#2563EB] bg-white transition">
                <div className={`absolute ${isAr ? 'right-3.5' : 'left-3.5'} text-[#3B82F6] pointer-events-none`}>
                  <Search className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className={`w-full py-3.5 sm:py-4 bg-transparent text-[#0F172A] placeholder-[#64748B] text-xs sm:text-sm focus:outline-none ${
                    isAr ? 'pr-11 pl-24 sm:pl-28' : 'pl-11 pr-24 sm:pr-28'
                  }`}
                />
                <button
                  type="submit"
                  className={`absolute ${
                    isAr ? 'left-1.5' : 'right-1.5'
                  } px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-bold text-xs sm:text-sm transition cursor-pointer shadow-md`}
                >
                  {t.searchBtn}
                </button>
              </div>
            </form>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              {/* Programming Store Dedicated Icon Button */}
              <button
                type="button"
                onClick={() => onOpenProgrammingStore('all')}
                id="hero-programming-store-btn"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] hover:from-[#1E40AF] hover:to-[#4338CA] text-white font-black text-sm shadow-lg shadow-blue-500/25 transition active:scale-95 cursor-pointer min-h-[48px]"
              >
                <Code className="w-4 h-4" />
                <span>{isAr ? 'متجر البرمجة' : 'Programming Store'}</span>
              </button>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/967${phone}?text=${encodeURIComponent(isAr ? 'السلام عليكم متجر رقيب برو، أود الاستفسار وطلب إحدى خدمات البرمجة أو التسويق' : 'Hello Rqeeb Pro Store, I would like to inquire about your programming and marketing services.')}`}
                target="_blank"
                rel="noreferrer"
                id="hero-whatsapp-btn"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-black text-sm shadow-[0_4px_15px_rgba(34,197,94,0.3)] transition active:scale-95 cursor-pointer min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t.whatsappOrderNow}</span>
              </a>

              {/* Direct Call CTA */}
              <a
                href={`tel:${phone}`}
                id="hero-phone-btn"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 border border-[#DBEAFE] text-[#0F172A] font-bold text-sm shadow-sm transition active:scale-95 cursor-pointer min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#2563EB]" />
                <span>{t.directCallWithNum}</span>
                <span dir="ltr" className="font-mono text-xs font-extrabold text-[#2563EB]">({phone})</span>
              </a>

              {/* Custom Order Request Button */}
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-blue-50 border border-[#DBEAFE] text-[#2563EB] font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer min-h-[48px]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.requestCustomOrder}</span>
              </button>
            </div>

            {/* Official Android App APK v2.2 & 4-Digit PIN Status */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-download-app-btn"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-black text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition cursor-pointer group"
              >
                <Smartphone className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition" />
                <span>{isAr ? 'حمّل تطبيق رقيب للأندرويد' : 'Download Raqeeb Android App'}</span>
                <span className="text-[10px] bg-emerald-950/40 text-emerald-100 px-2 py-0.5 rounded-md font-mono font-bold">
                  v2.2 APK
                </span>
                <Download className="w-3.5 h-3.5 opacity-80" />
              </a>

              {/* 4-Digit PIN entry button */}
              {onOpenPinModal && (
                <button
                  type="button"
                  onClick={onOpenPinModal}
                  id="hero-pin-activation-btn"
                  className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition shadow-sm cursor-pointer ${
                    isAppUnlocked
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-[#DBEAFE] text-[#2563EB] hover:bg-blue-50'
                  }`}
                  title={isAr ? 'إدخال رمز التفعيل المكون من 4 أرقام' : 'Enter 4-Digit Activation PIN'}
                >
                  <KeyRound className="w-4 h-4 text-[#3B82F6]" />
                  <span>{isAppUnlocked ? (isAr ? 'التطبيق مفعل برمز PIN ✅' : 'App Active (PIN) ✅') : (isAr ? 'أدخل كود التفعيل (4 أرقام) 🔑' : 'Enter 4-Digit PIN 🔑')}</span>
                </button>
              )}

              {onOpenDownloadModal && (
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="text-xs text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer font-bold"
                >
                  {isAr ? 'خطوات التثبيت والباركود' : 'Install Guide & QR'}
                </button>
              )}
            </div>

            {/* Owner Official Social Channels Strip (@rqeebpro & rqeebpro.online) */}
            <div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-[#DBEAFE] shadow-xs space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse"></span>
                    <span>{isAr ? 'حسابات وموقع المالك الرسمي:' : 'Official Owner Channels:'}</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200" dir="ltr">
                    @rqeebpro
                  </span>
                </div>
                <OwnerSocialBar layout="chips" lang={lang} />
              </div>
            </div>
          </div>

          {/* Right/Left Official Store Brand Card */}
          <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="rounded-2xl bg-white border border-[#DBEAFE] p-5 sm:p-6 shadow-[0_4px_20px_rgba(37,99,235,0.08)] space-y-4">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#DBEAFE] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-sm shrink-0">
                    <img
                      src="/assets/aistudio/1796761209584_4d954da4.jpg"
                      alt="لوجو متجر رقيب برو"
                      className="w-full h-full object-cover rounded-full bg-white"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-[#0F172A]">{isAr ? 'متجر رقيب برو الرسمي' : 'Rqeeb Pro Official Store'}</span>
                    <span className="text-[10px] text-[#64748B]">{isAr ? 'تطبيقات • منتجات • حلول ذكية' : 'Apps • Products • Smart Solutions'}</span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                  ONLINE 24/7
                </span>
              </div>

              {/* Official Logo Banner */}
              <div
                onClick={() => {
                  const storeEl = document.getElementById('apk-store-section');
                  if (storeEl) storeEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative rounded-xl overflow-hidden aspect-square sm:aspect-[4/3] w-full bg-gradient-to-br from-[#F8FAFF] to-[#EAF3FF] border border-[#DBEAFE] group cursor-pointer"
              >
                <img
                  src="/assets/aistudio/1796761209584_4d954da4.jpg"
                  alt="متجر رقيب برو - RAQEEBPRO STORE"
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Quick Store Entry Actions */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('store-products-header');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#EEF2FF] hover:bg-indigo-100 text-[#4F46E5] font-bold text-xs transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? 'تسوق المنتجات' : 'Shop Products'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProgrammingStore('all')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] font-bold text-xs transition cursor-pointer"
                >
                  <Code className="w-4 h-4" />
                  <span>{isAr ? 'متجر البرمجة' : 'Programming Store'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Programming Store Summary Card */}
        <div className="rounded-3xl bg-white border border-[#DBEAFE] p-5 sm:p-8 shadow-[0_6px_28px_rgba(37,99,235,0.08)] space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DBEAFE] pb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#2563EB] text-white flex items-center justify-center shadow-md shrink-0">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-black text-[#0F172A]">
                  {isAr ? 'متجر البرمجة وطلب الخدمة' : 'Programming Store & Custom Requests'}
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B]">
                  {isAr
                    ? 'خدمات برمجية متخصصة بإشراف فريق هندسي متكامل'
                    : 'Specialized programming & recovery services supervised by certified engineers'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenProgrammingStore('all')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D4ED8] text-white text-xs sm:text-sm font-black shadow-md transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Code className="w-4 h-4" />
              <span>{isAr ? 'دخول متجر البرمجة' : 'Open Programming Store'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Programming Service Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {highlights.map((item) => (
              <button
                key={item.cat}
                type="button"
                onClick={() => onOpenProgrammingStore(item.cat)}
                className="p-4 rounded-2xl bg-[#F8FAFF] hover:bg-blue-50/80 border border-[#DBEAFE] space-y-1.5 text-start transition group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-[#DBEAFE] group-hover:bg-[#2563EB] group-hover:text-white transition">
                    {item.icon}
                  </div>
                  <span className="text-sm font-black text-[#0F172A] truncate">
                    {isAr ? item.titleAr : item.titleEn}
                  </span>
                </div>
                <div className="text-xs text-[#64748B] font-medium">
                  {isAr ? item.subAr : item.subEn}
                </div>
              </button>
            ))}
          </div>

          {/* Popular Quick Search Tags */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <div className="text-xs text-[#64748B] font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.popularQuickSearch}:</span>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {quickTags.map((tag, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onOpenProgrammingStore(tag.cat)}
                  className="px-3 py-1.5 rounded-xl bg-[#F8FAFF] hover:bg-blue-50 text-[#0F172A] hover:text-[#2563EB] text-[11px] sm:text-xs font-semibold border border-[#DBEAFE] shadow-xs transition cursor-pointer"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Engineers Online Status Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-blue-50/90 border border-[#DBEAFE] text-xs sm:text-sm text-[#0F172A]">
            <div className="flex items-center gap-2.5 text-center sm:text-start">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-ping shrink-0" />
              <span className="font-bold">
                {isAr
                  ? 'فريق المهندسين متاح حالياً لاستقبال الأجهزة'
                  : 'Engineers team is currently available to receive devices'}
              </span>
            </div>

            <a
              href={`https://wa.me/967${phone}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs shadow-xs transition whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{isAr ? 'تواصل الآن' : 'Connect Now'}</span>
            </a>
          </div>
        </div>

        {/* 4 Trust Metrics Cards (+9,850, 100%, 24/7, 100%) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#DBEAFE] text-center shadow-[0_4px_20px_rgba(37,99,235,0.08)] hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] transition duration-300"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-[#2563EB] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#64748B] mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
