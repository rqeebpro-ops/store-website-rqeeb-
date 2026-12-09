import React from 'react';
import {
  X,
  Code,
  Search,
  SearchX,
  Send,
  ShieldCheck,
  MessageSquare,
  ShoppingCart
} from 'lucide-react';
import {
  ServiceCategory,
  ServiceItem,
  Language
} from '../types';
import { CategoryOrderItem } from '../utils/adminStorage';
import { CategoriesFilter } from './CategoriesFilter';
import { ServiceCard } from './ServiceCard';
import { UI_TRANSLATIONS } from '../i18n/translations';

interface ProgrammingStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  phone: string;
  services: ServiceItem[];
  categoriesList: CategoryOrderItem[];
  activeCategory: ServiceCategory;
  onSelectCategory: (cat: ServiceCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onViewDetails: (service: ServiceItem) => void;
  onOrderService: (serviceTitle?: string) => void;
  onAddToCart?: (service: ServiceItem) => void;
  onOpenCart?: () => void;
  cartCount?: number;
}

export const ProgrammingStoreModal: React.FC<ProgrammingStoreModalProps> = ({
  isOpen,
  onClose,
  lang,
  phone,
  services,
  categoriesList,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onViewDetails,
  onOrderService,
  onAddToCart,
  onOpenCart,
  cartCount = 0
}) => {
  if (!isOpen) return null;

  const isAr = lang === 'ar';
  const t = UI_TRANSLATIONS[lang];

  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    if (!searchQuery.trim()) return matchesCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesText =
      service.title.toLowerCase().includes(q) ||
      service.shortDesc.toLowerCase().includes(q) ||
      service.fullDesc.toLowerCase().includes(q) ||
      service.categoryName.toLowerCase().includes(q) ||
      service.features.some((f) => f.toLowerCase().includes(q));
    return matchesCategory && matchesText;
  });

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl h-[92vh] bg-[#F8FAFF] rounded-3xl border border-blue-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top Modal Header */}
        <div
          className="px-4 sm:px-7 py-4 sm:py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-900/40 shrink-0"
          style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-md shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/1796761209584_4d954da4.jpg"
                alt={isAr ? 'متجر البرمجة - متجر رقيب برو' : 'Programming Store'}
                className="w-full h-full object-cover rounded-xl bg-white"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-2xl font-black text-white flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-300 shrink-0" />
                  <span>{isAr ? 'متجر البرمجة' : 'Programming Store'}</span>
                </h2>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/30 border border-blue-400/40 text-blue-100 tabular-nums">
                  {services.length} {isAr ? 'خدمة متخصصة' : 'Services'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-blue-200 truncate mt-0.5">
                {isAr
                  ? 'استرجاع الحسابات، استرداد الصور والملفات، فك الشفرات، البرمجة والتسويق الرقمي وطلب الخدمة'
                  : 'Account & data recovery, carrier unlocking, software development, and instant service requests'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCart && (
              <button
                type="button"
                onClick={onOpenCart}
                className="relative inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition cursor-pointer whitespace-nowrap"
                title={isAr ? 'فتح سلة المشتريات والخدمات' : 'Open Cart'}
              >
                <ShoppingCart className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline">{isAr ? 'السلة' : 'Cart'}</span>
                {cartCount > 0 && (
                  <span className="min-w-5 h-5 px-1 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black inline-flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => onOrderService()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>{isAr ? 'طلب خدمة الآن' : 'Request Service'}</span>
            </button>

            <a
              href={`https://wa.me/967${phone}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold shadow-md transition whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.whatsapp}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? 'إغلاق متجر البرمجة' : 'Close Programming Store'}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sticky Filter & Search Toolbar */}
        <div className="bg-white border-b border-blue-100 px-4 sm:px-7 py-4 space-y-3 shrink-0">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-lg">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث في متجر البرمجة (مثال: استرجاع واتساب، استرداد صور، فك شفرة، متابعين...)'
                    : 'Search programming services (recovery, unlock, FRP, marketing...)'
                }
                className={`w-full bg-[#F8FAFF] border border-blue-200 focus:border-blue-600 rounded-xl py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none ${
                  isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                }`}
              />
              <Search
                className={`w-4 h-4 text-blue-600 absolute top-3 ${isAr ? 'right-3.5' : 'left-3.5'}`}
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl font-bold shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {isAr
                  ? 'ضمان رسمي وسرية تامة 100% لجميع طلبات الاسترجاع والبرمجة'
                  : '100% Official Guarantee & Confidentiality'}
              </span>
            </div>
          </div>

          <CategoriesFilter
            activeCategory={activeCategory}
            onSelectCategory={onSelectCategory}
            lang={lang}
            categoriesList={categoriesList}
          />
        </div>

        {/* Scrollable Services Catalog */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6">
          {searchQuery && (
            <div className="p-3.5 rounded-2xl bg-white border border-blue-100 shadow-xs flex items-center justify-between text-xs text-slate-600">
              <div>
                {t.searchResultsFor}: <strong className="text-[#2563EB]">"{searchQuery}"</strong> ({filteredServices.length}{' '}
                {t.servicesCountSuffix})
              </div>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[#2563EB] hover:underline font-bold cursor-pointer"
              >
                {t.cancelSearch}
              </button>
            </div>
          )}

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onViewDetails={(s) => onViewDetails(s)}
                  onOrderNow={(s) => onOrderService(s.title)}
                  onAddToCart={onAddToCart}
                  lang={lang}
                />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-white border border-blue-100 space-y-4 max-w-md mx-auto shadow-sm">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-[#3B82F6] flex items-center justify-center mx-auto border border-blue-100">
                <SearchX className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A]">{t.noServicesFound}</h3>
              <p className="text-xs text-[#64748B]">{t.tryDifferentQuery}</p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onSelectCategory('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-xs font-bold cursor-pointer shadow-md"
              >
                {t.showAllServices}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
