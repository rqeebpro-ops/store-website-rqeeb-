import React, { useState, useEffect } from 'react';
import {
  X,
  Store,
  Calculator,
  Megaphone,
  Search,
  Eye,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  ShieldCheck,
  Images,
  Users,
  Award,
  Sparkles,
  BarChart3,
  ShoppingBag,
  TrendingUp,
  ShoppingCart,
  Check
} from 'lucide-react';
import { Language, StoreProduct } from '../types';
import {
  SolutionCatalogType,
  SolutionTemplateItem,
  SOLUTION_CATALOG_META,
  SOLUTION_TEMPLATES_DATA
} from '../data/solutionTemplatesData';

interface SolutionTemplatesModalProps {
  isOpen: boolean;
  catalogType: SolutionCatalogType | null;
  onClose: () => void;
  lang: Language;
  phone: string;
  onOrderTemplate: (serviceTitle: string) => void;
  onAddTemplateToCart?: (item: StoreProduct) => void;
}

export const SolutionTemplatesModal: React.FC<SolutionTemplatesModalProps> = ({
  isOpen,
  catalogType,
  onClose,
  lang,
  onOrderTemplate,
  onAddTemplateToCart
}) => {
  const isAr = lang === 'ar';
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string>('all');
  const [previewTemplate, setPreviewTemplate] = useState<SolutionTemplateItem | null>(null);
  const [previewActiveModuleIdx, setPreviewActiveModuleIdx] = useState(0);
  const [previewScreenIdx, setPreviewScreenIdx] = useState(0);
  const [addedTplId, setAddedTplId] = useState<string | null>(null);

  // Reset modal internal state whenever category changes or opens
  useEffect(() => {
    setSearch('');
    setActiveTag('all');
    setPreviewTemplate(null);
    setPreviewActiveModuleIdx(0);
    setPreviewScreenIdx(0);
  }, [catalogType, isOpen]);

  if (!isOpen || !catalogType) return null;

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const meta = SOLUTION_CATALOG_META[catalogType];
  const categoryItems = SOLUTION_TEMPLATES_DATA.filter((item) => item.catalogType === catalogType);

  const getCatalogIcon = (type: SolutionCatalogType) => {
    switch (type) {
      case 'ecommerce':
        return <Store className="w-5 h-5" />;
      case 'erp':
        return <Calculator className="w-5 h-5" />;
      case 'marketing':
        return <Megaphone className="w-5 h-5" />;
    }
  };

  const query = search.trim().toLowerCase();
  const filteredTemplates = categoryItems.filter((tpl) => {
    const matchesTag = activeTag === 'all' || tpl.tagKey === activeTag;
    if (!query) return matchesTag;
    return (
      matchesTag &&
      (tpl.titleAr.toLowerCase().includes(query) ||
        tpl.titleEn.toLowerCase().includes(query) ||
        tpl.descAr.toLowerCase().includes(query) ||
        tpl.categoryAr.toLowerCase().includes(query) ||
        tpl.audienceAr.toLowerCase().includes(query))
    );
  });

  const handleRequestTemplate = (title: string) => {
    onClose();
    onOrderTemplate(title);
  };

  const handleAddTemplateCart = (tpl: SolutionTemplateItem) => {
    if (!onAddTemplateToCart) return;
    onAddTemplateToCart({
      id: `tpl-cart-${tpl.id}`,
      title: tpl.titleAr,
      titleEn: tpl.titleEn,
      category: 'all',
      categoryName: tpl.categoryAr,
      categoryNameEn: tpl.categoryEn,
      priceYer: 0,
      priceUsd: 0,
      soldCount: 'جاهز',
      soldCountEn: 'Ready',
      description: tpl.descAr,
      descriptionEn: tpl.descEn,
      imageSrc: tpl.previewImage,
      itemType: 'template',
      priceLabelAr: 'قالب جاهز للتنفيذ (تسعير حسب الباقة)',
      priceLabelEn: 'Ready Template (Package Quote)'
    });
    setAddedTplId(tpl.id);
    setTimeout(() => setAddedTplId(null), 1200);
  };

  // Interactive Styled UI Stage for templates that don't use an external raster image
  const renderStyledUiMockup = (
    tpl: SolutionTemplateItem,
    variant: 'card' | 'enlarged' | 'thumb',
    screenIdx: number = 0
  ) => {
    const activeMod = tpl.previewModules[Math.max(0, screenIdx - 1)] || tpl.previewModules[0];
    const barHeights =
      screenIdx === 0
        ? [45, 72, 58, 88, 66, 94]
        : screenIdx === 1
        ? [62, 52, 84, 70, 92, 78]
        : screenIdx === 2
        ? [38, 65, 76, 60, 88, 96]
        : [70, 82, 54, 90, 74, 86];

    if (variant === 'thumb') {
      return (
        <div className="w-full h-full bg-slate-50 flex flex-col overflow-hidden">
          <div className={`${tpl.previewHeaderBg} h-2.5 w-full`} />
          <div className="p-1.5 flex-1 flex flex-col justify-between gap-1">
            <div className="grid grid-cols-3 gap-1">
              {tpl.previewStats.map((s, idx) => (
                <div key={idx} className="bg-white rounded-[3px] px-0.5 py-0.5 border border-slate-200 text-center">
                  <div className="text-[6px] font-black text-slate-800 truncate">{s.value}</div>
                </div>
              ))}
            </div>
            <div className="flex items-end gap-0.5 h-5 px-1">
              {barHeights.map((h, bIdx) => (
                <div
                  key={bIdx}
                  className={`flex-1 rounded-t-[2px] bg-gradient-to-t ${tpl.accentGradient}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    const isEnlarged = variant === 'enlarged';

    return (
      <div className={`w-full bg-[#F8FAFF] flex flex-col justify-between overflow-hidden ${isEnlarged ? 'p-5 sm:p-6 min-h-[270px]' : 'h-44 p-3'}`}>
        {/* Mini Interface Header Strip */}
        <div className={`${tpl.previewHeaderBg} text-white rounded-xl px-3 py-2 flex items-center justify-between gap-2 shadow-xs`}>
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              {catalogType === 'ecommerce' ? (
                <ShoppingBag className="w-3.5 h-3.5" />
              ) : catalogType === 'erp' ? (
                <BarChart3 className="w-3.5 h-3.5" />
              ) : (
                <TrendingUp className="w-3.5 h-3.5" />
              )}
            </span>
            <span className="text-[11px] font-black truncate">
              {isEnlarged
                ? isAr
                  ? activeMod.titleAr
                  : activeMod.titleEn
                : isAr
                ? tpl.categoryAr
                : tpl.categoryEn}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-300" />
            <span className="text-[9px] font-bold text-white/90">LIVE UI</span>
          </div>
        </div>

        {/* KPI Cards Row */}
        <div className="grid grid-cols-3 gap-2 my-2">
          {tpl.previewStats.map((st, idx) => (
            <div key={idx} className="bg-white rounded-xl p-2 border border-slate-200/80 shadow-2xs text-center">
              <div className={`${isEnlarged ? 'text-base' : 'text-xs'} font-black text-slate-900 tabular-nums`}>
                {st.value}
              </div>
              <div className="text-[9px] font-bold text-slate-500 truncate mt-0.5">
                {isAr ? st.labelAr : st.labelEn}
              </div>
            </div>
          ))}
        </div>

        {/* Visual Chart + Module Table Preview */}
        <div className="grid grid-cols-12 gap-2 items-end flex-1">
          <div className="col-span-5 bg-white rounded-xl p-2 border border-slate-200/80 h-full flex items-end gap-1 min-h-[54px]">
            {barHeights.map((h, bIdx) => (
              <div
                key={bIdx}
                className={`flex-1 rounded-t-sm bg-gradient-to-t ${tpl.accentGradient} opacity-85`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="col-span-7 space-y-1">
            {tpl.previewModules.slice(0, 2).map((m, mIdx) => (
              <div
                key={mIdx}
                className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/80 flex items-center justify-between gap-1.5"
              >
                <span className="text-[9px] font-bold text-slate-800 truncate">
                  {isAr ? m.titleAr : m.titleEn}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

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
            <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-sky-400 via-blue-200 to-amber-400 shadow-md shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/1796761209584_4d954da4.jpg"
                alt={isAr ? meta.titleAr : meta.titleEn}
                className="w-full h-full object-cover rounded-xl bg-white"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white truncate">
                  {isAr ? meta.titleAr : meta.titleEn}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[10px] font-bold">
                  {getCatalogIcon(catalogType)}
                  <span>{isAr ? meta.badgeAr : meta.badgeEn}</span>
                </span>
              </div>
              <p className="text-xs text-blue-200 mt-0.5 truncate">
                {isAr ? meta.subtitleAr : meta.subtitleEn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label={isAr ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Live Preview Mode */}
        {previewTemplate ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6 bg-gradient-to-b from-slate-50 to-blue-50/40">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-blue-100 shadow-xs">
              <button
                type="button"
                onClick={() => {
                  setPreviewTemplate(null);
                  setPreviewActiveModuleIdx(0);
                  setPreviewScreenIdx(0);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                <ArrowIcon className="w-4 h-4 rotate-180" />
                <span>{isAr ? 'العودة إلى قائمة القوالب والنماذج' : 'Back to Templates'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <Eye className="w-3.5 h-3.5" />
                  {isAr ? 'معاينة تفاعلية للنموذج' : 'Interactive Preview'}
                </span>
                {onAddTemplateToCart && (
                  <button
                    type="button"
                    onClick={() => handleAddTemplateCart(previewTemplate)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-sm transition cursor-pointer ${
                      addedTplId === previewTemplate.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                    }`}
                  >
                    {addedTplId === previewTemplate.id ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    <span>{addedTplId === previewTemplate.id ? (isAr ? 'أُضيف للسلة' : 'Added') : (isAr ? 'إضافة للسلة' : 'Add to Cart')}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleRequestTemplate(
                      isAr
                        ? `طلب تنفيذ: ${previewTemplate.titleAr}`
                        : `Order Template: ${previewTemplate.titleEn}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-black shadow-md transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isAr ? 'اطلب تنفيذ هذا النموذج الآن' : 'Order This Template Now'}</span>
                </button>
              </div>
            </div>

            {/* Simulated Browser Frame */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 max-w-md mx-auto bg-white rounded-lg px-3 py-1 text-[11px] font-mono text-slate-500 border border-slate-200 text-center truncate" dir="ltr">
                  https://{previewTemplate.id}.rqeebpro.store
                </div>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                  {isAr ? 'جاهز للتشغيل' : 'Ready to Launch'}
                </span>
              </div>

              {/* Screenshots & Thumbnails Gallery */}
              <div className="p-4 sm:p-6 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                      <Images className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-slate-900">
                        {isAr ? 'صور مصغرة ومعاينة واجهات النموذج' : 'Template Screenshots & Screen Thumbnails'}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {isAr ? 'اضغط على أي صورة مصغرة بالأسفل لاستعراض الشاشة كاملة' : 'Click any thumbnail below to switch preview screen'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                    {isAr ? `شاشة ${previewScreenIdx + 1} من 4` : `Screen ${previewScreenIdx + 1} of 4`}
                  </span>
                </div>

                {/* Enlarged Preview Display */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900/5 shadow-md">
                  {previewScreenIdx === 0 ? (
                    previewTemplate.previewImage ? (
                      <div className="relative bg-slate-100">
                        <img
                          src={previewTemplate.previewImage}
                          alt={isAr ? previewTemplate.titleAr : previewTemplate.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full max-h-[430px] object-contain mx-auto bg-slate-100"
                        />
                        <div className="px-4 py-2.5 bg-white/95 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                          <span className="font-black text-slate-900">
                            {isAr ? '1. التصميم الكامل للواجهة الرئيسية' : '1. Full Main Dashboard / Storefront Design'}
                          </span>
                          <span className="text-[11px] text-emerald-700 font-bold">
                            {isAr ? 'متجاوب مع الجوال والكمبيوتر' : 'Mobile & Desktop Responsive'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      renderStyledUiMockup(previewTemplate, 'enlarged', 0)
                    )
                  ) : (
                    <div className="bg-white">
                      <div className={`${previewTemplate.previewHeaderBg} text-white px-5 py-4 flex items-center justify-between gap-3`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                            {getCatalogIcon(catalogType)}
                          </div>
                          <div>
                            <div className="text-sm sm:text-base font-black">
                              {isAr
                                ? previewTemplate.previewModules[previewScreenIdx - 1]?.titleAr
                                : previewTemplate.previewModules[previewScreenIdx - 1]?.titleEn}
                            </div>
                            <div className="text-[11px] text-white/80">
                              {isAr
                                ? previewTemplate.previewModules[previewScreenIdx - 1]?.metaAr
                                : previewTemplate.previewModules[previewScreenIdx - 1]?.metaEn}
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/20 text-[11px] font-bold">
                          {isAr ? `معاينة الشاشة ${previewScreenIdx + 1}` : `Screen ${previewScreenIdx + 1}`}
                        </span>
                      </div>

                      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#F8FAFF]">
                        <div className="md:col-span-6 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-white">
                          {previewTemplate.previewImage ? (
                            <img
                              src={previewTemplate.previewImage}
                              alt={
                                isAr
                                  ? previewTemplate.previewModules[previewScreenIdx - 1]?.titleAr
                                  : previewTemplate.previewModules[previewScreenIdx - 1]?.titleEn
                              }
                              referrerPolicy="no-referrer"
                              className={`w-full h-56 sm:h-64 object-cover transition-transform duration-300 ${
                                previewScreenIdx === 1
                                  ? 'object-left-top scale-110'
                                  : previewScreenIdx === 2
                                  ? 'object-center scale-110'
                                  : 'object-right-bottom scale-110'
                              }`}
                            />
                          ) : (
                            renderStyledUiMockup(previewTemplate, 'enlarged', previewScreenIdx)
                          )}
                        </div>
                        <div className="md:col-span-6 space-y-3">
                          <div className="grid grid-cols-3 gap-2">
                            {previewTemplate.previewStats.map((st, sIdx) => (
                              <div key={sIdx} className="bg-white rounded-xl p-2.5 border border-blue-100 text-center shadow-2xs">
                                <div className="text-sm sm:text-base font-black text-blue-700 tabular-nums">{st.value}</div>
                                <div className="text-[10px] font-bold text-slate-500 mt-0.5">{isAr ? st.labelAr : st.labelEn}</div>
                              </div>
                            ))}
                          </div>
                          <div className="bg-white rounded-xl p-3.5 border border-slate-200 space-y-2">
                            <div className="text-xs font-black text-slate-900">
                              {isAr ? 'محتويات هذه الواجهة:' : 'Screen Capabilities:'}
                            </div>
                            {(isAr ? previewTemplate.featuresAr : previewTemplate.featuresEn).slice(0, 3).map((f, fIdx) => (
                              <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 4 Clickable Thumbnails Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewScreenIdx(0)}
                    className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer text-start bg-white ${
                      previewScreenIdx === 0
                        ? 'border-blue-600 ring-2 ring-blue-100 shadow-md'
                        : 'border-slate-200 hover:border-blue-300 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="relative h-20 sm:h-24 bg-slate-100 overflow-hidden">
                      {previewTemplate.previewImage ? (
                        <img
                          src={previewTemplate.previewImage}
                          alt={isAr ? 'الواجهة الرئيسية' : 'Main UI'}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        renderStyledUiMockup(previewTemplate, 'thumb', 0)
                      )}
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-slate-900/75 text-white text-[9px] font-bold">
                        1
                      </span>
                    </div>
                    <div className="p-2 text-[11px] font-black text-slate-800 truncate">
                      {isAr ? 'الواجهة الرئيسية' : 'Main Dashboard'}
                    </div>
                  </button>

                  {previewTemplate.previewModules.map((mod, mIdx) => {
                    const screenNum = mIdx + 1;
                    const isActive = previewScreenIdx === screenNum;
                    const cropClass =
                      screenNum === 1
                        ? 'object-left-top scale-125'
                        : screenNum === 2
                        ? 'object-center scale-125'
                        : 'object-right-bottom scale-125';

                    return (
                      <button
                        key={mIdx}
                        type="button"
                        onClick={() => {
                          setPreviewScreenIdx(screenNum);
                          setPreviewActiveModuleIdx(mIdx);
                        }}
                        className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer text-start bg-white ${
                          isActive
                            ? 'border-blue-600 ring-2 ring-blue-100 shadow-md'
                            : 'border-slate-200 hover:border-blue-300 opacity-85 hover:opacity-100'
                        }`}
                      >
                        <div className="relative h-20 sm:h-24 bg-slate-100 overflow-hidden">
                          {previewTemplate.previewImage ? (
                            <img
                              src={previewTemplate.previewImage}
                              alt={isAr ? mod.titleAr : mod.titleEn}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover ${cropClass} group-hover:scale-135 transition-transform duration-300`}
                            />
                          ) : (
                            renderStyledUiMockup(previewTemplate, 'thumb', screenNum)
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                          <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-slate-900/75 text-white text-[9px] font-bold">
                            {screenNum + 1}
                          </span>
                          <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-bold text-white truncate">
                            {isAr ? mod.metaAr : mod.metaEn}
                          </span>
                        </div>
                        <div className="p-2 text-[11px] font-black text-slate-800 truncate">
                          {isAr ? mod.titleAr : mod.titleEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modules List + Selected Module Detail */}
              <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F8FAFF]">
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">
                    {isAr ? 'مكونات وشاشات النموذج (اضغط للمعاينة):' : 'Interactive Modules:'}
                  </div>
                  {previewTemplate.previewModules.map((mod, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPreviewActiveModuleIdx(idx);
                        setPreviewScreenIdx(idx + 1);
                      }}
                      className={`w-full text-start p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                        previewActiveModuleIdx === idx
                          ? 'bg-white border-blue-500 shadow-md ring-2 ring-blue-100'
                          : 'bg-white/70 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-black text-slate-900">
                          {isAr ? mod.titleAr : mod.titleEn}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {isAr ? mod.metaAr : mod.metaEn}
                        </div>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          previewActiveModuleIdx === idx
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-blue-100 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${previewTemplate.accentGradient} text-white flex items-center justify-center`}>
                          <Layers className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-black text-slate-900">
                            {isAr
                              ? previewTemplate.previewModules[previewActiveModuleIdx]?.titleAr
                              : previewTemplate.previewModules[previewActiveModuleIdx]?.titleEn}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {isAr
                              ? previewTemplate.previewModules[previewActiveModuleIdx]?.metaAr
                              : previewTemplate.previewModules[previewActiveModuleIdx]?.metaEn}
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        {isAr ? 'نموذج جاهز' : 'Ready'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isAr ? previewTemplate.descAr : previewTemplate.descEn}
                    </p>

                    <div className="space-y-2">
                      <div className="text-xs font-black text-slate-800">
                        {isAr ? 'أبرز المزايا المدمجة:' : 'Included Capabilities:'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(isAr ? previewTemplate.featuresAr : previewTemplate.featuresEn).map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                      <span>
                        {isAr
                          ? 'تنفيذ وتخصيص كامل باسم مشروعك مع دعم فني متواصل من رقيب'
                          : 'Customized for your brand with full support from Rqeeb'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleRequestTemplate(
                          isAr
                            ? `طلب تنفيذ: ${previewTemplate.titleAr}`
                            : `Order Template: ${previewTemplate.titleEn}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isAr ? 'اطلب هذا النموذج الآن' : 'Order Template'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Main Catalog Grid View */
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6">
            {/* Filter Chips + Search Bar */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTag('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTag === 'all'
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {isAr ? `الكل (${categoryItems.length})` : `All (${categoryItems.length})`}
                </button>
                {categoryItems.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setActiveTag(tpl.tagKey)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      activeTag === tpl.tagKey
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                    }`}
                  >
                    {isAr ? tpl.categoryAr : tpl.categoryEn}
                  </button>
                ))}
              </div>

              <div className="relative lg:w-64 shrink-0">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث في النماذج...' : 'Search templates...'}
                  className={`w-full py-2 ${isAr ? 'pr-10 pl-3' : 'pl-10 pr-3'} rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500`}
                />
              </div>
            </div>

            {/* Templates Grid */}
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {filteredTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Visual Thumbnail Preview + Mini 4-Screen Strip */}
                      <div className="p-3 bg-slate-100/80 border-b border-slate-200 space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewTemplate(tpl);
                            setPreviewActiveModuleIdx(0);
                            setPreviewScreenIdx(0);
                          }}
                          className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs relative group/thumb block cursor-pointer text-start"
                        >
                          {tpl.previewImage ? (
                            <img
                              src={tpl.previewImage}
                              alt={isAr ? tpl.titleAr : tpl.titleEn}
                              referrerPolicy="no-referrer"
                              className="w-full h-44 object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            renderStyledUiMockup(tpl, 'card', 0)
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-75 group-hover/thumb:opacity-95 transition" />
                          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10px] font-black shadow-xs">
                              <Images className="w-3 h-3 text-blue-600" />
                              {isAr ? '4 صور معاينة' : '4 Screen Previews'}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-bold">
                              <Eye className="w-3 h-3" />
                              {isAr ? 'معاينة' : 'Preview'}
                            </span>
                          </div>
                        </button>

                        {/* 4 Mini Thumbnails Row */}
                        <div className="grid grid-cols-4 gap-1.5">
                          {[0, 1, 2, 3].map((thumbIdx) => (
                            <button
                              key={thumbIdx}
                              type="button"
                              onClick={() => {
                                setPreviewTemplate(tpl);
                                setPreviewActiveModuleIdx(Math.max(0, thumbIdx - 1));
                                setPreviewScreenIdx(thumbIdx);
                              }}
                              className="h-10 rounded-lg overflow-hidden border border-slate-200 hover:border-blue-500 transition cursor-pointer bg-white"
                              title={isAr ? `معاينة الشاشة ${thumbIdx + 1}` : `Preview screen ${thumbIdx + 1}`}
                            >
                              {tpl.previewImage ? (
                                <img
                                  src={tpl.previewImage}
                                  alt={`${isAr ? tpl.titleAr : tpl.titleEn} ${thumbIdx + 1}`}
                                  referrerPolicy="no-referrer"
                                  className={`w-full h-full object-cover ${
                                    thumbIdx === 0
                                      ? 'object-center'
                                      : thumbIdx === 1
                                      ? 'object-left-top scale-125'
                                      : thumbIdx === 2
                                      ? 'object-center scale-125'
                                      : 'object-right-bottom scale-125'
                                  }`}
                                />
                              ) : (
                                renderStyledUiMockup(tpl, 'thumb', thumbIdx)
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Card Details */}
                      <div className="p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${tpl.badgeClasses}`}>
                            <Users className="w-3 h-3" />
                            {isAr ? tpl.categoryAr : tpl.categoryEn}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                            <Award className="w-3 h-3" />
                            {isAr ? 'نموذج جاهز' : 'Ready'}
                          </span>
                        </div>

                        <h4 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                          {isAr ? tpl.titleAr : tpl.titleEn}
                        </h4>
                        <p className="text-[11px] font-semibold text-blue-700">
                          {isAr ? tpl.audienceAr : tpl.audienceEn}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {isAr ? tpl.descAr : tpl.descEn}
                        </p>

                        <ul className="space-y-1 pt-1">
                          {(isAr ? tpl.featuresAr : tpl.featuresEn).slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer Buttons */}
                    <div className="px-4 pb-4 pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewTemplate(tpl);
                          setPreviewActiveModuleIdx(0);
                          setPreviewScreenIdx(0);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span>{isAr ? 'معاينة النموذج' : 'Live Preview'}</span>
                      </button>
                      {onAddTemplateToCart && (
                        <button
                          type="button"
                          onClick={() => handleAddTemplateCart(tpl)}
                          className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                            addedTplId === tpl.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                          }`}
                          title={isAr ? 'أضف النموذج للسلة' : 'Add to Cart'}
                        >
                          {addedTplId === tpl.id ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                          <span>{addedTplId === tpl.id ? (isAr ? 'أُضيف' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          handleRequestTemplate(
                            isAr
                              ? `طلب تنفيذ: ${tpl.titleAr}`
                              : `Order Template: ${tpl.titleEn}`
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs font-black transition cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isAr ? 'طلب الآن' : 'Order'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-blue-100 p-10 text-center space-y-3">
                <Layers className="w-10 h-10 text-blue-400 mx-auto" />
                <div className="text-base font-black text-slate-800">
                  {isAr ? 'لا توجد نماذج مطابقة للبحث' : 'No matching templates'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveTag('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'عرض جميع النماذج' : 'Show All Templates'}
                </button>
              </div>
            )}

            {/* Bottom Custom CTA Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0A2351] via-[#13387D] to-[#1D4ED8] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div className="space-y-1 text-center sm:text-start">
                <div className="text-sm sm:text-base font-black">
                  {isAr ? meta.ctaTitleAr : meta.ctaTitleEn}
                </div>
                <p className="text-xs text-blue-100">
                  {isAr ? meta.ctaDescAr : meta.ctaDescEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleRequestTemplate(isAr ? meta.ctaOrderAr : meta.ctaOrderEn)
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black shadow-md transition cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'اطلب تصميماً خاصاً الآن' : 'Request Custom Build'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
