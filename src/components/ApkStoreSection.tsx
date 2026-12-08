import React, { useState, useEffect, useRef } from 'react';
import {
  Smartphone,
  Gamepad2,
  Download,
  CheckCircle2,
  ShieldCheck,
  Star,
  Sparkles,
  Search,
  Layers,
  ExternalLink,
  KeyRound,
  Info,
  X,
  Copy,
  Check,
  ShoppingCart,
  ShoppingBag,
  Plus,
  Wallet,
  GraduationCap,
  Wrench,
  BookOpen,
  Shirt,
  LayoutGrid
} from 'lucide-react';
import { ApkItem, Language, ProductCategory, StoreProduct, CartItem } from '../types';
import { getStoredApks, incrementApkDownloads } from '../utils/adminStorage';
import { STORE_PRODUCTS_DATA, STORE_PRODUCT_CATEGORIES } from '../data/storeProductsData';
import { StoreHeroShowcase } from './StoreHeroShowcase';
import { StoreCartDrawer } from './StoreCartDrawer';
import { ProductCustomArtwork, ApkIconRenderer } from './ProductCustomArtwork';

interface ApkStoreSectionProps {
  lang: Language;
  phone?: string;
  onOpenPinModal?: () => void;
  onOpenOrderModal?: (serviceTitle?: string) => void;
  onOpenProgrammingStore?: () => void;
  isAppUnlocked?: boolean;
}

const CART_STORAGE_KEY = 'raqeeb_store_cart_v1';
const DOWNLOADED_APKS_KEY = 'raqeeb_downloaded_apks_v1';

