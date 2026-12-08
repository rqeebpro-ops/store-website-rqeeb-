import smartphoneImg from '../assets/images/store_product_smartphone_1796760857495.jpg';
import tabletImg from '../assets/images/store_product_tablet_1796760857060.jpg';
import earbudsImg from '../assets/images/store_product_earbuds_1796760857182.jpg';
import smartwatchImg from '../assets/images/store_product_smartwatch_1796760857612.jpg';
import powerbankImg from '../assets/images/store_product_powerbank_1796760857444.jpg';
import racingGamePromoImg from '../assets/images/store_promo_racing_game_1796760858811.jpg';
import { StoreProduct, ProductCategory } from '../types';

export const STORE_PROMO_RACING_IMG = racingGamePromoImg;

export const STORE_PRODUCT_CATEGORIES: {
  id: ProductCategory;
  nameAr: string;
  nameEn: string;
}[] = [
  { id: 'all', nameAr: 'جميع الأقسام', nameEn: 'All Sections' },
  { id: 'educational_apps', nameAr: 'تطبيقات تعليمية', nameEn: 'Educational Apps' },
  { id: 'phones_electronics', nameAr: 'هواتف وإلكترونيات', nameEn: 'Phones & Electronics' },
  { id: 'accessories', nameAr: 'أدوات وإكسسوارات', nameEn: 'Accessories & Gear' },
  { id: 'school_supplies', nameAr: 'أدوات مدرسية', nameEn: 'School Supplies' },
  { id: 'fashion_shoes', nameAr: 'أحذية وأزياء', nameEn: 'Apparel & Style' }
];

