import React, { useState } from 'react';
import {
  X,
  Globe,
  Building2,
  Stethoscope,
  UtensilsCrossed,
  Home,
  Briefcase,
  Plane,
  Sparkles,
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
  ShoppingCart,
  Check
} from 'lucide-react';
import { Language, StoreProduct } from '../types';
import webCorporateImg from '../assets/images/web_tpl_corporate_ui_1796820625733.jpg';
import webMedicalImg from '../assets/images/web_tpl_medical_ui_1796820626886.jpg';
import webRestaurantImg from '../assets/images/web_tpl_restaurant_ui_1796820626872.jpg';
import webRealEstateImg from '../assets/images/web_tpl_realestate_ui_1796820630110.jpg';
import webPortfolioImg from '../assets/images/web_tpl_portfolio_ui_1796820627544.jpg';
import webTravelImg from '../assets/images/web_tpl_travel_ui_1796820627461.jpg';

interface WebsiteTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  phone: string;
  onOrderTemplate: (serviceTitle: string) => void;
  onAddTemplateToCart?: (item: StoreProduct) => void;
}

interface WebsiteScreenModule {
  titleAr: string;
  titleEn: string;
  metaAr: string;
  metaEn: string;
}

export interface WebsiteTemplateItem {
  id: string;
  filterKey: 'corporate' | 'medical' | 'restaurant' | 'realestate' | 'portfolio' | 'travel';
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
  previewModules: WebsiteScreenModule[];
  previewImage: string;
}

