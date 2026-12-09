import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  X,
  Search,
  ShoppingBag,
  Smartphone,
  Wrench,
  Layers,
  BookOpen,
  ShoppingCart,
  Check,
  Download,
  ExternalLink,
  Eye,
  Send,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Globe
} from 'lucide-react';
import {
  ApkItem,
  ArticleItem,
  Language,
  ServiceItem,
  StoreProduct
} from '../types';
import { STORE_PRODUCTS_DATA } from '../data/storeProductsData';
import {
  SOLUTION_TEMPLATES_DATA,
  SolutionCatalogType
} from '../data/solutionTemplatesData';
import { WEBSITE_TEMPLATES } from './WebsiteTemplatesModal';
import { OFFICIAL_PLATFORMS, READY_TEMPLATES } from './EducationalPlatformsModal';
import { ProductCustomArtwork, ApkIconRenderer } from './ProductCustomArtwork';

type SearchTab = 'all' | 'products' | 'apks' | 'services' | 'templates' | 'articles';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  services: ServiceItem[];
  apks: ApkItem[];
  articles: ArticleItem[];
  cartCount: number;
  onAddProductToCart: (product: StoreProduct) => void;
  onAddServiceToCart: (service: ServiceItem) => void;
  onOrderService: (serviceTitle?: string) => void;
  onViewServiceDetails: (service: ServiceItem) => void;
  onOpenSolutionCatalog: (type: SolutionCatalogType) => void;
  onOpenWebsiteTemplates: () => void;
  onOpenEducationalPlatforms: () => void;
  onSelectArticle: (articleId: string) => void;
  onOpenCart: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  lang,
  services,
  apks,
  articles,
  cartCount,
  onAddProductToCart,
  onAddServiceToCart,
  onOrderService,
  onViewServiceDetails,
  onOpenSolutionCatalog,
  onOpenWebsiteTemplates,
  onOpenEducationalPlatforms,
  onSelectArticle,
  onOpenCart
}) => {
  const isAr = lang === 'ar';
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const [addedKey, setAddedKey] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!normalizedQuery) return STORE_PRODUCTS_DATA.slice(0, 4);
    return STORE_PRODUCTS_DATA.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.titleEn.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        p.descriptionEn.toLowerCase().includes(normalizedQuery) ||
        p.categoryName.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedApks = useMemo(() => {
    if (!normalizedQuery) return apks.slice(0, 4);
    return apks.filter(
      (a) =>
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.description.toLowerCase().includes(normalizedQuery) ||
        a.categoryName.toLowerCase().includes(normalizedQuery)
    );
  }, [apks, normalizedQuery]);

  const matchedServices = useMemo(() => {
    if (!normalizedQuery) return services.slice(0, 4);
    return services.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.shortDesc.toLowerCase().includes(normalizedQuery) ||
        s.fullDesc.toLowerCase().includes(normalizedQuery) ||
        s.categoryName.toLowerCase().includes(normalizedQuery)
    );
  }, [services, normalizedQuery]);

  const matchedTemplates = useMemo(() => {
    const items = [
      ...WEBSITE_TEMPLATES.map((t) => ({
        uid: `web-${t.id}`,
        kind: 'website' as const,
        titleAr: t.titleAr,
        titleEn: t.titleEn,
        categoryAr: t.categoryAr,
        categoryEn: t.categoryEn,
        descAr: t.descAr,
        descEn: t.descEn,
        image: t.previewImage,
        raw: t
      })),
      ...OFFICIAL_PLATFORMS.map((p) => ({
        uid: `plat-${p.id}`,
        kind: 'platform' as const,
        titleAr: p.titleAr,
        titleEn: p.titleEn,
        categoryAr: p.badgeAr,
        categoryEn: p.badgeEn,
        descAr: p.descAr,
        descEn: p.descEn,
        image: undefined,
        url: p.url,
        raw: p
      })),
      ...READY_TEMPLATES.map((r) => ({
        uid: `edu-${r.id}`,
        kind: 'edu' as const,
        titleAr: r.titleAr,
        titleEn: r.titleEn,
        categoryAr: r.categoryAr,
        categoryEn: r.categoryEn,
        descAr: r.descAr,
        descEn: r.descEn,
        image: r.previewImage,
        raw: r
      })),
      ...SOLUTION_TEMPLATES_DATA.map((s) => ({
        uid: `sol-${s.id}`,
        kind: 'solution' as const,
        catalogType: s.catalogType,
        titleAr: s.titleAr,
        titleEn: s.titleEn,
        categoryAr: s.categoryAr,
        categoryEn: s.categoryEn,
        descAr: s.descAr,
        descEn: s.descEn,
        image: s.previewImage,
        raw: s
      }))
    ];

    if (!normalizedQuery) return items.slice(0, 4);
    return items.filter(
      (item) =>
        item.titleAr.toLowerCase().includes(normalizedQuery) ||
        item.titleEn.toLowerCase().includes(normalizedQuery) ||
        item.categoryAr.toLowerCase().includes(normalizedQuery) ||
        item.descAr.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedArticles = useMemo(() => {
    if (!normalizedQuery) return articles.slice(0, 2);
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.summary.toLowerCase().includes(normalizedQuery) ||
        a.category.toLowerCase().includes(normalizedQuery)
    );
  }, [articles, normalizedQuery]);

  if (!isOpen) return null;

  const totalMatches =
    matchedProducts.length +
    matchedApks.length +
    matchedServices.length +
    matchedTemplates.length +
    matchedArticles.length;

  const markAdded = (key: string) => {
    setAddedKey(key);
    setTimeout(() => setAddedKey(null), 1300);
  };

  const quickTags = isAr
    ? ['هاتف', 'تطبيقات', 'فك شفرة', 'متجر إلكتروني', 'مواقع ويب', 'منصات تعليمية', 'نظام محاسبي', 'تسويق رقمي']
    : ['Phone', 'APK', 'Unlock', 'E-Commerce', 'Website', 'Academy', 'ERP', 'Marketing'];

  const tabs: { id: SearchTab; labelAr: string; labelEn: string; count: number }[] = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All', count: totalMatches },
    { id: 'products', labelAr: 'المنتجات', labelEn: 'Products', count: matchedProducts.length },
    { id: 'apks', labelAr: 'التطبيقات APK', labelEn: 'APKs', count: matchedApks.length },
    { id: 'services', labelAr: 'الخدمات', labelEn: 'Services', count: matchedServices.length },
    { id: 'templates', labelAr: 'القوالب والمنصات', labelEn: 'Templates', count: matchedTemplates.length },
    { id: 'articles', labelAr: 'المقالات', labelEn: 'Guides', count: matchedArticles.length }
  ];

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center p-2 sm:p-4 md:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] mt-2 sm:mt-6 bg-[#F8FAFF] rounded-3xl border border-blue-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Header */}
        <div
          className="p-4 sm:p-5 text-white border-b border-blue-900/40 space-y-3 shrink-0"
          style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 text-cyan-300 flex items-center justify-center">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">
                  {isAr ? 'البحث الشامل في متجر وخدمات رقيب برو' : 'Search All Products, Apps & Services'}
                </h2>
                <p className="text-[11px] text-blue-200">
                  {isAr
                    ? 'ابحث عن أي منتج، تطبيق APK، خدمة برمجة أو فك شفرة، قالب جاهز، أو مقال'
                    : 'Find any product, APK app, service, template, or guide instantly'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold shadow-sm transition cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden xs:inline">{isAr ? 'السلة' : 'Cart'}</span>
                {cartCount > 0 && (
                  <span className="min-w-5 h-5 px-1.5 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black inline-flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق البحث' : 'Close search'}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className={`w-5 h-5 text-blue-500 absolute top-3.5 ${isAr ? 'right-4' : 'left-4'}`} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'اكتب ما تبحث عنه هنا... (مثال: هاتف، فك شفرة، متجر إلكتروني، تطبيق تعليمي، نظام محاسبي)'
                  : 'Type anything to search... (e.g. phone, unlock, e-commerce, APK, ERP)'
              }
              className={`w-full bg-white text-slate-900 placeholder-slate-400 rounded-2xl py-3 text-sm font-semibold shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                isAr ? 'pr-12 pl-10' : 'pl-12 pr-10'
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className={`absolute top-3 p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer ${
                  isAr ? 'left-3' : 'right-3'
                }`}
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Suggested Keywords */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <span className="text-[11px] text-blue-200 font-bold shrink-0">
              {isAr ? 'مقترح:' : 'Popular:'}
            </span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white text-[11px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 py-2.5 bg-white border-b border-blue-100 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-blue-50 text-slate-700'
              }`}
            >
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {totalMatches === 0 ? (
            <div className="py-12 text-center bg-white rounded-3xl border border-blue-100 p-8 space-y-3">
              <Sparkles className="w-10 h-10 text-blue-500 mx-auto" />
              <h3 className="text-base font-black text-slate-900">
                {isAr ? `لم نجد نتائج مطابقة لـ "${query}"` : `No exact results for "${query}"`}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {isAr
                  ? 'يمكنك طلب الخدمة أو المنتج الذي تريده مباشرة من فريقنا وسيتم توفيره وتجهيزه لك فوراً.'
                  : 'You can submit a direct custom request for what you need and our team will handle it immediately.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderService(query.trim());
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black shadow-md transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isAr ? 'اطلب ما تبحث عنه الآن' : 'Request Custom Item'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* Products */}
              {(activeTab === 'all' || activeTab === 'products') && matchedProducts.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <ShoppingBag className="w-4 h-4 text-blue-600" />
                    <span>{isAr ? `المنتجات (${matchedProducts.length})` : `Products (${matchedProducts.length})`}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedProducts.map((prod) => {
                      const key = `prod-${prod.id}`;
                      const isAdded = addedKey === key;
                      return (
                        <div
                          key={prod.id}
                          className="bg-white rounded-2xl border border-blue-100 p-3 flex items-center gap-3 shadow-xs hover:border-blue-300 transition"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                            {prod.imageSrc ? (
                              <img
                                src={prod.imageSrc}
                                alt={isAr ? prod.title : prod.titleEn}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : prod.artworkKey ? (
                              <ProductCustomArtwork artworkKey={prod.artworkKey} />
                            ) : null}
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold text-blue-600">
                              {isAr ? prod.categoryName : prod.categoryNameEn}
                            </span>
                            <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                              {isAr ? prod.title : prod.titleEn}
                            </h4>
                            <div className="text-xs font-bold text-indigo-700 tabular-nums mt-0.5">
                              {prod.priceYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'} (${prod.priceUsd})
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onAddProductToCart(prod);
                              markAdded(key);
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-black shrink-0 inline-flex items-center gap-1 transition cursor-pointer ${
                              isAdded ? 'bg-emerald-600 text-white' : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                            }`}
                          >
                            {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                            <span>{isAdded ? (isAr ? 'أُضيف' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Services */}
              {(activeTab === 'all' || activeTab === 'services') && matchedServices.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <Wrench className="w-4 h-4 text-blue-600" />
                    <span>{isAr ? `الخدمات التقنية والبرمجية (${matchedServices.length})` : `Services (${matchedServices.length})`}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedServices.map((srv) => {
                      const key = `srv-${srv.id}`;
                      const isAdded = addedKey === key;
                      return (
                        <div
                          key={srv.id}
                          className="bg-white rounded-2xl border border-blue-100 p-3.5 flex flex-col justify-between gap-2.5 shadow-xs hover:border-blue-300 transition"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-[10px] font-bold text-blue-600">{srv.categoryName}</span>
                              {srv.badge && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                                  {srv.badge}
                                </span>
                              )}
                            </div>
                            <h4 className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">{srv.title}</h4>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{srv.shortDesc}</p>
                          </div>
                          <div className="flex items-center gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onViewServiceDetails(srv);
                              }}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer"
                            >
                              {isAr ? 'التفاصيل' : 'Details'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onAddServiceToCart(srv);
                                markAdded(key);
                              }}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black inline-flex items-center gap-1 transition cursor-pointer ${
                                isAdded ? 'bg-emerald-600 text-white' : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                              }`}
                            >
                              {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                              <span>{isAdded ? (isAr ? 'أُضيفت' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOrderService(srv.title);
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Send className="w-3 h-3" />
                              <span>{isAr ? 'طلب' : 'Order'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Android APKs */}
              {(activeTab === 'all' || activeTab === 'apks') && matchedApks.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? `تطبيقات وألعاب APK (${matchedApks.length})` : `Android APKs (${matchedApks.length})`}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedApks.map((apk) => (
                      <div
                        key={apk.id}
                        className="bg-white rounded-2xl border border-blue-100 p-3 flex items-center gap-3 shadow-xs hover:border-blue-300 transition"
                      >
                        <ApkIconRenderer iconValue={apk.icon} alt={apk.title} className="w-12 h-12 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold text-emerald-700">{apk.categoryName} • {apk.size}</span>
                          <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">{apk.title}</h4>
                          <p className="text-[11px] text-slate-500 truncate">{apk.description}</p>
                        </div>
                        <a
                          href={apk.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black inline-flex items-center gap-1 shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isAr ? 'تحميل' : 'APK'}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Ready Templates & Educational Platforms */}
              {(activeTab === 'all' || activeTab === 'templates') && matchedTemplates.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>{isAr ? `القوالب والمنصات الجاهزة (${matchedTemplates.length})` : `Ready Templates & Platforms (${matchedTemplates.length})`}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedTemplates.map((item) => {
                      const isAdded = addedKey === item.uid;
                      return (
                        <div
                          key={item.uid}
                          className="bg-white rounded-2xl border border-blue-100 p-3.5 flex flex-col justify-between gap-2.5 shadow-xs hover:border-blue-300 transition"
                        >
                          <div className="flex items-start gap-3">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={isAr ? item.titleAr : item.titleEn}
                                referrerPolicy="no-referrer"
                                className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                              />
                            ) : (
                              <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0">
                                {item.kind === 'platform' ? <GraduationCap className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold text-indigo-600">
                                {isAr ? item.categoryAr : item.categoryEn}
                              </span>
                              <h4 className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                                {isAr ? item.titleAr : item.titleEn}
                              </h4>
                              <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                                {isAr ? item.descAr : item.descEn}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {item.kind === 'platform' && 'url' in item && item.url ? (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold inline-flex items-center gap-1"
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>{isAr ? 'دخول للمنصة' : 'Visit'}</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  if (item.kind === 'website') onOpenWebsiteTemplates();
                                  else if (item.kind === 'edu') onOpenEducationalPlatforms();
                                  else if (item.kind === 'solution') onOpenSolutionCatalog(item.catalogType);
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3 h-3 text-sky-400" />
                                <span>{isAr ? 'معاينة' : 'Preview'}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                onAddProductToCart({
                                  id: `search-${item.uid}`,
                                  title: item.titleAr,
                                  titleEn: item.titleEn,
                                  category: 'all',
                                  categoryName: item.categoryAr,
                                  categoryNameEn: item.categoryEn,
                                  description: item.descAr,
                                  descriptionEn: item.descEn,
                                  priceYer: 0,
                                  priceUsd: 0,
                                  soldCount: item.categoryAr,
                                  soldCountEn: item.categoryEn,
                                  imageSrc: item.image,
                                  itemType: item.kind === 'platform' ? 'service' : 'template',
                                  priceLabelAr: 'تسعير حسب الباقة والتخصيص',
                                  priceLabelEn: 'Custom Package Quote'
                                });
                                markAdded(item.uid);
                              }}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black inline-flex items-center gap-1 transition cursor-pointer ${
                                isAdded ? 'bg-emerald-600 text-white' : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                              }`}
                            >
                              {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                              <span>{isAdded ? (isAr ? 'أُضيف' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOrderService(isAr ? item.titleAr : item.titleEn);
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Send className="w-3 h-3" />
                              <span>{isAr ? 'طلب' : 'Order'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Articles & Guides */}
              {(activeTab === 'all' || activeTab === 'articles') && matchedArticles.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <BookOpen className="w-4 h-4 text-sky-600" />
                    <span>{isAr ? `الأدلة والمقالات (${matchedArticles.length})` : `Articles & Guides (${matchedArticles.length})`}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedArticles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectArticle(art.id);
                          const el = document.getElementById('articles-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`bg-white rounded-2xl border border-blue-100 p-3.5 hover:border-blue-300 transition flex items-center justify-between gap-3 cursor-pointer ${
                          isAr ? 'text-right' : 'text-left'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-blue-600">
                            {art.category} • {art.readTime}
                          </span>
                          <h4 className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">{art.title}</h4>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{art.summary}</p>
                        </div>
                        <ArrowIcon className="w-4 h-4 text-blue-600 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
