import storeElectronicsImg from '../assets/images/store_tpl_electronics_ui_1796821000534.jpg';
import storeFashionImg from '../assets/images/store_tpl_fashion_ui_1796821002115.jpg';
import erpAccountingImg from '../assets/images/erp_tpl_accounting_ui_1796821001235.jpg';
import erpInventoryImg from '../assets/images/erp_tpl_inventory_ui_1796821001695.jpg';
import mktAdsAnalyticsImg from '../assets/images/mkt_tpl_ads_analytics_ui_1796821001780.jpg';
import mktFunnelLandingImg from '../assets/images/mkt_tpl_funnel_landing_ui_1796821003821.jpg';

export type SolutionCatalogType = 'ecommerce' | 'erp' | 'marketing';

export interface SolutionScreenModule {
  titleAr: string;
  titleEn: string;
  metaAr: string;
  metaEn: string;
}

export interface SolutionTemplateItem {
  id: string;
  catalogType: SolutionCatalogType;
  tagKey: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  audienceAr: string;
  audienceEn: string;
  descAr: string;
  descEn: string;
  featuresAr: string[];
  featuresEn: string[];
  accentGradient: string;
  badgeClasses: string;
  previewHeaderBg: string;
  previewStats: { labelAr: string; labelEn: string; value: string }[];
  previewModules: SolutionScreenModule[];
  previewImage?: string;
}

export const SOLUTION_CATALOG_META: Record<
  SolutionCatalogType,
  {
    titleAr: string;
    titleEn: string;
    subtitleAr: string;
    subtitleEn: string;
    badgeAr: string;
    badgeEn: string;
    ctaTitleAr: string;
    ctaTitleEn: string;
    ctaDescAr: string;
    ctaDescEn: string;
    ctaOrderAr: string;
    ctaOrderEn: string;
  }
> = {
  ecommerce: {
    titleAr: 'نماذج وقوالب المتاجر الإلكترونية الجاهزة',
    titleEn: 'Ready-Made E-Commerce Store Templates',
    subtitleAr: 'متاجر متكاملة بالريال والدولار، سلة شراء، دفع بالمحافظ الإلكترونية، ولوحة إدارة فورية',
    subtitleEn: 'Full e-commerce storefronts with cart, local e-wallet checkout & admin dashboard',
    badgeAr: 'تجارة إلكترونية متكاملة',
    badgeEn: 'Pro E-Commerce Kits',
    ctaTitleAr: 'هل ترغب في إطلاق متجرك الإلكتروني الخاص بمواصفات مخصصة؟',
    ctaTitleEn: 'Ready to launch your own custom online store?',
    ctaDescAr: 'نربط متجرك بمحافظ الدفع المحلية (جيب، جوالي، ون كاش، فلوسك، الكريمي) مع ربط مباشر بواتساب وتطبيق أندرويد.',
    ctaDescEn: 'Includes local e-wallet checkout, WhatsApp ordering, SEO indexing & optional Android app.',
    ctaOrderAr: 'طلب تصميم متجر إلكتروني مخصص',
    ctaOrderEn: 'Custom E-Commerce Online Store Request'
  },
  erp: {
    titleAr: 'نماذج وقوالب الأنظمة الإدارية والمحاسبية',
    titleEn: 'Ready Admin, ERP & Accounting Systems',
    subtitleAr: 'أنظمة سحابية ومحلية دقيقة لإدارة الفواتير، المخازن، نقاط البيع، الرواتب، والتقارير المالية',
    subtitleEn: 'Cloud & on-premise ERP templates for invoicing, POS, inventory, HR & payroll',
    badgeAr: 'أنظمة ERP ومحاسبة ذكية',
    badgeEn: 'Smart ERP & Finance',
    ctaTitleAr: 'هل تحتاج نظاماً إدارياً أو محاسبياً مفصلاً لنشاطك التجاري؟',
    ctaTitleEn: 'Need a tailored ERP or accounting system for your enterprise?',
    ctaDescAr: 'نصمم نظامك مع صلاحيات متعددة للموظفين، طباعة فواتير باركود، جرد مخزني آلي، وتقارير أرباح وخسائر لحظية.',
    ctaDescEn: 'Multi-role permissions, barcode invoicing, live stock alerts & profit/loss reports.',
    ctaOrderAr: 'طلب برمجة نظام إداري ومحاسبي مخصص',
    ctaOrderEn: 'Custom ERP & Accounting System Development'
  },
  marketing: {
    titleAr: 'نماذج وباقات التسويق الرقمي والحملات الممولة',
    titleEn: 'Digital Marketing, Funnels & Ad Templates',
    subtitleAr: 'استراتيجيات حملات ممولة، صفحات هبوط عالية التحويل، تقارير ROAS، وأتمتة رسائل واتساب',
    subtitleEn: 'Paid ad campaign kits, high-converting funnels, ROAS analytics & WhatsApp automation',
    badgeAr: 'نمو ومبيعات مضاعفة',
    badgeEn: 'Performance Marketing',
    ctaTitleAr: 'هل تريد إطلاق حملة تسويقية متكاملة تضاعف مبيعات مشروعك؟',
    ctaTitleEn: 'Ready to launch a high-ROI marketing campaign?',
    ctaDescAr: 'فريق رقيب للتسويق الرقمي يجهز لك التصاميم، صفحات الهبوط، استهداف الجمهور، وتقارير النتائج اليومية.',
    ctaDescEn: 'Our performance team handles creatives, targeting, pixel tracking & conversion optimization.',
    ctaOrderAr: 'طلب خطة وحملة تسويق رقمي متكاملة',
    ctaOrderEn: 'Custom Digital Marketing & Campaign Plan'
  }
};