export const WEBSITE_TEMPLATES: WebsiteTemplateItem[] = [
  {
    id: 'web-corporate-pro',
    filterKey: 'corporate',
    titleAr: 'قالب موقع شركات ومؤسسات احترافي',
    titleEn: 'Corporate & Enterprise Business Website',
    categoryAr: 'شركات وأعمال',
    categoryEn: 'Corporate & Business',
    audienceAr: 'للشركات التجارية، المؤسسات، مكاتب المقاولات والاستشارات',
    audienceEn: 'For companies, enterprises & consulting firms',
    descAr: 'تصميم مؤسسي فاخر يعكس قوة علامتك التجارية مع عرض متكامل للخدمات، معرض المشاريع السابقة، صفحة الشركاء، ونموذج طلب عروض الأسعار.',
    descEn: 'Executive corporate website highlighting your brand authority with services showcase, project portfolio, partners, and quote request forms.',
    featuresAr: [
      'واجهة متعددة اللغات (عربي / إنجليزي) بتصميم متجاوب',
      'قسم لعرض المشاريع المنفذة والإحصائيات وشهادات الجودة',
      'لوحة تحكم لإدارة الخدمات والمقالات وأخبار الشركة',
      'تهيئة كاملة لمحركات البحث Google وBing لرفع الزيارات'
    ],
    featuresEn: [
      'Bilingual RTL/LTR responsive corporate layout',
      'Completed projects gallery & executive company metrics',
      'Admin CMS for updating services, news & articles',
      'Full technical SEO optimization for Google & Bing'
    ],
    accentGradient: 'from-[#0A2351] to-[#1D4ED8]',
    badgeClasses: 'bg-blue-50 text-blue-700 border-blue-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0A2351] to-[#1D4ED8]',
    previewStats: [
      { labelAr: 'المشاريع المنجزة', labelEn: 'Projects Done', value: '320+' },
      { labelAr: 'سرعة التصفح', labelEn: 'PageSpeed', value: '99/100' },
      { labelAr: 'رضا العملاء', labelEn: 'Satisfaction', value: '98%' }
    ],
    previewModules: [
      { titleAr: 'صفحة الخدمات والحلول المؤسسية', metaAr: 'بطاقات تفاعلية + طلب عرض سعر', titleEn: 'Services & Solutions Grid', metaEn: 'Interactive cards + quote form' },
      { titleAr: 'معرض المشاريع والشركاء', metaAr: 'تصنيف حسب القطاع + تفاصيل', titleEn: 'Portfolio & Partners', metaEn: 'Categorized case studies' },
      { titleAr: 'بوابة التواصل والفروع والخريطة', metaAr: 'ربط واتساب + موقع الشركة', titleEn: 'Contact & Branch Locator', metaEn: 'WhatsApp integration + map' }
    ],
    previewImage: webCorporateImg
  },
  {
    id: 'web-medical-clinic',
    filterKey: 'medical',
    titleAr: 'قالب موقع عيادات طبية ومراكز صحية',
    titleEn: 'Medical Clinic & Healthcare Center Website',
    categoryAr: 'طبي وصحي',
    categoryEn: 'Medical & Clinics',
    audienceAr: 'للعيادات التخصصية، المراكز الطبية، ومراكز الأسنان والتجميل',
    audienceEn: 'For specialist clinics, dental & healthcare centers',
    descAr: 'موقع طبي متكامل يسهل على المرضى حجز المواعيد أونلاين، استعراض ملفات الأطباء والتخصصات، معرفة ساعات الدوام، والتواصل المباشر مع الاستقبال.',
    descEn: 'Trustworthy medical website enabling patients to book appointments online, browse doctor profiles, view schedules, and contact reception.',
    featuresAr: [
      'نظام حجز مواعيد إلكتروني حسب الطبيب والتخصص واليوم',
      'صفحة تعريفية للأطباء والشهادات والخبرات السريرية',
      'إشعارات تأكيد الحجز مباشرة عبر واتساب العيادة',
      'قسم المقالات والنصائح الطبية لتعزيز الظهور في البحث'
    ],
    featuresEn: [
      'Online appointment booking by specialist & time slot',
      'Doctor profiles, credentials & clinical specialties',
      'Instant WhatsApp appointment confirmation alerts',
      'Medical articles & patient FAQ knowledge base'
    ],
    accentGradient: 'from-teal-600 to-cyan-600',
    badgeClasses: 'bg-teal-50 text-teal-700 border-teal-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0F766E] to-[#0891B2]',
    previewStats: [
      { labelAr: 'حجوزات شهرية', labelEn: 'Monthly Bookings', value: '1,850' },
      { labelAr: 'التخصصات الطبية', labelEn: 'Specialties', value: '12' },
      { labelAr: 'تقييم المرضى', labelEn: 'Patient Rating', value: '4.9/5' }
    ],
    previewModules: [
      { titleAr: 'نموذج حجز المواعيد الفوري', metaAr: 'اختيار الطبيب + اليوم + الوقت', titleEn: 'Instant Appointment Widget', metaEn: 'Doctor + date + time picker' },
      { titleAr: 'دليل الأطباء والتخصصات', metaAr: 'السيرة المهنية + أوقات العيادة', titleEn: 'Medical Team & Specialties', metaEn: 'Profiles + clinic hours' },
      { titleAr: 'الموقع الجغرافي وأرقام الطوارئ', metaAr: 'تواصل فوري + خرائط جوجل', titleEn: 'Location & Emergency Desk', metaEn: 'Direct call + map link' }
    ],
    previewImage: webMedicalImg
  },
  {
    id: 'web-restaurant-qr',
    filterKey: 'restaurant',
    titleAr: 'قالب موقع مطاعم وكافيهات ومنيو QR إلكتروني',
    titleEn: 'Restaurant, Cafe & QR Digital Menu Website',
    categoryAr: 'مطاعم ومنيو QR',
    categoryEn: 'Restaurants & Cafes',
    audienceAr: 'للمطاعم، الكافيهات، المخابز، ومحلات الحلويات والعصائر',
    audienceEn: 'For restaurants, cafes, bakeries & delivery kitchens',
    descAr: 'قائمة طعام رقمية جذابة بالصور والأسعار، تدعم مسح QR على الطاولات، الطلب المباشر للتوصيل أو الاستلام عبر واتساب، وحجز الطاولات المسبق.',
    descEn: 'Appetizing digital menu with photos, categories, QR table scanning, direct WhatsApp delivery ordering, and table reservations.',
    featuresAr: [
      'منيو إلكتروني مصنف بالصور والسعرات والأسعار المحدثة',
      'سلة طلبات ذكية ترسل الفاتورة فوراً لواتساب المطعم',
      'نموذج حجز الطاولات والمناسبات الخاصة بضغطة زر',
      'توليد رمز QR خاص لكل طاولة للوصول السريع من الجوال'
    ],
    featuresEn: [
      'Categorized visual menu with live pricing & photos',
      'Smart order cart sending bills directly to WhatsApp',
      'Table & private event reservation widget',
      'Ready QR menu links for dine-in tables'
    ],
    accentGradient: 'from-amber-600 to-orange-700',
    badgeClasses: 'bg-amber-50 text-amber-800 border-amber-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#451A03] to-[#B45309]',
    previewStats: [
      { labelAr: 'الأصناف بالمنيو', labelEn: 'Menu Dishes', value: '85+' },
      { labelAr: 'زمن الطلب', labelEn: 'Order Time', value: '30 ثانية' },
      { labelAr: 'تقييم الضيوف', labelEn: 'Guest Score', value: '4.9/5' }
    ],
    previewModules: [
      { titleAr: 'المنيو التفاعلي المصنف بالصور', metaAr: 'مشويات • مقبلات • مشروبات', titleEn: 'Categorized Visual Menu', metaEn: 'Dishes + drinks + desserts' },
      { titleAr: 'حجز الطاولات والولائم', metaAr: 'اختيار التاريخ + عدد الضيوف', titleEn: 'Table Reservation Panel', metaEn: 'Date + time + guest count' },
      { titleAr: 'سلة الطلب السريع والتوصيل', metaAr: 'تحديد الموقع + إرسال للواتساب', titleEn: 'Quick Delivery Checkout', metaEn: 'Cart + WhatsApp bill' }
    ],
    previewImage: webRestaurantImg
  },
  {
    id: 'web-real-estate',
    filterKey: 'realestate',
    titleAr: 'قالب موقع عقارات ومشاريع التطوير العقاري',
    titleEn: 'Real Estate & Property Listings Website',
    categoryAr: 'عقارات',
    categoryEn: 'Real Estate',
    audienceAr: 'للمكاتب العقارية، شركات التطوير، وتسويق الفلل والأراضي',
    audienceEn: 'For real estate agencies, developers & property brokers',
    descAr: 'منصة عرض عقاري احترافية تتيح للعملاء البحث بالمنطقة ونوع العقار والسعر، مشاهدة الصور والتفاصيل الهندسية، وطلب معاينة ميدانية مباشرة.',
    descEn: 'High-converting real estate showcase with multi-filter search by city, type, and price, high-res galleries, and viewing requests.',
    featuresAr: [
      'شريط بحث وفلترة متقدم (بيع/إيجار، المدينة، المساحة، السعر)',
      'بطاقات عقارية أنيقة تعرض الغرف والمساحة والموقع',
      'معرض صور عالي الدقة ومواصفات البناء والخدمات المحيطة',
      'زر تواصل ومعاينة فوري عبر الهاتف والواتساب لكل عقار'
    ],
    featuresEn: [
      'Advanced search filters (buy/rent, area, bedrooms, budget)',
      'Rich property cards with specs, tags & pricing',
      'High-resolution photo galleries & neighborhood info',
      'One-click tour scheduling via WhatsApp & phone'
    ],
    accentGradient: 'from-emerald-700 to-slate-800',
    badgeClasses: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#064E3B] to-[#1E293B]',
    previewStats: [
      { labelAr: 'عقار متاح', labelEn: 'Listed Properties', value: '240+' },
      { labelAr: 'المناطق المغطاة', labelEn: 'Locations', value: '18' },
      { labelAr: 'صفقات ناجحة', labelEn: 'Closed Deals', value: '690+' }
    ],
    previewModules: [
      { titleAr: 'محرك البحث والفلترة العقارية', metaAr: 'السعر • النوع • عدد الغرف', titleEn: 'Smart Property Filter Bar', metaEn: 'Price • type • bedrooms' },
      { titleAr: 'صفحة تفاصيل العقار والمعرض', metaAr: 'مخططات + صور + مواصفات', titleEn: 'Property Details & Gallery', metaEn: 'Specs + floorplan + map' },
      { titleAr: 'حجز معاينة وطلب تمويل/أقساط', metaAr: 'تواصل مباشر مع الوسيط', titleEn: 'Book Tour & Agent Chat', metaEn: 'Direct WhatsApp inquiry' }
    ],
    previewImage: webRealEstateImg
  },
  {
    id: 'web-creative-portfolio',
    filterKey: 'portfolio',
    titleAr: 'قالب موقع محفظة أعمال ومستقلين ووكالات إبداعية',
    titleEn: 'Creative Agency & Personal Portfolio Website',
    categoryAr: 'بورتفوليو وإبداع',
    categoryEn: 'Portfolio & Agency',
    audienceAr: 'للمبرمجين، المصممين، المصورين، والوكالات الرقمية',
    audienceEn: 'For developers, designers, freelancers & creative studios',
    descAr: 'تصميم عصري داكن بإبراز بصري قوي لعرض الأعمال والمشاريع، السيرة المهنية، المهارات التقنية، وآراء العملاء بأسلوب يجذب أصحاب المشاريع.',
    descEn: 'Bold dark-mode creative portfolio showcasing case studies, skills toolkit, client testimonials, and direct project hiring workflows.',
    featuresAr: [
      'معرض أعمال تفاعلي مقسم حسب المجال والتقنيات المستخدمة',
      'تصميم عصري بألوان ليلية متباينة وحركات انسيابية جذابة',
      'قسم المهارات، الشهادات، وشريط آراء العملاء الموثقين',
      'نموذج توظيف وطلب تنفيذ مشروع مرتبط ببريدك وواتساب'
    ],
    featuresEn: [
      'Interactive case studies grid filtered by specialty',
      'Striking modern dark UI with crisp glowing highlights',
      'Skills matrix, experience timeline & testimonials',
      'Direct project inquiry & hire-me conversion flow'
    ],
    accentGradient: 'from-violet-600 to-cyan-600',
    badgeClasses: 'bg-violet-50 text-violet-700 border-violet-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#1E1B4B] to-[#6D28D9]',
    previewStats: [
      { labelAr: 'مشاريع منشورة', labelEn: 'Showcased Works', value: '65+' },
      { labelAr: 'عملاء حول العالم', labelEn: 'Happy Clients', value: '140+' },
      { labelAr: 'سنوات الخبرة', labelEn: 'Experience', value: '7+ Yrs' }
    ],
    previewModules: [
      { titleAr: 'معرض المشاريع والأعمال المختارة', metaAr: 'تصميم + برمجة + هوية بصرية', titleEn: 'Selected Works Showcase', metaEn: 'UI/UX + code + branding' },
      { titleAr: 'مصفوفة المهارات والخدمات', metaAr: 'الأدوات والتقنيات الاحترافية', titleEn: 'Skills & Service Matrix', metaEn: 'Tools & core capabilities' },
      { titleAr: 'شهادات العملاء وطلب التعاقد', metaAr: 'تقييمات حقيقية + نموذج توظيف', titleEn: 'Testimonials & Hire Form', metaEn: 'Client trust + inquiry' }
    ],
    previewImage: webPortfolioImg
  },
  {
    id: 'web-travel-tourism',
    filterKey: 'travel',
    titleAr: 'قالب موقع حجز رحلات وفنادق ووكالات سياحة',
    titleEn: 'Travel Agency, Flights & Hotel Booking Website',
    categoryAr: 'سياحة وفنادق',
    categoryEn: 'Travel & Tourism',
    audienceAr: 'لوكالات السفريات، شركات الحج والعمرة، الفنادق والمنتجعات',
    audienceEn: 'For travel agencies, Hajj/Umrah offices & hotels',
    descAr: 'بوابة سياحية متكاملة لعرض الباقات السياحية، حجز تذاكر الطيران والفنادق، تنظيم رحلات العمرة والتأشيرات، مع استفسار وحجز فوري.',
    descEn: 'Vibrant travel portal for showcasing holiday packages, flight deals, hotel stays, Umrah programs, and instant booking requests.',
    featuresAr: [
      'نموذج بحث وحجز رحلات حسب الوجهة والتاريخ وعدد المسافرين',
      'بطاقات عروض سياحية وفندقية بالأسعار والتقييمات والصور',
      'صفحة خاصة لخدمات التأشيرات وتذاكر الطيران وبرامج العمرة',
      'إرسال تفاصيل الحجز مباشرة لموظف الحجوزات عبر واتساب'
    ],
    featuresEn: [
      'Destination, dates & travelers quick search box',
      'Scenic tour & hotel deal cards with prices & ratings',
      'Dedicated visa, flight ticket & Umrah package sections',
      'Instant booking summary forwarded to WhatsApp agents'
    ],
    accentGradient: 'from-sky-500 to-blue-600',
    badgeClasses: 'bg-sky-50 text-sky-700 border-sky-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0284C7] to-[#2563EB]',
    previewStats: [
      { labelAr: 'وجهة سياحية', labelEn: 'Destinations', value: '45+' },
      { labelAr: 'شركة طيران وفندق', labelEn: 'Airline & Hotels', value: '350+' },
      { labelAr: 'مسافر سعيد', labelEn: 'Travelers', value: '12K+' }
    ],
    previewModules: [
      { titleAr: 'شريط البحث وحجز التذاكر', metaAr: 'الوجهة • الذهاب والعودة • الركاب', titleEn: 'Flight & Trip Search Bar', metaEn: 'Destination • dates • guests' },
      { titleAr: 'باقات العطلات والفنادق المختارة', metaAr: 'عروض موسمية + برامج العمرة', titleEn: 'Tour & Hotel Packages', metaEn: 'Seasonal deals + Umrah' },
      { titleAr: 'بوابة التأشيرات والدعم الفوري', metaAr: 'متابعة الطلب على مدار الساعة', titleEn: 'Visa Desk & Live Support', metaEn: '24/7 travel assistance' }
    ],
    previewImage: webTravelImg
  }
];