export const ApkStoreSection: React.FC<ApkStoreSectionProps> = ({
  lang,
  phone = '785502919',
  onOpenPinModal,
  onOpenOrderModal,
  onOpenProgrammingStore,
  isAppUnlocked = false
}) => {
  const isAr = lang === 'ar';
  const searchInputRef = useRef<HTMLInputElement>(null);

  // APKs State
  const [apks, setApks] = useState<ApkItem[]>([]);
  const [activeApkFilter, setActiveApkFilter] = useState<'all' | 'apps' | 'games' | 'tools'>('all');
  const [downloadedIds, setDownloadedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(DOWNLOADED_APKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedApk, setSelectedApk] = useState<ApkItem | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Physical Store & Search State
  const [activeProductCategory, setActiveProductCategory] = useState<ProductCategory>('all');
  const [storeSearch, setStoreSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const loadApks = () => {
    setApks(getStoredApks());
  };

  useEffect(() => {
    loadApks();
    const handleStorageChange = () => loadApks();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const handleDownloadClick = (item: ApkItem) => {
    incrementApkDownloads(item.id);
    if (!downloadedIds.includes(item.id)) {
      const next = [...downloadedIds, item.id];
      setDownloadedIds(next);
      try {
        localStorage.setItem(DOWNLOADED_APKS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
    loadApks();
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddToCart = (product: StoreProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1200);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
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

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFocusSearch = () => {
    scrollToElement('store-products-header');
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 450);
  };

  const getProductCategoryIcon = (cat: ProductCategory) => {
    switch (cat) {
      case 'educational_apps':
        return <GraduationCap className="w-3.5 h-3.5 shrink-0" />;
      case 'phones_electronics':
        return <Smartphone className="w-3.5 h-3.5 shrink-0" />;
      case 'accessories':
        return <Wrench className="w-3.5 h-3.5 shrink-0" />;
      case 'school_supplies':
        return <BookOpen className="w-3.5 h-3.5 shrink-0" />;
      case 'fashion_shoes':
        return <Shirt className="w-3.5 h-3.5 shrink-0" />;
      default:
        return <LayoutGrid className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const formatDownloadsCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1).replace('.0', '')}M+`;
    if (count >= 1000) return `${Math.round(count / 1000)}K+`;
    return `${count.toLocaleString()}+`;
  };

  const filteredProducts = STORE_PRODUCTS_DATA.filter((prod) => {
    const matchesCat = activeProductCategory === 'all' || prod.category === activeProductCategory;
    if (!storeSearch.trim()) return matchesCat;
    const q = storeSearch.toLowerCase();
    return (
      matchesCat &&
      (prod.title.toLowerCase().includes(q) ||
        prod.titleEn.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q) ||
        prod.categoryName.toLowerCase().includes(q))
    );
  });

  const filteredApks = apks.filter((apk) => {
    const matchesFilter =
      activeApkFilter === 'all' ||
      apk.category === activeApkFilter ||
      (activeApkFilter === 'tools' && apk.category === 'security');
    if (!storeSearch.trim()) return matchesFilter;
    const q = storeSearch.toLowerCase();
    return (
      matchesFilter &&
      (apk.title.toLowerCase().includes(q) ||
        apk.description.toLowerCase().includes(q) ||
        apk.categoryName.toLowerCase().includes(q))
    );
  });

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section
      id="apk-store-section"
      className="py-12 sm:py-20 bg-[#F4F8FF] relative overflow-hidden border-t border-blue-100"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        {/* 1. Store Interactive Showcase Hero (Matches Screenshot 3) */}
        <StoreHeroShowcase
          lang={lang}
          apks={apks}
          phone={phone}
          onFilterApks={(filter) => setActiveApkFilter(filter)}
          onScrollToApks={() => scrollToElement('store-apk-grid')}
          onScrollToProducts={() => scrollToElement('store-products-header')}
          onFocusSearch={handleFocusSearch}
          onSelectApk={(apk) => setSelectedApk(apk)}
          onOpenProgrammingStore={onOpenProgrammingStore}
          onOrderService={(serviceTitle) =>
            onOpenOrderModal
              ? onOpenOrderModal(serviceTitle)
              : scrollToElement('contact-section')
          }
          onRequestCustomApp={() =>
            onOpenOrderModal
              ? onOpenOrderModal(isAr ? 'تطوير تطبيق أندرويد مخصص' : 'Custom Android App Development')
              : scrollToElement('contact-section')
          }
        />

        {/* 2. Products & E-Commerce Store Section (Matches Screenshot 2) */}
        <div id="store-products-header" className="space-y-6">
          {/* Top Bar: Title + Search + Cart Button */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
                {isAr ? 'متجر منتجات وتطبيقات رقيب برو' : 'Rqeeb Pro Products & Apps Store'}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B]">
                {isAr
                  ? 'تصفح وشراء الهواتف والأدوات المدرسية والإكسسوارات والأزياء والتطبيقات مع الدفع بالمحافظ الإلكترونية'
                  : 'Browse and order smartphones, tablets, school gear, accessories, and apps with instant local e-wallet checkout'}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              {/* Search Box */}
              <div className="relative flex-1 lg:w-80">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث عن منتج، هاتف، أداة، أو تطبيق...' : 'Search product, phone, tool, or app...'}
                  className={`w-full bg-white border border-blue-100 focus:border-blue-500 rounded-full py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder-slate-400 shadow-xs focus:outline-none ${
                    isAr ? 'pr-4 pl-10' : 'pl-4 pr-10'
                  }`}
                />
                <Search
                  className={`w-4 h-4 text-slate-400 absolute top-3 ${isAr ? 'left-3.5' : 'right-3.5'}`}
                />
              </div>

              {/* Shopping Cart Drawer Trigger */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{isAr ? 'السلة' : 'Cart'}</span>
                {totalCartItems > 0 && (
                  <span className="min-w-5 h-5 px-1.5 rounded-full bg-emerald-400 text-slate-950 text-[11px] font-black inline-flex items-center justify-center tabular-nums">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {STORE_PRODUCT_CATEGORIES.map((cat) => {
              const isActive = activeProductCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveProductCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-blue-50 border border-blue-100'
                  }`}
                >
                  {getProductCategoryIcon(cat.id)}
                  <span>{isAr ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Subheader Bar: Count & Electronic Wallet Notice */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 pb-1 border-b border-blue-100">
            <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#0F172A]">
              <ShoppingBag className="w-4 h-4 text-[#2563EB]" />
              <span className="tabular-nums">
                {isAr
                  ? `الأدوات والهواتف والمستلزمات (${filteredProducts.length})`
                  : `Hardware, Devices & Supplies (${filteredProducts.length})`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <Wallet className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
              <span>
                {isAr
                  ? `الدفع بالمحافظ: جيب، جوالي، فلوسك، ون كاش، الكريمي (${phone})`
                  : `E-Wallets Accepted: Jeeb, Jawali, Floosak, OneCash, Kuraimi (${phone})`}
              </span>
            </div>
          </div>

          {/* 2-Column Physical & Digital Products Grid */}
          {filteredProducts.length > 0 ? (
            <div id="store-products-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProducts.map((product) => {
                const isJustAdded = justAddedId === product.id;
                const linkedApk = product.linkedApkId
                  ? apks.find((a) => a.id === product.linkedApkId)
                  : undefined;

                return (
                  <article
                    key={product.id}
                    className="group bg-white rounded-2xl border border-blue-100 overflow-hidden shadow-[0_4px_20px_rgba(37,99,235,0.06)] hover:shadow-[0_10px_28px_rgba(37,99,235,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                  >
                    {/* Product Image Area */}
                    <div className="relative h-52 sm:h-56 w-full bg-slate-100 overflow-hidden">
                      {product.imageSrc ? (
                        <img
                          src={product.imageSrc}
                          alt={isAr ? product.title : product.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        />
                      ) : product.artworkKey ? (
                        <ProductCustomArtwork artworkKey={product.artworkKey} />
                      ) : null}

                      {/* Top Corner Category Overlay */}
                      <span
                        className={`absolute top-3 ${
                          isAr ? 'right-3' : 'left-3'
                        } px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-bold`}
                      >
                        {isAr ? product.categoryName : product.categoryNameEn}
                      </span>

                      {/* Bottom Opposite Corner Sold Counter */}
                      <span
                        className={`absolute bottom-3 ${
                          isAr ? 'left-3' : 'right-3'
                        } px-2.5 py-1 rounded-lg bg-emerald-600/95 text-white text-[11px] font-bold tabular-nums shadow-xs`}
                      >
                        {isAr ? product.soldCount : product.soldCountEn}
                      </span>
                    </div>

                    {/* Product Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-black text-[#0F172A] leading-snug">
                          {isAr ? product.title : product.titleEn}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#64748B] line-clamp-2 leading-relaxed">
                          {isAr ? product.description : product.descriptionEn}
                        </p>
                      </div>

                      {/* Footer: Price & Add to Cart Button */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="tabular-nums">
                          <div className="text-[11px] font-medium text-slate-500">
                            {isAr ? 'السعر:' : 'Price:'}
                          </div>
                          <div className="text-sm sm:text-base font-black text-[#0F172A]">
                            {product.priceYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'}
                          </div>
                          <div className="text-[11px] font-bold text-[#4F46E5]">
                            (USD ${product.priceUsd})
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {linkedApk && (
                            <button
                              type="button"
                              onClick={() => setSelectedApk(linkedApk)}
                              className="px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
                            >
                              {isAr ? 'تحميل APK' : 'APK'}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap shrink-0 shadow-xs ${
                              isJustAdded
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>{isAr ? 'تمت الإضافة' : 'Added'}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4" />
                                <span>{isAr ? 'شراء / للسلة' : 'Add to Cart'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-blue-100 p-6">
              <p className="text-sm font-bold text-slate-700">
                {isAr ? 'لا توجد منتجات مطابقة لبحثك في هذا القسم' : 'No matching products found in this category'}
              </p>
            </div>
          )}
        </div>

        {/* 3. Android Apps & Tools Section (Matches Screenshot 1) */}
        <div id="store-apk-grid" className="space-y-6 pt-4">
          {/* Header & APK Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0F172A] tabular-nums">
                  {isAr
                    ? `تطبيقات وأدوات الأندرويد (${filteredApks.length})`
                    : `Android Apps & Tools (${filteredApks.length})`}
                </h3>
                <p className="text-xs text-[#64748B]">
                  {isAr
                    ? 'روابط تحميل مباشرة وآمنة 100% بصيغة APK لجميع هواتف الأندرويد'
                    : 'Direct, virus-free APK downloads ready for all Android phones and tablets'}
                </p>
              </div>
            </div>

            {/* Clean Segmented Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => setActiveApkFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeApkFilter === 'all'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-blue-50 border border-blue-100'
                }`}
              >
                {isAr ? 'الكل' : 'All'} ({apks.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveApkFilter('apps')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeApkFilter === 'apps'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-blue-50 border border-blue-100'
                }`}
              >
                {isAr ? 'تطبيقات أساسية' : 'Apps'}
              </button>
              <button
                type="button"
                onClick={() => setActiveApkFilter('tools')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeApkFilter === 'tools'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-blue-50 border border-blue-100'
                }`}
              >
                {isAr ? 'أدوات ومعلمين' : 'Tools'}
              </button>
              <button
                type="button"
                onClick={() => setActiveApkFilter('games')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeApkFilter === 'games'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-blue-50 border border-blue-100'
                }`}
              >
                {isAr ? 'ألعاب' : 'Games'}
              </button>
            </div>
          </div>

          {/* 2-Column Clean App Cards Grid (Matching Screenshot 1) */}
          {filteredApks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredApks.map((apk) => {
                const isDownloaded = downloadedIds.includes(apk.id);

                return (
                  <div
                    key={apk.id}
                    className="group bg-white rounded-2xl border border-blue-100 p-5 shadow-[0_4px_18px_rgba(37,99,235,0.05)] hover:shadow-[0_8px_26px_rgba(37,99,235,0.11)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
                  >
                    {/* Top Row: Icon + Title/Rating/Category + Free Label */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        onClick={() => setSelectedApk(apk)}
                        className="flex items-start gap-3.5 min-w-0 cursor-pointer"
                      >
                        <ApkIconRenderer
                          iconValue={apk.icon}
                          alt={apk.title}
                          className="w-14 h-14 group-hover:scale-105 transition"
                        />
                        <div className="min-w-0 space-y-1">
                          <h4 className="text-sm sm:text-base font-black text-[#0F172A] group-hover:text-[#2563EB] transition truncate">
                            {apk.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
                            <span className="inline-flex items-center gap-1 font-bold text-amber-500 tabular-nums">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>{apk.rating}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-600 font-medium truncate">
                              {apk.categoryName}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#2563EB] text-[11px] font-bold whitespace-nowrap shrink-0">
                        {isAr ? 'مجاني' : 'Free'}
                      </span>
                    </div>

                    {/* Middle: Concise 2-Line Description */}
                    <p
                      onClick={() => setSelectedApk(apk)}
                      className="text-xs sm:text-sm text-[#475569] line-clamp-2 leading-relaxed cursor-pointer"
                    >
                      {apk.description}
                    </p>

                    {/* Bottom Row: Download Button & Stats/Size */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <a
                          href={apk.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => handleDownloadClick(apk)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                            isDownloaded
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-blue-50 hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-blue-100'
                          }`}
                        >
                          {isDownloaded ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isAr ? 'محمل • إعادة التحميل' : 'Downloaded'}</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>{isAr ? 'تحميل APK' : 'Download APK'}</span>
                            </>
                          )}
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedApk(apk)}
                          aria-label={isAr ? 'تفاصيل التطبيق' : 'App details'}
                          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                        {formatDownloadsCount(apk.downloadsCount)} <span aria-hidden="true">·</span> {apk.size}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-blue-100 p-8 max-w-md mx-auto space-y-3 shadow-sm">
              <Smartphone className="w-10 h-10 text-[#64748B] mx-auto" />
              <h4 className="text-sm font-bold text-[#0F172A]">
                {isAr ? 'لم يتم العثور على تطبيقات مطابقة' : 'No matching APKs found'}
              </h4>
              <p className="text-xs text-[#64748B]">
                {isAr ? 'جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً' : 'Try searching with different keywords'}
              </p>
            </div>
          )}

          {/* PIN Activation Notice in Store */}
          {onOpenPinModal && (
            <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-blue-100 shadow-[0_4px_20px_rgba(37,99,235,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-start">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 text-[#2563EB]">
                  <KeyRound className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {isAr ? 'هل تحتاج إلى كود تفعيل (4 أرقام) بعد تثبيت التطبيقات؟' : 'Need 4-digit PIN activation after install?'}
                  </h4>
                  <p className="text-xs text-[#64748B]">
                    {isAr ? 'أدخل الرمز السري المصرح لفتح كامل ميزات التطبيق على جهازك' : 'Enter your 4-digit activation code to unlock features'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenPinModal}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shrink-0 cursor-pointer whitespace-nowrap ${
                  isAppUnlocked
                    ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                    : 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white shadow-sm'
                }`}
              >
                {isAppUnlocked ? (isAr ? 'مفعل ومصرح' : 'Unlocked') : (isAr ? 'إدخال رمز التفعيل (PIN)' : 'Enter PIN')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Shopping Cart & Electronic Wallet Drawer */}
      <StoreCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        lang={lang}
        phone={phone}
      />

      {/* APK Full Details Modal */}
      {selectedApk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-white rounded-3xl border border-blue-100 shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto no-scrollbar relative p-6 sm:p-8"
            dir={isAr ? 'rtl' : 'ltr'}
          >
            <button
              type="button"
              onClick={() => setSelectedApk(null)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className={`absolute top-5 ${isAr ? 'left-5 sm:left-6' : 'right-5 sm:right-6'} w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-4 mb-6">
              <ApkIconRenderer
                iconValue={selectedApk.icon}
                alt={selectedApk.title}
                className="w-20 h-20"
              />
              <div className="space-y-1.5 flex-1 pr-1">
                <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                  <span className="text-[#2563EB] font-bold">{selectedApk.categoryName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-bold text-emerald-700">{selectedApk.version}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{selectedApk.packageType?.toUpperCase() || 'APK'}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-[#0F172A] leading-tight">
                  {selectedApk.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#64748B] tabular-nums">
                  <span>{selectedApk.size}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{selectedApk.rating}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedApk.downloadsCount.toLocaleString()} {isAr ? 'تحميل' : 'downloads'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-6">
              <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span>{isAr ? 'تم فحص ملف الـ APK والتحقق من سلامته وخلوه من أي برمجيات ضارة 100%' : '100% Virus-Free & Safe APK Certified'}</span>
            </div>

            <div className="space-y-2 mb-6">
              <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span>{isAr ? 'وصف التطبيق' : 'Application Description'}</span>
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed bg-[#F8FAFF] p-4 rounded-2xl border border-blue-100">
                {selectedApk.description}
              </p>
            </div>

            {selectedApk.features && selectedApk.features.length > 0 && (
              <div className="space-y-2.5 mb-6">
                <h4 className="text-sm font-bold text-[#0F172A]">
                  {isAr ? 'أهم المميزات والخصائص:' : 'Key Features:'}
                </h4>
                <div className="space-y-2">
                  {selectedApk.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-2 border-t border-blue-100">
              <a
                href={selectedApk.downloadUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => handleDownloadClick(selectedApk)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:from-[#16A34A] hover:to-[#15803D] text-white font-black text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>{isAr ? 'تحميل ملف APK الآن (سيرفر مباشر)' : 'Download APK Now (Direct Server)'}</span>
                <ExternalLink className="w-4 h-4 opacity-75" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyLink(selectedApk.downloadUrl)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F8FAFF] hover:bg-blue-50 text-[#0F172A] text-xs font-bold border border-blue-100 transition cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#22C55E]" />
                      <span className="text-[#22C55E]">{isAr ? 'تم نسخ الرابط!' : 'Link Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#2563EB]" />
                      <span>{isAr ? 'نسخ رابط التحميل' : 'Copy Download Link'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedApk(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