export const STORE_PRODUCTS_DATA: StoreProduct[] = [
  {
    id: 'prod-smartphone-256',
    title: 'هاتف رقيب برو الذكي 256GB',
    titleEn: 'Rqeeb Pro Smart Phone 256GB',
    category: 'phones_electronics',
    categoryName: 'هواتف وإلكترونيات',
    categoryNameEn: 'Phones & Electronics',
    priceYer: 125000,
    priceUsd: 220,
    soldCount: '+450 مبيعة',
    soldCountEn: '450+ sold',
    description: 'هاتف ذكي قوي مخصص للمبرمجين والمستخدمين مع نظام أندرويد شاشة AMOLED 120Hz وشحن سريع 67W.',
    descriptionEn: 'High-performance Android smartphone tailored for developers and power users with 120Hz AMOLED display and 67W fast charging.',
    imageSrc: smartphoneImg
  },
  {
    id: 'prod-edu-tablet-11',
    title: 'جهاز تابلت رقيب التعليمي 11 بوصة',
    titleEn: 'Rqeeb 11-Inch Educational Tablet',
    category: 'phones_electronics',
    categoryName: 'هواتف وإلكترونيات',
    categoryNameEn: 'Phones & Electronics',
    priceYer: 98000,
    priceUsd: 175,
    soldCount: '+620 مبيعة',
    soldCountEn: '620+ sold',
    description: 'جهاز لوحي تعليمي متطور مع قلم ذكي رسم وكتابة، مثالي لطلاب المدارس والجامعات والأكاديميات.',
    descriptionEn: 'Advanced 11-inch learning tablet bundled with a precision stylus pen, ideal for high school and university students.',
    imageSrc: tabletImg
  },
  {
    id: 'prod-smartwatch-pro',
    title: 'ساعة رقيب الذكية المقاومة للماء Pro',
    titleEn: 'Rqeeb Pro Waterproof Smartwatch',
    category: 'phones_electronics',
    categoryName: 'هواتف وإلكترونيات',
    categoryNameEn: 'Phones & Electronics',
    priceYer: 28000,
    priceUsd: 50,
    soldCount: '+890 مبيعة',
    soldCountEn: '890+ sold',
    description: 'ساعة ذكية بشاشة AMOLED ملونة، تدعم إجراء المكالمات، قياس نبضات القلب، ومتابعة الأنشطة الرياضية.',
    descriptionEn: 'AMOLED smartwatch featuring Bluetooth calling, heart rate tracking, water resistance, and full sports monitoring.',
    imageSrc: smartwatchImg
  },
  {
    id: 'prod-earbuds-anc',
    title: 'سماعات بلوتوث رقيب القيمنق عازلة للضوضاء',
    titleEn: 'Rqeeb ANC Gaming Wireless Earbuds',
    category: 'accessories',
    categoryName: 'أدوات وإكسسوارات',
    categoryNameEn: 'Accessories & Gear',
    priceYer: 18500,
    priceUsd: 32,
    soldCount: '+1,200 مبيعة',
    soldCountEn: '1,200+ sold',
    description: 'سماعات أذن لاسلكية بتقنية عزل الضوضاء النشط ANC وصوت باص مضخم مخصص للألعاب والأغاني.',
    descriptionEn: 'Low-latency wireless earbuds engineered with Active Noise Cancellation and deep studio bass for gaming and calls.',
    imageSrc: earbudsImg
  },
  {
    id: 'prod-powerbank-20k',
    title: 'شاحن باور بنك سريع 20,000mAh مع شاشة LED',
    titleEn: '20,000mAh Fast Power Bank with LED Display',
    category: 'accessories',
    categoryName: 'أدوات وإكسسوارات',
    categoryNameEn: 'Accessories & Gear',
    priceYer: 22000,
    priceUsd: 38,
    soldCount: '+950 مبيعة',
    soldCountEn: '950+ sold',
    description: 'بطارية متنقلة قوية بسعة 20 ألف ملي أمبير تدعم الشحن السريع الفائق لشحن الجوال والتابلت في وقت قياسي.',
    descriptionEn: 'High-capacity 20,000mAh portable PD fast charger with digital LED battery monitor for phones and tablets.',
    imageSrc: powerbankImg
  },
  {
    id: 'prod-school-kit',
    title: 'حقيبة الأدوات المدرسية والحاسبة العلمية الشاملة',
    titleEn: 'Complete School Supplies & Scientific Calculator Kit',
    category: 'school_supplies',
    categoryName: 'أدوات مدرسية',
    categoryNameEn: 'School Supplies',
    priceYer: 14000,
    priceUsd: 25,
    soldCount: '+1,500 مبيعة',
    soldCountEn: '1,500+ sold',
    description: 'طقم الأدوات المدرسية المتكامل للطلاب يتضمن حاسبة علمية متطورة، طقم هندسة، وأقلام تظليل فاخرة.',
    descriptionEn: 'Complete student kit including a scientific calculator, precision geometry set, notebooks, and premium highlighters.',
    artworkKey: 'school_kit'
  },
  {
    id: 'prod-usb-backpack',
    title: 'حقيبة ظهر مدرسية مضادة للماء مع منفذ USB',
    titleEn: 'Waterproof Laptop & School Backpack with USB Port',
    category: 'school_supplies',
    categoryName: 'أدوات مدرسية',
    categoryNameEn: 'School Supplies',
    priceYer: 19500,
    priceUsd: 34,
    soldCount: '+780 مبيعة',
    soldCountEn: '780+ sold',
    description: 'حقيبة ظهر فاخرة ومريحة للظهر مع جيب مخصص للابتوب والتابلت وخامة مقاومة للأمطار والتمزق.',
    descriptionEn: 'Ergonomic waterproof backpack with padded laptop compartment, integrated USB charging port, and durable stitching.',
    artworkKey: 'usb_backpack'
  },
  {
    id: 'prod-rqeeb-hoodie',
    title: 'هودي رقيب برو القطني الأنيق Rqeeb Hoodie',
    titleEn: 'Rqeeb Pro Premium Cotton Hoodie',
    category: 'fashion_shoes',
    categoryName: 'أحذية وأزياء',
    categoryNameEn: 'Apparel & Style',
    priceYer: 21000,
    priceUsd: 36,
    soldCount: '+640 مبيعة',
    soldCountEn: '640+ sold',
    description: 'سترة هودي ثقيلة مصنعة من القطن الخالص 100% مع شعار R الفخم المطرز بأعلى جودة.',
    descriptionEn: 'Heavyweight 100% pure cotton hoodie featuring precision-embroidered Rqeeb Pro emblem and tailored fit.',
    artworkKey: 'rqeeb_hoodie'
  },
  {
    id: 'prod-secondary-edu-license',
    title: 'باقة رقيب للتعليم الثانوي + بنك الأسئلة الذكي',
    titleEn: 'Rqeeb Secondary Education Full Question Bank Pack',
    category: 'educational_apps',
    categoryName: 'تطبيقات تعليمية',
    categoryNameEn: 'Educational Apps',
    priceYer: 5000,
    priceUsd: 9,
    soldCount: '+2,100 مبيعة',
    soldCountEn: '2,100+ sold',
    description: 'تفعيل شامل لبنك الأسئلة الوزارية والاختبارات التجريبية المؤتمتة لطلاب الثانوية مع تحديثات مستمرة وتفعيل PIN فوري.',
    descriptionEn: 'Full activation package for secondary school automated ministerial exams and summarized study guides.',
    imageSrc: '/assets/aistudio/file_000000007cf4821197efb20b8d7b0701_8d345261.png',
    linkedApkId: 'raqeeb-secondary-education'
  }
];

export const PAYMENT_WALLETS = [
  { id: 'jeeb', nameAr: 'جيب (Jeeb)', nameEn: 'Jeeb Wallet' },
  { id: 'jawali', nameAr: 'جوالي (Jawali)', nameEn: 'Jawali Wallet' },
  { id: 'floosak', nameAr: 'فلوسك (Floosak)', nameEn: 'Floosak' },
  { id: 'onecash', nameAr: 'ون كاش (OneCash)', nameEn: 'OneCash' },
  { id: 'kuraimi', nameAr: 'الكريمي (Al-Kuraimi)', nameEn: 'Al-Kuraimi Bank' }
];