export const SOLUTION_TEMPLATES_DATA: SolutionTemplateItem[] = [
  // ==================== 1. E-COMMERCE TEMPLATES ====================
  {
    id: 'ecom-electronics-pro',
    catalogType: 'ecommerce',
    tagKey: 'electronics',
    titleAr: 'قالب متجر الإلكترونيات والهواتف الذكية',
    titleEn: 'Electronics & Smartphones Store Template',
    categoryAr: 'إلكترونيات وهواتف',
    categoryEn: 'Electronics & Tech',
    audienceAr: 'لمحلات الجوالات، اللابتوبات، والإكسسوارات التقنية',
    audienceEn: 'For smartphone shops, gadget & tech retailers',
    descAr: 'تصميم تقني عصري يدعم عرض مواصفات الأجهزة، مقارنة الأسعار بعملتين (ريال/دولار)، سلة شراء سريعة، والدفع عبر المحافظ الإلكترونية.',
    descEn: 'Sleek tech storefront featuring spec comparison, dual-currency pricing, fast cart drawer, and e-wallet checkout.',
    featuresAr: [
      'دعم الأسعار بالريال اليمني والدولار الأمريكي مع تحويل فوري',
      'بحث ذكي وفلاتر حسب الماركة، الذاكرة، والسعر',
      'إتمام الطلب وإرسال الفاتورة مباشرة لواتساب المتجر',
      'لوحة تحكم لإضافة المنتجات وإدارة المخزون والخصومات'
    ],
    featuresEn: [
      'Dual-currency pricing & instant search filters',
      'Category filtering by brand, storage & specs',
      'Direct WhatsApp & e-wallet order checkout',
      'Admin panel for stock, pricing & promo badges'
    ],
    accentGradient: 'from-blue-600 to-indigo-700',
    badgeClasses: 'bg-blue-50 text-blue-700 border-blue-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0A2351] to-[#2563EB]',
    previewStats: [
      { labelAr: 'المنتجات النشطة', labelEn: 'Active SKUs', value: '450+' },
      { labelAr: 'معدل إتمام الشراء', labelEn: 'Checkout Rate', value: '4.8%' },
      { labelAr: 'سرعة التحميل', labelEn: 'Load Speed', value: '0.7s' }
    ],
    previewModules: [
      { titleAr: 'واجهة المتجر والعروض المميزة', metaAr: 'سلايدر عروض + تصنيفات ذكية', titleEn: 'Storefront & Featured Deals', metaEn: 'Hero slider + smart filters' },
      { titleAr: 'صفحة المنتج والمواصفات التقنية', metaAr: 'صور متعددة + اختيار السعة واللون', titleEn: 'Product Specs & Variants', metaEn: 'Gallery + color & storage' },
      { titleAr: 'سلة المشتريات والدفع بالمحافظ', metaAr: 'جيب • جوالي • ون كاش • الكريمي', titleEn: 'Cart & E-Wallet Checkout', metaEn: 'Instant bill + WhatsApp' }
    ],
    previewImage: storeElectronicsImg
  },
  {
    id: 'ecom-fashion-luxury',
    catalogType: 'ecommerce',
    tagKey: 'fashion',
    titleAr: 'قالب متجر الأزياء والعطور والموضة الفاخر',
    titleEn: 'Luxury Fashion, Perfumes & Boutique Store',
    categoryAr: 'أزياء وعطور',
    categoryEn: 'Fashion & Perfumes',
    audienceAr: 'لمحلات الملابس، العطور، الساعات، والهدايا الفاخرة',
    audienceEn: 'For boutiques, perfume brands & apparel stores',
    descAr: 'هوية بصرية راقية تبرز جمال المنتجات مع اختيار المقاسات والألوان داخل نافذة المعاينة السريعة، كوبونات خصم، وسجل مبيعات متكامل.',
    descEn: 'Editorial boutique storefront with quick-shop size & color pickers, lookbook banners, discount coupons, and wishlist.',
    featuresAr: [
      'معاينة سريعة للمنتج مع اختيار المقاس واللون بسهولة',
      'تشكيلات موسمية وعروض «الأكثر مبيعاً» بتصميم جذاب',
      'نظام كوبونات خصم وشحن مجاني فوق حد معين',
      'ربط كامل مع إنستغرام وتيك توك لزيادة المبيعات'
    ],
    featuresEn: [
      'Quick-shop drawer with size & color selectors',
      'Curated seasonal lookbooks & trending badges',
      'Promo coupon codes & free-shipping thresholds',
      'Instagram & TikTok catalog integration ready'
    ],
    accentGradient: 'from-stone-800 to-amber-700',
    badgeClasses: 'bg-amber-50 text-amber-800 border-amber-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#292524] to-[#92400E]',
    previewStats: [
      { labelAr: 'المجموعات الموسمية', labelEn: 'Collections', value: '18' },
      { labelAr: 'الطلبات اليومية', labelEn: 'Daily Orders', value: '120+' },
      { labelAr: 'تقييم العملاء', labelEn: 'Buyer Score', value: '4.9/5' }
    ],
    previewModules: [
      { titleAr: 'عرض التشكيلات والموضة (Lookbook)', metaAr: 'تصوير تحريري + أزرار تسوق فوري', titleEn: 'Editorial Lookbook Showcase', metaEn: 'Featured seasonal drops' },
      { titleAr: 'نافذة الشراء السريع والمقاسات', metaAr: 'S • M • L • XL + الألوان', titleEn: 'Quick Shop & Size Drawer', metaEn: 'Instant variant selection' },
      { titleAr: 'تغليف الهدايا وكوبونات الخصم', metaAr: 'كود خصم + تتبع الطلب', titleEn: 'Gift Wrap & Coupon Engine', metaEn: 'Discount codes + tracking' }
    ],
    previewImage: storeFashionImg
  },
  {
    id: 'ecom-supermarket-express',
    catalogType: 'ecommerce',
    tagKey: 'grocery',
    titleAr: 'قالب سوبرماركت ومتجر توصيل الطلبات اليومية',
    titleEn: 'Supermarket & Express Grocery Delivery Store',
    categoryAr: 'سوبرماركت وتوصيل',
    categoryEn: 'Grocery & Express',
    audienceAr: 'للمراكز التموينية، السوبرماركت، الصيدليات، والمخابز',
    audienceEn: 'For supermarkets, mini-marts & delivery stores',
    descAr: 'تجربة تسوق فائقة السرعة تتيح للزبون إضافة المنتجات للسلة بضغطة واحدة مع تحديد عنوان التوصيل على الخريطة ومتابعة حالة التوصيل.',
    descEn: 'Ultra-fast daily grocery shopping experience with one-tap add-to-cart, GPS delivery pin, and order status updates.',
    featuresAr: [
      'إضافة وتعديل الكميات فوراً من القائمة دون مغادرة الصفحة',
      'تصنيفات سريعة (مواد غذائية، مشروبات، منظفات، طازج)',
      'حاسبة رسوم التوصيل حسب الحي والمنطقة تلقائياً',
      'تطبيق ويب سريع PWA يعمل بسلاسة على هواتف العملاء'
    ],
    featuresEn: [
      'One-tap quantity controls directly on product cards',
      'Instant aisle categories & daily flash discounts',
      'Zone-based delivery fee & ETA calculation',
      'PWA mobile-first speed for repeat shoppers'
    ],
    accentGradient: 'from-emerald-600 to-teal-700',
    badgeClasses: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#065F46] to-[#059669]',
    previewStats: [
      { labelAr: 'الأصناف المتوفرة', labelEn: 'Store Items', value: '1,600+' },
      { labelAr: 'متوسط التوصيل', labelEn: 'Delivery ETA', value: '25 د' },
      { labelAr: 'العملاء المتكررون', labelEn: 'Repeat Rate', value: '82%' }
    ],
    previewModules: [
      { titleAr: 'رفوف التصنيفات والعروض اليومية', metaAr: 'إضافة فورية + خصومات اليوم', titleEn: 'Aisle Shelves & Flash Deals', metaEn: '1-tap cart + daily promos' },
      { titleAr: 'تحديد موقع التوصيل والحي', metaAr: 'رسوم التوصيل + وقت الوصول', titleEn: 'Delivery Zone & GPS Pin', metaEn: 'Live fee + ETA calculator' },
      { titleAr: 'لوحة تجهيز الطلبات والمندوبين', metaAr: 'جديد • قيد التجهيز • تم التوصيل', titleEn: 'Dispatch & Rider Tracking', metaEn: 'Real-time order pipeline' }
    ]
  },
  {
    id: 'ecom-multivendor-market',
    catalogType: 'ecommerce',
    tagKey: 'marketplace',
    titleAr: 'قالب سوق إلكتروني متعدد التجار (Marketplace)',
    titleEn: 'Multi-Vendor Online Marketplace Platform',
    categoryAr: 'متعدد التجار',
    categoryEn: 'Multi-Vendor Market',
    audienceAr: 'للمشاريع التجارية الكبرى والأسواق الرقمية المحلية',
    audienceEn: 'For regional marketplaces & multi-merchant hubs',
    descAr: 'منصة تسوق شاملة تتيح لعشرات التجار فتح متاجر فرعية وإدارة منتجاتهم وطلباتهم بينما يدير المالك العمولات والتوصيل والمحفظة المالية.',
    descEn: 'Scalable marketplace empowering multiple sellers to manage their own catalogs while platform owners oversee commissions & payouts.',
    featuresAr: [
      'لوحة تحكم مستقلة لكل تاجر لإدارة منتجاته ومبيعاته',
      'نظام حساب عمولة المنصة التلقائي من كل طلب',
      'سلة موحدة للعميل تدعم الشراء من عدة تجار في طلب واحد',
      'نظام تقييمات ومراجعات موثقة للمنتجات والبائعين'
    ],
    featuresEn: [
      'Dedicated vendor dashboard for catalog & order fulfillment',
      'Automated marketplace commission & payout ledger',
      'Unified buyer cart supporting multi-seller checkout',
      'Verified buyer reviews & seller trust scores'
    ],
    accentGradient: 'from-violet-600 to-purple-700',
    badgeClasses: 'bg-violet-50 text-violet-700 border-violet-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#4C1D95] to-[#7C3AED]',
    previewStats: [
      { labelAr: 'التجار المسجلون', labelEn: 'Active Vendors', value: '85+' },
      { labelAr: 'نسبة العمولة', labelEn: 'Commission', value: 'Auto %' },
      { labelAr: 'المنتجات بالسوق', labelEn: 'Total Products', value: '3,400+' }
    ],
    previewModules: [
      { titleAr: 'بوابة التسجيل ولوحة التاجر', metaAr: 'رفع المنتجات + متابعة الأرباح', titleEn: 'Vendor Onboarding & Portal', metaEn: 'SKU upload + payout ledger' },
      { titleAr: 'صفحة السوق وتصنيفات المتاجر', metaAr: 'بحث شامل + تقييم البائعين', titleEn: 'Marketplace Discovery Hub', metaEn: 'Unified search + top shops' },
      { titleAr: 'إدارة العمولات وتسوية المدفوعات', metaAr: 'تقارير مالية لكل متجر', titleEn: 'Commission & Payout Engine', metaEn: 'Automated split reports' }
    ]
  },

  // ==================== 2. ADMIN & ACCOUNTING ERP TEMPLATES ====================
  {
    id: 'erp-cloud-accounting',
    catalogType: 'erp',
    tagKey: 'accounting',
    titleAr: 'نظام المحاسبة السحابي ونقاط البيع والفواتير (ERP)',
    titleEn: 'Cloud Accounting, POS & Invoicing ERP System',
    categoryAr: 'محاسبة وفواتير',
    categoryEn: 'Accounting & POS',
    audienceAr: 'للشركات، المحلات التجارية، مكاتب الصرافة، والمؤسسات',
    audienceEn: 'For companies, retail shops & commercial offices',
    descAr: 'نظام محاسبي متكامل لإصدار الفواتير الضريبية والتجارية، متابعة الإيرادات والمصروفات، شجرة الحسابات، الصناديق، والتقارير المالية بالرسوم البيانية.',
    descEn: 'Complete financial ERP managing invoices, cash flow charts, general ledger, expenses, POS sales, and real-time profit reports.',
    featuresAr: [
      'إصدار وطباعة فواتير احترافية مع رمز QR وتعدد العملات',
      'رسوم بيانية لحظية للإيرادات والمصروفات وصافي الأرباح',
      'إدارة الصناديق، البنوك، الشيكات، وذمم العملاء والموردين',
      'صلاحيات دقيقة للمحاسبين والكاشير مع سجل عمليات كامل'
    ],
    featuresEn: [
      'Multi-currency tax & commercial invoices with QR codes',
      'Live revenue vs expenses & net profit analytics charts',
      'Cash drawers, bank accounts, receivables & payables',
      'Role-based accountant & cashier audit trails'
    ],
    accentGradient: 'from-[#0A2351] to-[#059669]',
    badgeClasses: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0A2351] to-[#047857]',
    previewStats: [
      { labelAr: 'دقة الحسابات', labelEn: 'Accuracy', value: '100%' },
      { labelAr: 'العملات المدعومة', labelEn: 'Currencies', value: 'YER/SAR/$' },
      { labelAr: 'التقارير المالية', labelEn: 'Reports', value: '35+' }
    ],
    previewModules: [
      { titleAr: 'لوحة التدفقات النقدية والأرباح', metaAr: 'مؤشرات لحظية + رسوم بيانية', titleEn: 'Cash Flow & Profit Dashboard', metaEn: 'Live KPIs + trend graphs' },
      { titleAr: 'شاشة الكاشير والفواتير السريعة', metaAr: 'طباعة حرارية + A4 + باركود', titleEn: 'Fast POS & Invoice Terminal', metaEn: 'Thermal + A4 + barcode' },
      { titleAr: 'كشوف الحسابات والذمم المالية', metaAr: 'العملاء • الموردين • الأرصدة', titleEn: 'Ledger & Account Statements', metaEn: 'Customers & vendor balances' }
    ],
    previewImage: erpAccountingImg
  },
  {
    id: 'erp-warehouse-inventory',
    catalogType: 'erp',
    tagKey: 'inventory',
    titleAr: 'نظام إدارة المخازن والمستودعات والباركود',
    titleEn: 'Warehouse, Inventory & Supply Chain ERP',
    categoryAr: 'مخازن ومستودعات',
    categoryEn: 'Inventory & Stock',
    audienceAr: 'لتجار الجملة، المستودعات، شركات التوزيع، والمصانع',
    audienceEn: 'For wholesalers, warehouses & distribution fleets',
    descAr: 'تحكم كامل بحركة الأصناف بين المستودعات، قراءة الباركود، تنبيهات انخفاض المخزون وتاريخ الانتهاء، وأوامر التوريد والصرف المخزني.',
    descEn: 'Full stock control across multi-warehouses with barcode SKU scanning, reorder alerts, expiry tracking, and purchase orders.',
    featuresAr: [
      'إدارة عدة مستودعات وفروع مع تحويلات مخزنية موثقة',
      'طباعة وقراءة ملصقات الباركود وتتبع كل صنف برقم SKU',
      'تنبيهات تلقائية عند وصول الصنف لحد إعادة الطلب أو قرب الانتهاء',
      'جرد مخزني سريع ومقارنة الأرصدة الفعلية بالدفتري'
    ],
    featuresEn: [
      'Multi-warehouse stock transfers & audit logs',
      'Barcode label printing & SKU batch scanning',
      'Automated low-stock & expiry threshold alerts',
      'Rapid physical stocktaking & variance reports'
    ],
    accentGradient: 'from-blue-600 to-slate-800',
    badgeClasses: 'bg-blue-50 text-blue-800 border-blue-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0F172A] to-[#1D4ED8]',
    previewStats: [
      { labelAr: 'تتبع الأصناف', labelEn: 'SKU Tracking', value: 'Barcode' },
      { labelAr: 'المستودعات', labelEn: 'Warehouses', value: 'Unlimited' },
      { labelAr: 'كفاءة التوريد', labelEn: 'Fulfillment', value: '98.7%' }
    ],
    previewModules: [
      { titleAr: 'لوحة أرصدة المخزون والتنبيهات', metaAr: 'النواقص + قيمة المخزون الكلية', titleEn: 'Stock Levels & Alert Center', metaEn: 'Low-stock + valuation KPIs' },
      { titleAr: 'نظام تتبع الباركود والـ SKU', metaAr: 'مسح سريع + ملصقات طباعة', titleEn: 'Barcode & SKU Tracking', metaEn: 'Scanner + batch lookup' },
      { titleAr: 'أوامر الشراء والتوريد والموردين', metaAr: 'فواتير المشتريات + الاستلام', titleEn: 'Purchase & Supplier Portal', metaEn: 'PO workflow + receiving' }
    ],
    previewImage: erpInventoryImg
  },
  {
    id: 'erp-hr-payroll',
    catalogType: 'erp',
    tagKey: 'hr',
    titleAr: 'نظام الموارد البشرية والرواتب والحضور الذكي',
    titleEn: 'HR, Payroll & Smart Attendance System',
    categoryAr: 'موارد بشرية ورواتب',
    categoryEn: 'HR & Payroll',
    audienceAr: 'للشركات، المدارس، المستشفيات، والمؤسسات ذات الفرق',
    audienceEn: 'For companies, schools, hospitals & growing teams',
    descAr: 'إدارة شاملة لملفات الموظفين، البصمة وساعات الدوام، الإجازات والاستئذانات، احتساب الرواتب والبدلات والخصومات وإصدار قسائم الراتب.',
    descEn: 'Streamlined HR suite covering employee records, shift attendance, leave approvals, payroll calculation, and payslip generation.',
    featuresAr: [
      'أرشفة كاملة لملفات الموظفين والعقود والوثائق الرسمية',
      'ربط أجهزة البصمة أو تسجيل الحضور عبر الموقع الجغرافي',
      'احتساب آلي للرواتب، الإضافي، السلف، والغياب بضغطة زر',
      'بوابة خدمة ذاتية للموظف لطلب الإجازات وكشف الراتب'
    ],
    featuresEn: [
      'Digital employee dossiers, contracts & document expiry',
      'Biometric device & GPS shift attendance integration',
      'One-click monthly payroll, overtime & loan deductions',
      'Employee self-service portal for leave & payslips'
    ],
    accentGradient: 'from-indigo-600 to-blue-700',
    badgeClasses: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#1E1B4B] to-[#2563EB]',
    previewStats: [
      { labelAr: 'ملفات الموظفين', labelEn: 'Staff Profiles', value: '240+' },
      { labelAr: 'مسير الرواتب', labelEn: 'Payroll Time', value: '2 دقيقة' },
      { labelAr: 'الالتزام بالدوام', labelEn: 'Attendance', value: '96.4%' }
    ],
    previewModules: [
      { titleAr: 'سجل الحضور والانصراف والورديات', metaAr: 'التأخير + الإضافي + الغياب', titleEn: 'Attendance & Shift Logs', metaEn: 'Check-in + overtime rules' },
      { titleAr: 'مسير الرواتب والقسائم الشهرية', metaAr: 'الأساسي + البدلات + السلف', titleEn: 'Monthly Payroll Engine', metaEn: 'Allowances + deductions' },
      { titleAr: 'إدارة الإجازات وطلبات الموظفين', metaAr: 'اعتماد إلكتروني فوري', titleEn: 'Leave & Request Approvals', metaEn: 'Manager workflow + balance' }
    ]
  },
  {
    id: 'erp-clinic-pharmacy',
    catalogType: 'erp',
    tagKey: 'medical_erp',
    titleAr: 'نظام إدارة العيادات والصيدليات والسجلات الطبية',
    titleEn: 'Clinic, Pharmacy & Patient EMR Management System',
    categoryAr: 'عيادات وصيدليات',
    categoryEn: 'Clinic & Pharmacy ERP',
    audienceAr: 'للعيادات الطبية، الصيدليات، والمختبرات التشخيصية',
    audienceEn: 'For medical clinics, pharmacies & diagnostic labs',
    descAr: 'نظام إداري ومالي متخصص لإدارة ملفات المرضى، الوصفات الطبية، تواريخ صلاحية الأدوية، فواتير الكشوفات، ونسب الأطباء.',
    descEn: 'Specialized healthcare ERP managing patient EMR charts, prescriptions, drug expiry alerts, billing, and doctor commissions.',
    featuresAr: [
      'سجل طبي إلكتروني شامل لكل مريض مع الزيارات والتحاليل',
      'قائمة انتظار ذكية وإدارة مواعيد العيادات والتخصصات',
      'نقطة بيع صيدلانية بتنبيهات قرب انتهاء صلاحية الأدوية',
      'تقارير مالية يومية وإحصائيات إيرادات كل طبيب وقسم'
    ],
    featuresEn: [
      'Complete electronic medical records (EMR) per patient',
      'Smart waiting queue & appointment scheduling',
      'Pharmacy POS with drug batch & expiry notifications',
      'Daily revenue & doctor commission accounting reports'
    ],
    accentGradient: 'from-teal-600 to-emerald-700',
    badgeClasses: 'bg-teal-50 text-teal-700 border-teal-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0F766E] to-[#059669]',
    previewStats: [
      { labelAr: 'ملفات المرضى', labelEn: 'Patient EMRs', value: '4,800+' },
      { labelAr: 'مخزون الأدوية', labelEn: 'Pharmacy SKUs', value: '2,100' },
      { labelAr: 'سرعة الكشف', labelEn: 'Check-In', value: '15 ثانية' }
    ],
    previewModules: [
      { titleAr: 'ملف المريض والوصفة الإلكترونية', metaAr: 'التشخيص + الأدوية + الفحوصات', titleEn: 'Patient EMR & Prescription', metaEn: 'History + labs + Rx print' },
      { titleAr: 'كاشير الصيدلية وتواريخ الصلاحية', metaAr: 'تنبيه الانتهاء + البدائل', titleEn: 'Pharmacy POS & Batch Expiry', metaEn: 'Expiry alerts + alternatives' },
      { titleAr: 'حسابات العيادة ونسب الأطباء', metaAr: 'الفواتير + التأمين + التقارير', titleEn: 'Clinic Billing & Shares', metaEn: 'Invoices + doctor payouts' }
    ]
  },

  // ==================== 3. DIGITAL MARKETING TEMPLATES ====================
  {
    id: 'mkt-paid-ads-roas',
    catalogType: 'marketing',
    tagKey: 'paid_ads',
    titleAr: 'باقة ونموذج إدارة الحملات الممولة والتحليلات (ROAS)',
    titleEn: 'Paid Ads Campaigns & ROAS Analytics Kit',
    categoryAr: 'حملات إعلانية ممولة',
    categoryEn: 'Paid Ads & ROAS',
    audienceAr: 'للمتاجر الإلكترونية، الشركات، والخدمات الباحثة عن مبيعات فورية',
    audienceEn: 'For e-commerce brands & businesses scaling sales',
    descAr: 'نموذج حملات احترافي يجمع بين إعلانات ميتا (فيسبوك/انستغرام)، تيك توك، وجوجل مع ربط بيكسل التحويل ولوحة تقارير العائد على الإنفاق.',
    descEn: 'Full-funnel paid media blueprint across Meta, TikTok, and Google Ads paired with conversion tracking and ROAS dashboards.',
    featuresAr: [
      'استهداف دقيق للجمهور المشتري حسب الموقع والاهتمامات والسلوك',
      'ربط Facebook Pixel وTikTok Pixel لقياس كل عملية شراء ورسالة',
      'اختبار A/B للإعلانات لتقليل تكلفة الرسالة والطلب لأدنى حد',
      'تقرير أسبوعي شفاف يوضح الإنفاق، النقرات، والعائد المحقق'
    ],
    featuresEn: [
      'Laser-focused audience targeting by intent & geo',
      'Meta, TikTok & Google Conversion Pixel instrumentation',
      'Continuous A/B creative testing to lower CPA/CPL',
      'Transparent weekly ROAS & lead performance reporting'
    ],
    accentGradient: 'from-rose-600 to-purple-700',
    badgeClasses: 'bg-rose-50 text-rose-700 border-rose-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#BE123C] to-[#7C3AED]',
    previewStats: [
      { labelAr: 'متوسط العائد ROAS', labelEn: 'Avg ROAS', value: '5.8x' },
      { labelAr: 'معدل النقر CTR', labelEn: 'Avg CTR', value: '3.82%' },
      { labelAr: 'نمو المبيعات', labelEn: 'Sales Lift', value: '+220%' }
    ],
    previewModules: [
      { titleAr: 'لوحة أداء منصات الإعلان', metaAr: 'Meta • TikTok • Google Ads', titleEn: 'Multi-Channel Ad Cockpit', metaEn: 'Meta • TikTok • Google ROAS' },
      { titleAr: 'قمع التحويل وتتبع العملاء', metaAr: 'مشاهدة ← نقرة ← سلة ← شراء', titleEn: 'Conversion Funnel Path', metaEn: 'Impressions to purchases' },
      { titleAr: 'تقارير التكلفة والعائد الشهري', metaAr: 'تكلفة العميل + صافي العائد', titleEn: 'CPA & Revenue Reporting', metaEn: 'Weekly client insights' }
    ],
    previewImage: mktAdsAnalyticsImg
  },
  {
    id: 'mkt-sales-funnel-landing',
    catalogType: 'marketing',
    tagKey: 'funnel',
    titleAr: 'نموذج قمع المبيعات وصفحات الهبوط عالية التحويل',
    titleEn: 'High-Converting Sales Funnel & Landing Template',
    categoryAr: 'صفحات هبوط ومبيعات',
    categoryEn: 'Sales Funnels',
    audienceAr: 'لإطلاق المنتجات الجديدة، العروض الخاصة، والدورات التدريبية',
    audienceEn: 'For product launches, seasonal offers & lead gen',
    descAr: 'صفحة هبوط إقناعية مصممة خصيصاً لمضاعفة معدل التحويل عبر عداد تنازلي للعرض، شهادات العملاء، باقات الأسعار، وزر طلب فوري.',
    descEn: 'Persuasive conversion-engineered landing page featuring urgency countdowns, social proof, pricing tiers, and 1-click checkout.',
    featuresAr: [
      'كتابة إعلانية مقنعة (Copywriting) تحفز الزائر على الشراء فوراً',
      'عداد تنازلي ديناميكي للعروض المحدودة لرفع نسبة الإغلاق',
      'قسم مقارنات الباقات والضمانات وشهادات العملاء الموثقين',
      'توجيه تلقائي للطلبات نحو واتساب المبيعات أو نموذج الحجز'
    ],
    featuresEn: [
      'Conversion-focused Arabic & English persuasive copy',
      'Dynamic urgency countdown & limited-offer badges',
      'Clear pricing comparison tiers & guarantee seals',
      'Direct lead capture synced with WhatsApp sales'
    ],
    accentGradient: 'from-orange-600 to-rose-600',
    badgeClasses: 'bg-orange-50 text-orange-800 border-orange-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#DC2626] to-[#1E1B4B]',
    previewStats: [
      { labelAr: 'نسبة التحويل', labelEn: 'Conversion', value: '11.4%' },
      { labelAr: 'زيادة المبيعات', labelEn: 'Sales Boost', value: '+240%' },
      { labelAr: 'سرعة الإطلاق', labelEn: 'Launch Time', value: '48 ساعة' }
    ],
    previewModules: [
      { titleAr: 'قسم العرض الرئيسي والعداد التنازلي', metaAr: 'عنوان جذاب + مؤقت العرض', titleEn: 'Hero Offer & Timer Block', metaEn: 'Hook + urgency countdown' },
      { titleAr: 'بطاقات ثقة وتجارب العملاء', metaAr: 'تقييمات حقيقية + قصص نجاح', titleEn: 'Social Proof Testimonials', metaEn: 'Verified buyer stories' },
      { titleAr: 'جدول الباقات والطلب المباشر', metaAr: 'مقارنة المزايا + زر الشراء', titleEn: 'Pricing Tiers & Checkout', metaEn: 'Featured plan highlight' }
    ],
    previewImage: mktFunnelLandingImg
  },
  {
    id: 'mkt-social-content-studio',
    catalogType: 'marketing',
    tagKey: 'social',
    titleAr: 'نموذج إدارة السوشيال ميديا وتقويم المحتوى الإبداعي',
    titleEn: 'Social Media Content Calendar & Reels Kit',
    categoryAr: 'صناعة محتوى وسوشيال',
    categoryEn: 'Social Content Kit',
    audienceAr: 'للبراندات، الشركات، المطاعم، والصفحات التجارية',
    audienceEn: 'For brands, restaurants, clinics & local businesses',
    descAr: 'حزمة متكاملة لهوية السوشيال ميديا تشمل تقويم النشر الشهري، قوالب تصاميم إنستغرام وتيك توك، وسيناريوهات فيديوهات Reels سريعة الانتشار.',
    descEn: 'Complete monthly social growth framework including content calendar templates, Reels scripts, and cohesive visual brand grids.',
    featuresAr: [
      'خطة محتوى شهرية (30 منشوراً/فيديو) بتنوع تثقيفي وبيعي وتفاعلي',
      'تصاميم هوية بصرية موحدة ترفع ثقة العملاء بالصفحة',
      'كتابة نصوص وكابشن متوافق مع خوارزميات إنستغرام وتيك توك',
      'نمو وتنشيط الحسابات وزيادة المتابعين والتفاعل الحقيقي'
    ],
    featuresEn: [
      '30-day balanced educational, viral & sales calendar',
      'Cohesive visual grid templates for IG, FB & TikTok',
      'Algorithm-friendly hooks, captions & trending hashtags',
      'Organic reach growth & community engagement playbooks'
    ],
    accentGradient: 'from-fuchsia-600 to-violet-700',
    badgeClasses: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#A21CAF] to-[#6D28D9]',
    previewStats: [
      { labelAr: 'منشورات شهرية', labelEn: 'Monthly Posts', value: '30+' },
      { labelAr: 'فيديوهات Reels', labelEn: 'Short Reels', value: '12' },
      { labelAr: 'نمو الوصول', labelEn: 'Reach Growth', value: '4.5x' }
    ],
    previewModules: [
      { titleAr: 'تقويم النشر الشهري المجدول', metaAr: 'توقيت الذروة + أنواع المحتوى', titleEn: 'Monthly Content Schedule', metaEn: 'Peak hours + post pillars' },
      { titleAr: 'قوالب التصاميم والريلز التفاعلية', metaAr: 'هوية متناسقة + مونتاج سريع', titleEn: 'Branded Visuals & Reels', metaEn: 'Cohesive grid + hooks' },
      { titleAr: 'تقرير التفاعل ونمو المتابعين', metaAr: 'الوصول • الحفظ • المشاركات', titleEn: 'Engagement & Follower Stats', metaEn: 'Reach + shares analytics' }
    ]
  },
  {
    id: 'mkt-whatsapp-crm-automation',
    catalogType: 'marketing',
    tagKey: 'automation',
    titleAr: 'نموذج أتمتة تسويق الواتساب وإغلاق المبيعات (CRM)',
    titleEn: 'WhatsApp Marketing Automation & Lead CRM',
    categoryAr: 'أتمتة ومبيعات واتساب',
    categoryEn: 'WhatsApp CRM',
    audienceAr: 'لفرق المبيعات، خدمة العملاء، والمتاجر ذات الاستفسارات العالية',
    audienceEn: 'For sales teams, agencies & high-volume businesses',
    descAr: 'منظومة ذكية للرد الآلي على استفسارات العملاء في واتساب، تصنيف المهتمين، إرسال الكتالوجات والأسعار، ومتابعة الصفقات حتى الدفع.',
    descEn: 'Smart WhatsApp marketing & CRM workflow automating instant replies, catalog sharing, lead qualification, and follow-up sequences.',
    featuresAr: [
      'قوالب ردود تلقائية احترافية ترحب بالعميل وتعرض خدماتك فوراً',
      'تصنيف العملاء المحتملين حسب الاهتمام ومرحلة الشراء',
      'حملات رسائل جماعية وعروض موسمية آمنة ومستهدفة',
      'تقليل زمن الرد إلى ثوانٍ ورفع نسبة تحويل المحادثات لمبيعات'
    ],
    featuresEn: [
      'Instant automated greeting & interactive service menus',
      'Lead tagging & pipeline tracking until deal closure',
      'Targeted broadcast templates for seasonal promos',
      'Sub-minute response workflows boosting close rates'
    ],
    accentGradient: 'from-emerald-600 to-cyan-600',
    badgeClasses: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#047857] to-[#0891B2]',
    previewStats: [
      { labelAr: 'سرعة الاستجابة', labelEn: 'Reply Speed', value: '< 5 ثوانٍ' },
      { labelAr: 'إغلاق الصفقات', labelEn: 'Close Rate', value: '38%' },
      { labelAr: 'توفير الوقت', labelEn: 'Time Saved', value: '85%' }
    ],
    previewModules: [
      { titleAr: 'شجرة الرد الآلي وكتالوج الخدمات', metaAr: 'ترحيب فوري + خيارات تفاعلية', titleEn: 'Auto-Reply Flow & Catalog', metaEn: 'Instant menu + price guide' },
      { titleAr: 'لوحة متابعة العملاء المحتملين', metaAr: 'جديد • مهتم • تم الدفع', titleEn: 'Lead Qualification Pipeline', metaEn: 'New • Warm • Closed won' },
      { titleAr: 'حملات إعادة الاستهداف والعروض', metaAr: 'متابعة ذكية ترفع المبيعات', titleEn: 'Retargeting Broadcasts', metaEn: 'Follow-up conversion scripts' }
    ]
  }
];