export const WebsiteTemplatesModal: React.FC<WebsiteTemplatesModalProps> = ({
  isOpen,
  onClose,
  lang,
  onOrderTemplate,
  onAddTemplateToCart
}) => {
  const isAr = lang === 'ar';
  const [activeFilter, setActiveFilter] = useState<'all' | WebsiteTemplateItem['filterKey']>('all');
  const [search, setSearch] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<WebsiteTemplateItem | null>(null);
  const [previewActiveModuleIdx, setPreviewActiveModuleIdx] = useState(0);
  const [previewScreenIdx, setPreviewScreenIdx] = useState(0);
  const [addedTplId, setAddedTplId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddTemplateCart = (tpl: WebsiteTemplateItem) => {
    if (!onAddTemplateToCart) return;
    onAddTemplateToCart({
      id: `tpl-${tpl.id}`,
      title: tpl.titleAr,
      titleEn: tpl.titleEn,
      category: 'all',
      categoryName: tpl.categoryAr,
      categoryNameEn: tpl.categoryEn,
      description: tpl.descAr,
      descriptionEn: tpl.descEn,
      priceYer: 0,
      priceUsd: 0,
      soldCount: 'قالب موقع ويب',
      soldCountEn: 'Website Template',
      imageSrc: tpl.previewImage,
      itemType: 'template',
      priceLabelAr: 'تسعير حسب الباقة والتخصيص',
      priceLabelEn: 'Custom Package Quote'
    });
    setAddedTplId(tpl.id);
    setTimeout(() => setAddedTplId(null), 1300);
  };

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const getTemplateIcon = (key: WebsiteTemplateItem['filterKey']) => {
    switch (key) {
      case 'corporate':
        return <Building2 className="w-5 h-5" />;
      case 'medical':
        return <Stethoscope className="w-5 h-5" />;
      case 'restaurant':
        return <UtensilsCrossed className="w-5 h-5" />;
      case 'realestate':
        return <Home className="w-5 h-5" />;
      case 'portfolio':
        return <Briefcase className="w-5 h-5" />;
      case 'travel':
        return <Plane className="w-5 h-5" />;
    }
  };

  const filterChips: { key: 'all' | WebsiteTemplateItem['filterKey']; labelAr: string; labelEn: string }[] = [
    { key: 'all', labelAr: `الكل (${WEBSITE_TEMPLATES.length})`, labelEn: `All (${WEBSITE_TEMPLATES.length})` },
    { key: 'corporate', labelAr: 'شركات وأعمال', labelEn: 'Corporate' },
    { key: 'medical', labelAr: 'عيادات ومراكز طبية', labelEn: 'Medical' },
    { key: 'restaurant', labelAr: 'مطاعم ومنيو QR', labelEn: 'Restaurants' },
    { key: 'realestate', labelAr: 'عقارات', labelEn: 'Real Estate' },
    { key: 'portfolio', labelAr: 'أعمال ومستقلون', labelEn: 'Portfolio' },
    { key: 'travel', labelAr: 'سياحة وفنادق', labelEn: 'Travel' }
  ];

  const query = search.trim().toLowerCase();
  const filteredTemplates = WEBSITE_TEMPLATES.filter((tpl) => {
    const matchesCat = activeFilter === 'all' || tpl.filterKey === activeFilter;
    if (!query) return matchesCat;
    return (
      matchesCat &&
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
        {/* Top Branded Header */}
        <div
          className="px-4 sm:px-7 py-4 sm:py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-900/40 shrink-0"
          style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-cyan-400 via-blue-200 to-amber-400 shadow-md shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/1796761209584_4d954da4.jpg"
                alt={isAr ? 'قوالب مواقع ويب جاهزة' : 'Ready Website Templates'}
                className="w-full h-full object-cover rounded-xl bg-white"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white truncate">
                  {isAr
                    ? 'قوالب ونماذج مواقع ويب جاهزة'
                    : 'Ready-Made Website Templates & Models'}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 text-[10px] font-bold">
                  <Globe className="w-3 h-3 text-cyan-300" />
                  {isAr ? '6 قوالب احترافية من شركة رقيب' : '6 Pro Rqeeb Templates'}
                </span>
              </div>
              <p className="text-xs text-blue-200 mt-0.5 truncate">
                {isAr
                  ? 'استعرض نماذج المواقع التي نقوم ببنائها وتخصيصها باسم علامتك التجارية مع لوحة تحكم كاملة'
                  : 'Browse ready website designs we customize for your business with full admin control & SEO'}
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

        {/* Live Preview View with Clickable Screen Thumbnails */}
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
                <span>{isAr ? 'العودة إلى قوالب المواقع' : 'Back to Website Templates'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <Eye className="w-3.5 h-3.5" />
                  {isAr ? 'معاينة تفاعلية للموقع' : 'Interactive Website Preview'}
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
                        ? `طلب إنشاء موقع ويب: ${previewTemplate.titleAr}`
                        : `Order Website Template: ${previewTemplate.titleEn}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-black shadow-md transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isAr ? 'اطلب تنفيذ هذا الموقع الآن' : 'Order This Website Now'}</span>
                </button>
              </div>
            </div>

            {/* Simulated Browser Window */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Mock Browser Bar */}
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
                  {isAr ? 'جاهز للتخصيص' : 'Ready to Launch'}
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
                        {isAr ? 'صور مصغرة ومعاينة واجهات القالب' : 'Template Screenshots & Screen Thumbnails'}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {isAr ? 'اضغط على أي صورة مصغرة بالأسفل لاستعراض تفاصيل الشاشة' : 'Click any thumbnail below to switch the preview screen'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                    {isAr ? `شاشة ${previewScreenIdx + 1} من 4` : `Screen ${previewScreenIdx + 1} of 4`}
                  </span>
                </div>

                {/* Enlarged Preview Stage */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900/5 shadow-md">
                  {previewScreenIdx === 0 ? (
                    <div className="relative bg-slate-100">
                      <img
                        src={previewTemplate.previewImage}
                        alt={isAr ? previewTemplate.titleAr : previewTemplate.titleEn}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-[430px] object-contain mx-auto bg-slate-100"
                      />
                      <div className="px-4 py-2.5 bg-white/95 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                        <span className="font-black text-slate-900">
                          {isAr ? '1. التصميم الكامل للصفحة الرئيسية للموقع' : '1. Full Website Homepage Design'}
                        </span>
                        <span className="text-[11px] text-emerald-700 font-bold">
                          {isAr ? 'متجاوب للجوال والكمبيوتر + SEO' : 'Responsive Web + SEO Ready'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white">
                      <div className={`${previewTemplate.previewHeaderBg} text-white px-5 py-4 flex items-center justify-between gap-3`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                            {getTemplateIcon(previewTemplate.filterKey)}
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
                              {isAr ? 'محتويات هذه الواجهة:' : 'Screen Highlights:'}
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

                {/* 4 Clickable Thumbnails */}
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
                      <img
                        src={previewTemplate.previewImage}
                        alt={isAr ? 'الواجهة الرئيسية' : 'Main UI'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-slate-900/75 text-white text-[9px] font-bold">
                        1
                      </span>
                    </div>
                    <div className="p-2 text-[11px] font-black text-slate-800 truncate">
                      {isAr ? 'الواجهة الرئيسية' : 'Main Homepage'}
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
                          <img
                            src={previewTemplate.previewImage}
                            alt={isAr ? mod.titleAr : mod.titleEn}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${cropClass} group-hover:scale-135 transition-transform duration-300`}
                          />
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

              {/* Template Modules & Features Details */}
              <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F8FAFF]">
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">
                    {isAr ? 'أقسام وصفحات الموقع التفاعلية (اضغط للمعاينة):' : 'Interactive Website Pages:'}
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
                        {isAr ? 'جاهز للتسليم' : 'Ready'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isAr ? previewTemplate.descAr : previewTemplate.descEn}
                    </p>

                    <div className="space-y-2">
                      <div className="text-xs font-black text-slate-800">
                        {isAr ? 'مميزات هذا القالب:' : 'Template Highlights:'}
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
                          ? 'يشمل الدومين، الاستضافة، شهادة الأمان SSL، والربط بمحركات البحث'
                          : 'Includes domain setup, SSL security, hosting & SEO indexing'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleRequestTemplate(
                          isAr
                            ? `طلب إنشاء موقع ويب: ${previewTemplate.titleAr}`
                            : `Order Website Template: ${previewTemplate.titleEn}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isAr ? 'اطلب هذا القالب الآن' : 'Order Template'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Main Website Templates Grid View */
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6">
            {/* Filters & Search Bar */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {filterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setActiveFilter(chip.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      activeFilter === chip.key
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                    }`}
                  >
                    {isAr ? chip.labelAr : chip.labelEn}
                  </button>
                ))}
              </div>

              <div className="relative lg:w-64 shrink-0">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث في قوالب المواقع...' : 'Search website templates...'}
                  className={`w-full py-2 ${isAr ? 'pr-10 pl-3' : 'pl-10 pr-3'} rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500`}
                />
              </div>
            </div>

            {/* 6 Website Templates Grid */}
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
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
                          className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs relative group/thumb block cursor-pointer"
                        >
                          <img
                            src={tpl.previewImage}
                            alt={isAr ? tpl.titleAr : tpl.titleEn}
                            referrerPolicy="no-referrer"
                            className="w-full h-44 object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover/thumb:opacity-100 transition" />
                          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/90 text-slate-900 text-[10px] font-black shadow-xs">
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
                              className="h-9 rounded-lg overflow-hidden border border-slate-200 hover:border-blue-500 transition cursor-pointer bg-white"
                              title={isAr ? `معاينة الشاشة ${thumbIdx + 1}` : `Preview screen ${thumbIdx + 1}`}
                            >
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
                            {isAr ? 'قالب جاهز' : 'Ready'}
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
                        <span>{isAr ? 'معاينة القالب' : 'Live Preview'}</span>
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
                          title={isAr ? 'أضف القالب للسلة لمتابعة الشراء' : 'Add to Cart'}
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
                              ? `طلب إنشاء موقع ويب: ${tpl.titleAr}`
                              : `Order Website Template: ${tpl.titleEn}`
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
                <Globe className="w-10 h-10 text-blue-400 mx-auto" />
                <div className="text-base font-black text-slate-800">
                  {isAr ? 'لا توجد قوالب مطابقة للبحث' : 'No matching website templates'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveFilter('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'عرض جميع القوالب (6)' : 'Show All Templates'}
                </button>
              </div>
            )}

            {/* Custom Website Request Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0A2351] via-[#13387D] to-[#1D4ED8] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div className="space-y-1 text-center sm:text-start">
                <div className="text-sm sm:text-base font-black">
                  {isAr
                    ? 'هل لديك فكرة موقع ويب مخصص بمواصفات فريدة؟'
                    : 'Need a custom website tailored from scratch?'}
                </div>
                <p className="text-xs text-blue-100">
                  {isAr
                    ? 'نصمم ونبرمج موقعك من الصفر بأحدث التقنيات مع سرعة فائقة، أرشفة Google وBing، ولوحة تحكم شاملة.'
                    : 'We design and engineer custom web apps with full SEO indexing, high speed & admin panels.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleRequestTemplate(
                    isAr
                      ? 'طلب تصميم وبرمجة موقع ويب مخصص بالكامل'
                      : 'Custom Full-Stack Website Development'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black shadow-md transition cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'اطلب تصميم موقع خاص' : 'Request Custom Website'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
