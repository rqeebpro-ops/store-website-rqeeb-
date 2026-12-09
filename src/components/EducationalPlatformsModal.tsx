import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  ExternalLink,
  Cpu,
  FlaskConical,
  Laptop,
  Sprout,
  BookOpen,
  School,
  Building2,
  PlayCircle,
  FileCheck2,
  Baby,
  Sparkles,
  Search,
  Eye,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Globe,
  Smartphone,
  Users,
  Award,
  Layers,
  ShieldCheck,
  Images,
  ShoppingCart,
  Check
} from 'lucide-react';
import { Language, StoreProduct } from '../types';
import tplSchoolLmsImg from '../assets/images/tpl_school_lms_ui_1796820205898.jpg';
import tplUniversityPortalImg from '../assets/images/tpl_university_portal_ui_1796820206423.jpg';
import tplCourseAcademyImg from '../assets/images/tpl_course_academy_ui_1796820206774.jpg';
import tplQuranAcademyImg from '../assets/images/tpl_quran_academy_ui_1796820207050.jpg';
import tplSmartTutorImg from '../assets/images/tpl_smart_tutor_ui_1796820206767.jpg';
import tplKidsLearningImg from '../assets/images/tpl_kids_learning_ui_1796820207834.jpg';

interface EducationalPlatformsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  phone: string;
  onOrderTemplate: (serviceTitle: string) => void;
  onJumpToEduApks?: () => void;
  onAddTemplateToCart?: (item: StoreProduct) => void;
}

export interface OfficialPlatformItem {
  id: string;
  titleAr: string;
  titleEn: string;
  ownerLabelAr: string;
  ownerLabelEn: string;
  url: string;
  domainLabel: string;
  badgeAr: string;
  badgeEn: string;
  descAr: string;
  descEn: string;
  featuresAr: string[];
  featuresEn: string[];
  gradient: string;
  iconBg: string;
  iconKey: 'mecha_doc' | 'mecha_academy' | 'smart_labs' | 'smart_it' | 'smart_agri';
}

interface TemplateModulePreview {
  titleAr: string;
  titleEn: string;
  metaAr: string;
  metaEn: string;
}

export interface ReadyTemplateItem {
  id: string;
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
  previewModules: TemplateModulePreview[];
  previewImage: string;
  iconKey: 'school' | 'university' | 'courses' | 'quran' | 'tutor' | 'kids';
}

export const OFFICIAL_PLATFORMS: OfficialPlatformItem[] = [
  {
    id: 'dr-mechasmart',
    titleAr: 'منصة دكتور الميكاترونكس الذكي',
    titleEn: 'Dr. MechaSmart Platform',
    ownerLabelAr: 'شركة رقيب للبرمجة والتسويق الرقمي',
    ownerLabelEn: 'Rqeeb Programming & Digital Marketing',
    url: 'https://dr-mechasmart.online/',
    domainLabel: 'dr-mechasmart.online',
    badgeAr: 'هندسة وميكاترونكس ذكي',
    badgeEn: 'Smart Mechatronics',
    descAr: 'منصة ذكية متخصصة في هندسة الميكاترونكس والأنظمة المدمجة والروبوتات، توفر استشارات هندسية ذكية، شروحات تقنية متقدمة، وأدوات تعليمية للمهندسين والطلاب.',
    descEn: 'Smart platform dedicated to Mechatronics engineering, embedded systems, robotics, and interactive technical guidance for students and engineers.',
    featuresAr: [
      'مساعد ذكي متخصص في مسائل ومشاريع الميكاترونكس',
      'مكتبة مرجعية للدوائر الإلكترونية والتحكم الآلي',
      'واجهة سريعة متوافقة مع الهواتف والحاسوب'
    ],
    featuresEn: [
      'Smart assistant for mechatronics concepts & projects',
      'Reference library for electronics & control systems',
      'Fast responsive experience on mobile and desktop'
    ],
    gradient: 'from-[#0A2351] via-[#13387D] to-[#1D4ED8]',
    iconBg: 'bg-blue-500/20 text-cyan-300 border-cyan-400/30',
    iconKey: 'mecha_doc'
  },
  {
    id: 'academy-mecha',
    titleAr: 'منصة الأكاديمية الذكية لمهندسي الميكاترونكس اليمنية',
    titleEn: 'Yemeni Smart Mechatronics Engineers Academy',
    ownerLabelAr: 'التابعة لشركة رقيب للبرمجة والتسويق الرقمي',
    ownerLabelEn: 'By Rqeeb Programming & Digital Marketing',
    url: 'https://www.academymecha.online/',
    domainLabel: 'academymecha.online',
    badgeAr: 'أكاديمية هندسية متكاملة',
    badgeEn: 'Engineering Academy',
    descAr: 'الأكاديمية التعليمية والتدريبية الرائدة لمهندسي الميكاترونكس في اليمن، تضم مسارات تعليمية متدرجة، دورات عملية، ومشاريع تطبيقية في الأتمتة الصناعية.',
    descEn: 'Leading educational and training academy for Yemeni mechatronics engineers with structured tracks, courses, and industrial automation projects.',
    featuresAr: [
      'مسارات تدريبية معتمدة لمهندسي الميكاترونكس',
      'دعم مشاريع التخرج والأنظمة المدمجة والـ PLC',
      'بيئة تعليمية منظمة بإشراف شركة رقيب'
    ],
    featuresEn: [
      'Structured engineering tracks & training',
      'Graduation projects, embedded systems & PLC',
      'Managed learning environment by Rqeeb'
    ],
    gradient: 'from-[#1E1B4B] via-[#312E81] to-[#4F46E5]',
    iconBg: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30',
    iconKey: 'mecha_academy'
  },
  {
    id: 'engaseel-lab',
    titleAr: 'منصة المختبرات والمعامل الذكية في اليمن',
    titleEn: 'Yemen Smart Labs & Workshops Platform',
    ownerLabelAr: 'شركة رقيب للبرمجة والتسويق الرقمي',
    ownerLabelEn: 'Rqeeb Programming & Digital Marketing',
    url: 'https://www.engaseel-lab.online/',
    domainLabel: 'engaseel-lab.online',
    badgeAr: 'مختبرات ومعامل ذكية',
    badgeEn: 'Smart Virtual Labs',
    descAr: 'بوابة تفاعلية للمختبرات والمعامل الذكية في اليمن، تتيح تنفيذ التجارب العملية والمحاكاة الهندسية وإدارة المعامل التعليمية والبحثية بكفاءة عالية.',
    descEn: 'Interactive portal for smart labs in Yemen enabling practical simulations, laboratory experiments, and academic lab management.',
    featuresAr: [
      'محاكاة رقمية وتجارب معملية تفاعلية دقيقة',
      'تقارير فحص ونتائج تجارب منظمة للطلاب',
      'ربط ذكي بين الجانب النظري والتطبيق العملي'
    ],
    featuresEn: [
      'Interactive lab simulations & virtual experiments',
      'Structured lab reports & evaluation workflows',
      'Bridging academic theory with practical labs'
    ],
    gradient: 'from-[#0F766E] via-[#0D9488] to-[#0284C7]',
    iconBg: 'bg-teal-400/20 text-teal-200 border-teal-300/30',
    iconKey: 'smart_labs'
  },
  {
    id: 'rqeeb-it',
    titleAr: 'منصة تقنية المعلومات الذكية اليمنية',
    titleEn: 'Yemeni Smart Information Technology Platform',
    ownerLabelAr: 'شركة رقيب للبرمجة والتسويق الرقمي',
    ownerLabelEn: 'Rqeeb Programming & Digital Marketing',
    url: 'https://rqeebpro.vercel.app/',
    domainLabel: 'rqeebpro.vercel.app',
    badgeAr: 'تقنية المعلومات والبرمجة',
    badgeEn: 'Smart IT & Computing',
    descAr: 'منصة تعليمية تقنية شاملة لطلاب ومتخصصي تقنية المعلومات وعلوم الحاسوب في اليمن، تغطي البرمجة، الشبكات، قواعد البيانات، وأمن المعلومات بأسلوب حديث.',
    descEn: 'Comprehensive IT educational portal for computer science and IT students covering programming, networking, databases, and cybersecurity.',
    featuresAr: [
      'مناهج ومراجع برمجية حديثة ومحدثة باستمرار',
      'تطبيقات عملية في تطوير الويب والأنظمة والأمن',
      'تجربة تصفح فائقة السرعة وملائمة للجوال'
    ],
    featuresEn: [
      'Up-to-date software, networks & IT references',
      'Hands-on web, systems & security modules',
      'Ultra-fast mobile-friendly web experience'
    ],
    gradient: 'from-[#0369A1] via-[#0284C7] to-[#2563EB]',
    iconBg: 'bg-sky-400/20 text-sky-200 border-sky-300/30',
    iconKey: 'smart_it'
  },
  {
    id: 'rqeeb-agri',
    titleAr: 'المنصة الزراعية الذكية',
    titleEn: 'Smart Agriculture Platform',
    ownerLabelAr: 'شركة رقيب للبرمجة والتسويق الرقمي',
    ownerLabelEn: 'Rqeeb Programming & Digital Marketing',
    url: 'https://rqeeb-agriculture.vercel.app',
    domainLabel: 'rqeeb-agriculture.vercel.app',
    badgeAr: 'الزراعة الذكية والري',
    badgeEn: 'Smart Agriculture',
    descAr: 'منصة تعليمية وإرشادية ذكية لقطاع الزراعة الحديثة، تساعد المزارعين والمهندسين الزراعيين في إدارة المحاصيل، تقنيات الري الذكي، وتشخيص الأمراض النباتية.',
    descEn: 'Smart agricultural education and advisory platform helping agronomists and farmers manage crops, smart irrigation, and plant diagnostics.',
    featuresAr: [
      'أدلة إرشادية ذكية لزراعة وحماية المحاصيل',
      'حلول تقنية متقدمة للري الحديث والاستشعار الزراعي',
      'واجهة بسيطة ومباشرة للمهندسين والمزارعين'
    ],
    featuresEn: [
      'Smart cultivation & crop protection guides',
      'Modern smart irrigation & IoT agriculture solutions',
      'Clean accessible interface for farmers & engineers'
    ],
    gradient: 'from-[#065F46] via-[#059669] to-[#16A34A]',
    iconBg: 'bg-emerald-400/20 text-emerald-100 border-emerald-300/30',
    iconKey: 'smart_agri'
  }
];

export const READY_TEMPLATES: ReadyTemplateItem[] = [
  {
    id: 'tpl-smart-school-lms',
    titleAr: 'نموذج منصة المدارس الذكية (Smart School LMS)',
    titleEn: 'Smart School LMS Platform Template',
    categoryAr: 'مدارس وتدريس',
    categoryEn: 'Schools & K-12',
    audienceAr: 'للمدارس الأهلية والحكومية والمجمعات التعليمية',
    audienceEn: 'For private schools & educational complexes',
    descAr: 'نظام مدرسي متكامل يربط الإدارة والمعلم والطالب وولي الأمر عبر بوابات مخصصة، مع فصول افتراضية، واجبات، اختبارات إلكترونية، وكشوف درجات تلقائية.',
    descEn: 'Complete school LMS connecting administration, teachers, students, and parents with virtual classes, assignments, online exams, and gradebooks.',
    featuresAr: [
      'بوابة مستقلة للطالب، المعلم، وولي الأمر',
      'نظام رصد الحضور والغياب والدرجات وتقارير PDF',
      'فصول تفاعلية، جدول الحصص، وإشعارات واتساب فورية',
      'اختبارات مؤتمتة بتصحيح آلي وبنوك أسئلة'
    ],
    featuresEn: [
      'Dedicated portals for students, teachers & parents',
      'Attendance tracking, grading & PDF report cards',
      'Live classrooms, schedules & instant notifications',
      'Automated quizzes with instant grading'
    ],
    accentGradient: 'from-blue-600 to-indigo-700',
    badgeClasses: 'bg-blue-50 text-blue-700 border-blue-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0A2351] to-[#2563EB]',
    previewStats: [
      { labelAr: 'الطلاب المسجلون', labelEn: 'Active Students', value: '1,420' },
      { labelAr: 'الفصول الذكية', labelEn: 'Smart Classes', value: '36' },
      { labelAr: 'نسبة الحضور', labelEn: 'Attendance', value: '98%' }
    ],
    previewModules: [
      { titleAr: 'بوابة الاختبارات الوزارية والواجبات', metaAr: 'تصحيح آلي فوري + تقارير', titleEn: 'Exams & Homework Portal', metaEn: 'Auto grading + reports' },
      { titleAr: 'متابعة ولي الأمر اللحظية', metaAr: 'الدرجات + الحضور + الإشعارات', titleEn: 'Parent Live Tracking', metaEn: 'Grades + attendance alerts' },
      { titleAr: 'لوحة إدارة المدرسة والمحاسبة', metaAr: 'الأقساط + الفواتير + الجدول', titleEn: 'School Admin & Fees', metaEn: 'Tuition + invoicing + timetable' }
    ],
    previewImage: tplSchoolLmsImg,
    iconKey: 'school'
  },
  {
    id: 'tpl-university-portal',
    titleAr: 'نموذج بوابة الجامعات والكليات والمعاهد العليا',
    titleEn: 'University & Higher Institute Portal Template',
    categoryAr: 'جامعات ومعاهد',
    categoryEn: 'Universities',
    audienceAr: 'للجامعات والكليات والمعاهد المهنية والأكاديمية',
    audienceEn: 'For universities, colleges & higher institutes',
    descAr: 'بوابة أكاديمية شاملة تدعم نظام الساعات المعتمدة، تسجيل المواد، أرشيف المحاضرات، رفع مشاريع التخرج، وإصدار النتائج والسجل الأكاديمي إلكترونياً.',
    descEn: 'Comprehensive academic portal supporting credit hours, course registration, lecture archives, graduation projects, and electronic transcripts.',
    featuresAr: [
      'نظام تسجيل المقررات والساعات المعتمدة إلكترونياً',
      'مكتبة محاضرات PDF وفيديوهات ومذكرات مقسمة بالتخصص',
      'بوابة أعضاء هيئة التدريس ورصد المعدلات التراكمية',
      'مستودع رقمي لأبحاث التخرج والرسائل العلمية'
    ],
    featuresEn: [
      'Online course registration & credit hour system',
      'Department-based PDF & video lecture library',
      'Faculty grading portal & GPA calculation',
      'Digital thesis & graduation project archive'
    ],
    accentGradient: 'from-indigo-600 to-purple-700',
    badgeClasses: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#1E1B4B] to-[#4F46E5]',
    previewStats: [
      { labelAr: 'الأقسام العلمية', labelEn: 'Departments', value: '14' },
      { labelAr: 'المقررات النشطة', labelEn: 'Active Courses', value: '185' },
      { labelAr: 'مشاريع التخرج', labelEn: 'Research Papers', value: '460+' }
    ],
    previewModules: [
      { titleAr: 'نظام تسجيل المواد والساعات', metaAr: 'الجداول + المتطلبات السابقة', titleEn: 'Course Registration', metaEn: 'Schedules + prerequisites' },
      { titleAr: 'مستودع المحاضرات والمراجع', metaAr: 'ملفات PDF + تسجيلات مرئية', titleEn: 'Lecture Repository', metaEn: 'PDF files + recorded lectures' },
      { titleAr: 'استعلام النتائج والسجل الأكاديمي', metaAr: 'المعدل التراكمي + إشعار التخرج', titleEn: 'Academic Transcript', metaEn: 'GPA + degree progress' }
    ],
    previewImage: tplUniversityPortalImg,
    iconKey: 'university'
  },
  {
    id: 'tpl-course-marketplace',
    titleAr: 'نموذج أكاديمية الدورات والكورسات التدريبية',
    titleEn: 'Online Courses & Training Academy Template',
    categoryAr: 'أكاديميات ودورات',
    categoryEn: 'Online Academies',
    audienceAr: 'لمراكز التدريب والمدربين ومنصات بيع الدورات',
    audienceEn: 'For training centers & independent instructors',
    descAr: 'منصة تجارة تعليمية احترافية لعرض وبيع الدورات أونلاين بالمحافظ الإلكترونية، مزودة بمشغل فيديو محمي وشهادات تخرج تلقائية برمز تحقق QR.',
    descEn: 'Professional course marketplace with e-wallet payments, protected video player, automated QR-verified certificates, and instructor analytics.',
    featuresAr: [
      'دفع إلكتروني مرن (جيب، جوالي، فلوسك، ون كاش، الكريمي)',
      'مشغل فيديو مشفر ومحمي لمنع التحميل غير المصرح به',
      'إصدار شهادات إتمام تلقائية برقم تسلسلي ورمز QR',
      'كوبونات خصم، باقات اشتراك، ولوحة أرباح للمدربين'
    ],
    featuresEn: [
      'Flexible local e-wallet & card checkout',
      'Protected video streaming player with anti-piracy',
      'Automated completion certificates with QR verification',
      'Discount coupons, bundles & instructor dashboards'
    ],
    accentGradient: 'from-sky-600 to-cyan-700',
    badgeClasses: 'bg-sky-50 text-sky-700 border-sky-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#0369A1] to-[#0284C7]',
    previewStats: [
      { labelAr: 'الدورة التدريبية', labelEn: 'Video Courses', value: '84' },
      { labelAr: 'شهادات صادرة', labelEn: 'Certificates', value: '3,150' },
      { labelAr: 'تقييم المتدربين', labelEn: 'Avg Rating', value: '4.9/5' }
    ],
    previewModules: [
      { titleAr: 'مسار تطوير الويب والأنظمة الذكية', metaAr: '24 درساً • شهادة معتمدة', titleEn: 'Full-Stack Engineering Track', metaEn: '24 lessons • Verified Cert' },
      { titleAr: 'نظام الشهادات الذكية بالباركود', metaAr: 'تحقق فوري برقم الشهادة', titleEn: 'QR Certificate Verifier', metaEn: 'Instant public verification' },
      { titleAr: 'محفظة المبيعات وكوبونات الخصم', metaAr: 'تفعيل فوري بعد الدفع', titleEn: 'Sales Wallet & Coupons', metaEn: 'Instant course enrollment' }
    ],
    previewImage: tplCourseAcademyImg,
    iconKey: 'courses'
  },
  {
    id: 'tpl-quran-academy',
    titleAr: 'نموذج منصة تحفيظ القرآن والعلوم الشرعية',
    titleEn: 'Quran Memorization & Islamic Studies Template',
    categoryAr: 'تحفيظ وعلوم شرعية',
    categoryEn: 'Quran & Sharia',
    audienceAr: 'لمدارس التحفيظ والجمعيات القرآنية والحلقات عن بُعد',
    audienceEn: 'For Quran centers, circles & online academies',
    descAr: 'بيئة روحانية منظمة لحلقات التسميع المباشرة عن بُعد، تسجيل الورد اليومي والمراجعة، منح الإجازات والأسانيد، ومتابعة إنجاز الطلاب لحظة بلحظة.',
    descEn: 'Dedicated platform for live recitation sessions, daily memorization & revision logs, Ijazah tracking, and student achievement badges.',
    featuresAr: [
      'حلقات تسميع مباشرة (صوت وفيديو) وجدولة مواعيد مرنة',
      'دفتر إنجاز إلكتروني لتتبع السور والأجزاء والدرجات',
      'مصحف تفاعلي وأحكام التجويد بصوت كبار القراء',
      'أوسمة تحفيزية ولوحة شرف أسبوعية للمتميزين'
    ],
    featuresEn: [
      'Live recitation rooms with flexible session scheduling',
      'Digital progress log per Surah, Juz & daily review',
      'Interactive Mushaf & Tajweed audio modules',
      'Motivation badges & weekly honor board'
    ],
    accentGradient: 'from-emerald-600 to-teal-700',
    badgeClasses: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#064E3B] to-[#059669]',
    previewStats: [
      { labelAr: 'الحلقات النشطة', labelEn: 'Active Circles', value: '52' },
      { labelAr: 'الأجزاء المحفوظة', labelEn: 'Juz Completed', value: '2,840' },
      { labelAr: 'المعلمون المجازون', labelEn: 'Certified Tutors', value: '38' }
    ],
    previewModules: [
      { titleAr: 'غرفة التسميع الصوتي المباشر', metaAr: 'حفظ جديد + مراجعة صغرى وكبرى', titleEn: 'Live Recitation Studio', metaEn: 'New Hifz + daily Murajaah' },
      { titleAr: 'مؤشر الختمة وسجل المتابعة', metaAr: 'تقييم التلاوة والتجويد', titleEn: 'Khatmah Progress Tracker', metaEn: 'Tajweed & fluency scoring' },
      { titleAr: 'شهادات الإجازة والأوسمة', metaAr: 'تكريم الحفاظ والمتفوقين', titleEn: 'Ijazah & Honor Awards', metaEn: 'Digital certificates' }
    ],
    previewImage: tplQuranAcademyImg,
    iconKey: 'quran'
  },
  {
    id: 'tpl-smart-tutor-bank',
    titleAr: 'نموذج منصة المعلم الخصوصي وبنوك الأسئلة الوزارية',
    titleEn: 'Private Tutor & Ministry Exam Bank Template',
    categoryAr: 'معلمون وبنوك أسئلة',
    categoryEn: 'Tutors & Exam Banks',
    audienceAr: 'للمدرسين المستقلين ومنصات الشهادة الثانوية والقدرات',
    audienceEn: 'For private tutors, high school & test prep portals',
    descAr: 'نموذج مصمم للمدرسين لتقديم شروحات المواد وبنوك الأسئلة الوزارية المؤتمتة بنظام اشتراك أكواد التفعيل، مع محاكاة دقيقة للامتحانات وتصحيح فوري.',
    descEn: 'Tailored template for tutors to deliver video lessons and ministry-style timed mock exams with PIN activation codes and instant analytics.',
    featuresAr: [
      'بنك أسئلة مؤتمت بعداد وقت يحاكي الاختبار الوزاري',
      'حماية المحتوى عبر نظام أكواد تفعيل (PIN) للطلاب',
      'تفسير صوتي ومكتوب لكل سؤال بعد انتهاء الاختبار',
      'يعمل بتوافق كامل كتطبيق ويب وتطبيق أندرويد APK'
    ],
    featuresEn: [
      'Timed mock exam engine simulating official tests',
      'PIN code activation access control per subject',
      'Detailed text & audio explanations per question',
      'Full compatibility as Web Portal & Android APK'
    ],
    accentGradient: 'from-amber-600 to-orange-600',
    badgeClasses: 'bg-amber-50 text-amber-700 border-amber-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#B45309] to-[#EA580C]',
    previewStats: [
      { labelAr: 'الأسئلة المؤتمتة', labelEn: 'Exam Questions', value: '12,500' },
      { labelAr: 'الاختبارات المنجزة', labelEn: 'Exams Taken', value: '48K+' },
      { labelAr: 'متوسط النجاح', labelEn: 'Success Rate', value: '96%' }
    ],
    previewModules: [
      { titleAr: 'اختبار وزاري تجريبي (فيزياء / رياضيات)', metaAr: '50 سؤالاً • تصحيح آلي', titleEn: 'Timed Ministry Mock Test', metaEn: '50 questions • Instant score' },
      { titleAr: 'خزينة الملخصات والقوانين المركزة', metaAr: 'تحميل أوفلاين للطلاب المشتركين', titleEn: 'Focused Summary Vault', metaEn: 'Offline notes for subscribers' },
      { titleAr: 'مولد أكواد التفعيل للمشتركين', metaAr: 'إدارة كاملة من لوحة المعلم', titleEn: 'Student PIN Generator', metaEn: 'Managed from tutor panel' }
    ],
    previewImage: tplSmartTutorImg,
    iconKey: 'tutor'
  },
  {
    id: 'tpl-kids-languages',
    titleAr: 'نموذج منصة تعليم الأطفال واللغات التفاعلية',
    titleEn: 'Kids Learning & Languages Interactive Template',
    categoryAr: 'أطفال ولغات',
    categoryEn: 'Kids & Languages',
    audienceAr: 'لرياض الأطفال وأكاديميات اللغات والمهارات الذهنية',
    audienceEn: 'For kindergartens, language centers & kids apps',
    descAr: 'تصميم مبهج وتفاعلي يدمج اللعب بالتعلم لتعليم الحروف والأرقام واللغات والبرمجة للأطفال مع تحديات صوتية ونظام نجوم ومكافآت.',
    descEn: 'Playful gamified design combining learning and fun for phonics, math, languages, and coding for kids with audio drills and reward stars.',
    featuresAr: [
      'ألعاب تفاعلية لنطق الحروف والكلمات وتنمية الذكاء',
      'نظام نقاط ونجوم ومستويات متدرجة تحفز الطفل',
      'مسارات مخصصة للغة الإنجليزية والعربية والحساب الذهني',
      'تقرير أسبوعي مبسط لولي الأمر لمتابعة التطور'
    ],
    featuresEn: [
      'Interactive phonics, vocabulary & logic mini-games',
      'Gamified stars, levels & character rewards',
      'Tracks for English, Arabic & mental math',
      'Simple weekly progress summary for parents'
    ],
    accentGradient: 'from-violet-600 to-fuchsia-600',
    badgeClasses: 'bg-violet-50 text-violet-700 border-violet-200',
    previewHeaderBg: 'bg-gradient-to-r from-[#6D28D9] to-[#C026D3]',
    previewStats: [
      { labelAr: 'الأنشطة والألعاب', labelEn: 'Fun Activities', value: '120+' },
      { labelAr: 'المستويات التعليمية', labelEn: 'Skill Levels', value: '18' },
      { labelAr: 'أوسمة الأطفال', labelEn: 'Earned Stars', value: '95K+' }
    ],
    previewModules: [
      { titleAr: 'جزيرة الحروف والنطق التفاعلي', metaAr: 'صوتيات + تحدي التوصيل', titleEn: 'Phonics & Sound Island', metaEn: 'Audio drills + matching game' },
      { titleAr: 'نادي الحساب الذهني الممتع', metaAr: 'ألغاز سريعة + جوائز نجمية', titleEn: 'Mental Math Club', metaEn: 'Speed puzzles + star badges' },
      { titleAr: 'زاوية متابعة الوالدين', metaAr: 'وقت التعلم + المهارات المكتسبة', titleEn: 'Parent Insights Corner', metaEn: 'Study time + mastered skills' }
    ],
    previewImage: tplKidsLearningImg,
    iconKey: 'kids'
  }
];

export const EducationalPlatformsModal: React.FC<EducationalPlatformsModalProps> = ({
  isOpen,
  onClose,
  lang,
  onOrderTemplate,
  onJumpToEduApks,
  onAddTemplateToCart
}) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<'all' | 'official' | 'templates'>('all');
  const [search, setSearch] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<ReadyTemplateItem | null>(null);
  const [previewActiveModuleIdx, setPreviewActiveModuleIdx] = useState(0);
  const [previewScreenIdx, setPreviewScreenIdx] = useState<number>(0);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddEduTemplateCart = (tpl: ReadyTemplateItem) => {
    if (!onAddTemplateToCart) return;
    onAddTemplateToCart({
      id: `edu-tpl-${tpl.id}`,
      title: tpl.titleAr,
      titleEn: tpl.titleEn,
      category: 'educational_apps',
      categoryName: tpl.categoryAr,
      categoryNameEn: tpl.categoryEn,
      description: tpl.descAr,
      descriptionEn: tpl.descEn,
      priceYer: 0,
      priceUsd: 0,
      soldCount: 'نموذج تعليمي جاهز',
      soldCountEn: 'Ready Edu Template',
      imageSrc: tpl.previewImage,
      itemType: 'template',
      priceLabelAr: 'تسعير حسب الباقة والتخصيص',
      priceLabelEn: 'Custom Package Quote'
    });
    setAddedItemId(tpl.id);
    setTimeout(() => setAddedItemId(null), 1300);
  };

  const handleAddPlatformCart = (platform: OfficialPlatformItem) => {
    if (!onAddTemplateToCart) return;
    onAddTemplateToCart({
      id: `edu-plat-${platform.id}`,
      title: `منصة مشابهة لـ: ${platform.titleAr}`,
      titleEn: `Platform similar to: ${platform.titleEn}`,
      category: 'educational_apps',
      categoryName: platform.badgeAr,
      categoryNameEn: platform.badgeEn,
      description: platform.descAr,
      descriptionEn: platform.descEn,
      priceYer: 0,
      priceUsd: 0,
      soldCount: 'منصة تعليمية متكاملة',
      soldCountEn: 'Full Edu Platform',
      itemType: 'service',
      priceLabelAr: 'تصميم وتنفيذ مخصص حسب الاتفاق',
      priceLabelEn: 'Custom Development Quote'
    });
    setAddedItemId(platform.id);
    setTimeout(() => setAddedItemId(null), 1300);
  };

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const getOfficialIcon = (key: OfficialPlatformItem['iconKey']) => {
    switch (key) {
      case 'mecha_doc':
        return <Cpu className="w-6 h-6" />;
      case 'mecha_academy':
        return <GraduationCap className="w-6 h-6" />;
      case 'smart_labs':
        return <FlaskConical className="w-6 h-6" />;
      case 'smart_it':
        return <Laptop className="w-6 h-6" />;
      case 'smart_agri':
        return <Sprout className="w-6 h-6" />;
    }
  };

  const getTemplateIcon = (key: ReadyTemplateItem['iconKey']) => {
    switch (key) {
      case 'school':
        return <School className="w-5 h-5" />;
      case 'university':
        return <Building2 className="w-5 h-5" />;
      case 'courses':
        return <PlayCircle className="w-5 h-5" />;
      case 'quran':
        return <BookOpen className="w-5 h-5" />;
      case 'tutor':
        return <FileCheck2 className="w-5 h-5" />;
      case 'kids':
        return <Baby className="w-5 h-5" />;
    }
  };

  const query = search.trim().toLowerCase();

  const filteredOfficials = OFFICIAL_PLATFORMS.filter((item) => {
    if (!query) return true;
    return (
      item.titleAr.toLowerCase().includes(query) ||
      item.titleEn.toLowerCase().includes(query) ||
      item.descAr.toLowerCase().includes(query) ||
      item.badgeAr.toLowerCase().includes(query) ||
      item.domainLabel.toLowerCase().includes(query)
    );
  });

  const filteredTemplates = READY_TEMPLATES.filter((tpl) => {
    if (!query) return true;
    return (
      tpl.titleAr.toLowerCase().includes(query) ||
      tpl.titleEn.toLowerCase().includes(query) ||
      tpl.descAr.toLowerCase().includes(query) ||
      tpl.categoryAr.toLowerCase().includes(query) ||
      tpl.audienceAr.toLowerCase().includes(query)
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
            <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-sky-400 via-blue-200 to-amber-400 shadow-md shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/1796761209584_4d954da4.jpg"
                alt={isAr ? 'منصات رقيب التعليمية' : 'Rqeeb Educational Platforms'}
                className="w-full h-full object-cover rounded-xl bg-white"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white truncate">
                  {isAr
                    ? 'المنصات التعليمية والنماذج الجاهزة'
                    : 'Educational Platforms & Ready Templates'}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[10px] font-bold">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  {isAr ? 'إصدارات شركة رقيب للبرمجة والتسويق' : 'Rqeeb Software & Marketing'}
                </span>
              </div>
              <p className="text-xs text-blue-200 mt-0.5 truncate">
                {isAr
                  ? 'استكشف منصات رقيب الرسمية المباشرة أو اختر وعاين نموذجاً جاهزاً لتنفيذه لمنشأتك التعليمية'
                  : 'Explore live Rqeeb platforms or preview & order ready-to-launch educational templates'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {onJumpToEduApks && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToEduApks();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-300" />
                <span>{isAr ? 'تطبيقات الأندرويد التعليمية' : 'Edu Android APKs'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Live Template Preview Overlay View (When Previewing a Ready Template) */}
        {previewTemplate ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6 bg-gradient-to-b from-slate-50 to-blue-50/40">
            {/* Back & Order Toolbar */}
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
                <span>{isAr ? 'العودة إلى قائمة المنصات والنماذج' : 'Back to Platforms & Templates'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <Eye className="w-3.5 h-3.5" />
                  {isAr ? 'معاينة تفاعلية للنموذج' : 'Interactive Template Preview'}
                </span>
                {onAddTemplateToCart && (
                  <button
                    type="button"
                    onClick={() => handleAddEduTemplateCart(previewTemplate)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-sm transition cursor-pointer ${
                      addedItemId === previewTemplate.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                    }`}
                  >
                    {addedItemId === previewTemplate.id ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    <span>{addedItemId === previewTemplate.id ? (isAr ? 'أُضيف للسلة' : 'Added') : (isAr ? 'إضافة للسلة' : 'Add to Cart')}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleRequestTemplate(
                      isAr
                        ? `طلب تصميم وتنفيذ: ${previewTemplate.titleAr}`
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

            {/* Simulated Realistic Live Portal Mockup */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Mock Browser Chrome */}
              <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 max-w-md mx-auto bg-white rounded-lg px-3 py-1 text-[11px] font-mono text-slate-500 border border-slate-200 text-center truncate" dir="ltr">
                  https://{previewTemplate.id.replace('tpl-', '')}.rqeebpro.store
                </div>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                  {isAr ? 'نموذج جاهز للتخصيص' : 'Ready to Customize'}
                </span>
              </div>

              {/* Visual Screenshots & Thumbnails Gallery (صور مصغرة للنموذج) */}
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
                        {isAr ? 'اضغط على أي صورة مصغرة بالأسفل لعرض تفاصيل الشاشة بالحجم الكامل' : 'Click any thumbnail below to inspect each screen view'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                    {isAr ? `شاشة ${previewScreenIdx + 1} من 4` : `Screen ${previewScreenIdx + 1} of 4`}
                  </span>
                </div>

                {/* Main Enlarged Screen Stage */}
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
                          {isAr ? '1. الواجهة الرئيسية ولوحة المعلومات الكاملة' : '1. Main Dashboard & Portal Interface'}
                        </span>
                        <span className="text-[11px] text-emerald-700 font-bold">
                          {isAr ? 'تصميم متجاوب للويب والجوال' : 'Responsive Web & Mobile UI'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white">
                      {/* Simulated Screen Banner Header */}
                      <div className={`${previewTemplate.previewHeaderBg} text-white px-5 py-4 flex items-center justify-between gap-3`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                            {getTemplateIcon(previewTemplate.iconKey)}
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

                      {/* Focused Visual Split Screen + Cropped UI Showcase */}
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

                {/* Clickable 4 Thumbnails Strip (صور مصغرة للنموذج) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {/* Thumbnail 1: Full Main UI Screenshot */}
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
                      {isAr ? 'الواجهة الرئيسية' : 'Main Dashboard'}
                    </div>
                  </button>

                  {/* Thumbnails 2, 3, 4: Sub-Screen Thumbnails */}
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

              {/* Simulated Platform Top Navbar & Stats Summary */}
              <div className={`${previewTemplate.previewHeaderBg} text-white px-5 sm:px-8 py-5 sm:py-6 space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                      {getTemplateIcon(previewTemplate.iconKey)}
                    </div>
                    <div>
                      <div className="text-base sm:text-xl font-black">
                        {isAr ? previewTemplate.titleAr : previewTemplate.titleEn}
                      </div>
                      <div className="text-xs text-white/80">
                        {isAr ? previewTemplate.audienceAr : previewTemplate.audienceEn}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
                      {isAr ? 'لوحة الطالب' : 'Student Portal'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">
                      {isAr ? 'لوحة الإدارة' : 'Admin Panel'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Simulated Interactive Modules Area */}
              <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F8FAFF]">
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">
                    {isAr ? 'أقسام ومكونات المنصة التفاعلية (اضغط للمعاينة):' : 'Interactive Platform Modules:'}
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

                {/* Selected Module Detail & Features Card */}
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
                        {isAr ? 'جاهز للتشغيل' : 'Ready'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isAr ? previewTemplate.descAr : previewTemplate.descEn}
                    </p>

                    <div className="space-y-2">
                      <div className="text-xs font-black text-slate-800">
                        {isAr ? 'أبرز المميزات المدمجة في هذا النموذج:' : 'Included Key Capabilities:'}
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
                          ? 'يُسلّم مع لوحة تحكم كاملة، دومين خاص، ودعم فني من رقيب'
                          : 'Delivered with full admin dashboard, custom domain & Rqeeb support'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleRequestTemplate(
                          isAr
                            ? `طلب تصميم وتنفيذ: ${previewTemplate.titleAr}`
                            : `Order Template: ${previewTemplate.titleEn}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isAr ? 'اطلب هذا النموذج الآن' : 'Request Template'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Main Catalog View: Tabs + Search + Official Platforms + Ready Templates */
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-8">
            {/* Search & Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'all'
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {isAr ? `الكل (${OFFICIAL_PLATFORMS.length + READY_TEMPLATES.length})` : `All (${OFFICIAL_PLATFORMS.length + READY_TEMPLATES.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('official')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'official'
                      ? 'bg-[#0A2351] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {isAr ? `منصات شركة رقيب الرسمية (${OFFICIAL_PLATFORMS.length})` : `Rqeeb Official Platforms (${OFFICIAL_PLATFORMS.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('templates')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'templates'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {isAr ? `نماذج وقوالب جاهزة (${READY_TEMPLATES.length})` : `Ready Templates (${READY_TEMPLATES.length})`}
                </button>
              </div>

              <div className="relative md:w-72">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث عن منصة أو نموذج...' : 'Search platforms or templates...'}
                  className={`w-full py-2 ${isAr ? 'pr-10 pl-3' : 'pl-10 pr-3'} rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500`}
                />
              </div>
            </div>

            {/* Section 1: Official Rqeeb Live Platforms */}
            {(activeTab === 'all' || activeTab === 'official') && filteredOfficials.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#0A2351] text-amber-400 flex items-center justify-center shadow-xs">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-xl font-black text-[#0F172A]">
                        {isAr ? 'منصات تعليمية جاهزة تابعة لشركة رقيب للبرمجة والتسويق' : 'Official Live Platforms by Rqeeb Programming & Marketing'}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'منصات حقيقية نشطة ومطورة بالكامل بواسطة فريق شركة رقيب — يمكنك الدخول إليها مباشرة الآن'
                          : 'Active production platforms built by Rqeeb — click to visit directly'}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    {isAr ? `${filteredOfficials.length} منصات مباشرة` : `${filteredOfficials.length} Live Platforms`}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredOfficials.map((platform) => (
                    <div
                      key={platform.id}
                      className="bg-white rounded-2xl border border-blue-100 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        {/* Branded Gradient Banner */}
                        <div className={`bg-gradient-to-br ${platform.gradient} p-4 text-white space-y-3`}>
                          <div className="flex items-start justify-between gap-3">
                            <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${platform.iconBg}`}>
                              {getOfficialIcon(platform.iconKey)}
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-bold text-white">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              {isAr ? platform.badgeAr : platform.badgeEn}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-sm sm:text-base font-black leading-snug text-white">
                              {isAr ? platform.titleAr : platform.titleEn}
                            </h4>
                            <p className="text-[11px] text-white/80 mt-1">
                              {isAr ? platform.ownerLabelAr : platform.ownerLabelEn}
                            </p>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 space-y-3">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono text-blue-700" dir="ltr">
                            <Globe className="w-3 h-3 text-blue-500 shrink-0" />
                            <span>{platform.domainLabel}</span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {isAr ? platform.descAr : platform.descEn}
                          </p>

                          <ul className="space-y-1.5 pt-1">
                            {(isAr ? platform.featuresAr : platform.featuresEn).map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-700 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-4 pb-4 pt-2 flex items-center gap-2">
                        <a
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-xs font-black shadow-xs transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{isAr ? 'دخول للمنصة' : 'Visit Platform'}</span>
                        </a>
                        {onAddTemplateToCart && (
                          <button
                            type="button"
                            onClick={() => handleAddPlatformCart(platform)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                              addedItemId === platform.id
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                            }`}
                            title={isAr ? 'أضف خدمة إنشاء منصة مشابهة للسلة' : 'Add to Cart'}
                          >
                            {addedItemId === platform.id ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                            <span>{addedItemId === platform.id ? (isAr ? 'أُضيف' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            handleRequestTemplate(
                              isAr
                                ? `طلب تصميم منصة تعليمية مشابهة لـ: ${platform.titleAr}`
                                : `Order platform similar to: ${platform.titleEn}`
                            )
                          }
                          className="px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 transition cursor-pointer"
                        >
                          {isAr ? 'اطلب مثلها' : 'Order Similar'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 2: Designed Ready Educational Templates & Models */}
            {(activeTab === 'all' || activeTab === 'templates') && filteredTemplates.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-xl font-black text-[#0F172A]">
                        {isAr ? 'نماذج وقوالب منصات تعليمية جاهزة للتصميم والتشغيل' : 'Designed Ready Educational Platform Templates'}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'قوالب احترافية مصممة مسبقاً للمدارس والجامعات والمعاهد والأكاديميات — عاين التصميم التفاعلي واطلب التخصيص باسم منشأتك'
                          : 'Pre-designed professional templates for schools, universities & academies — preview interactively and request customization'}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">
                    {isAr ? `${filteredTemplates.length} نماذج قابلة للمعاينة` : `${filteredTemplates.length} Interactive Templates`}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTemplates.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        {/* Visual UI Thumbnail Image Preview Frame */}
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
                                {isAr ? 'تكبير' : 'Preview'}
                              </span>
                            </div>
                          </button>

                          {/* Mini Thumbnail Strip on Card */}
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

                        {/* Template Metadata & Features */}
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

                      {/* Card Actions */}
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
                            onClick={() => handleAddEduTemplateCart(tpl)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                              addedItemId === tpl.id
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
                            }`}
                            title={isAr ? 'أضف النموذج للسلة لمتابعة الشراء' : 'Add to Cart'}
                          >
                            {addedItemId === tpl.id ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                            <span>{addedItemId === tpl.id ? (isAr ? 'أُضيف' : 'Added') : (isAr ? 'للسلة' : 'Cart')}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            handleRequestTemplate(
                              isAr
                                ? `طلب تصميم وتنفيذ: ${tpl.titleAr}`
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
              </div>
            )}

            {/* Empty Search State */}
            {filteredOfficials.length === 0 && filteredTemplates.length === 0 && (
              <div className="bg-white rounded-3xl border border-blue-100 p-10 text-center space-y-3">
                <GraduationCap className="w-10 h-10 text-blue-400 mx-auto" />
                <div className="text-base font-black text-slate-800">
                  {isAr ? 'لا توجد منصات مطابقة للبحث' : 'No matching platforms or templates found'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveTab('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'عرض جميع المنصات والنماذج' : 'Show All Platforms'}
                </button>
              </div>
            )}

            {/* Bottom Custom Educational Platform CTA */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0A2351] via-[#13387D] to-[#1D4ED8] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div className="space-y-1 text-center sm:text-start">
                <div className="text-sm sm:text-base font-black">
                  {isAr
                    ? 'هل ترغب في بناء منصة تعليمية مخصصة باسم مدرستك أو أكاديميتك؟'
                    : 'Need a custom educational platform branded for your school or academy?'}
                </div>
                <p className="text-xs text-blue-100">
                  {isAr
                    ? 'فريق شركة رقيب للبرمجة والتسويق الرقمي يجهز منصتك كاملة على الويب والأندرويد بأعلى جودة وأمان.'
                    : 'Rqeeb Programming & Digital Marketing builds complete Web + Android educational portals.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleRequestTemplate(
                    isAr
                      ? 'طلب تصميم منصة تعليمية مخصصة (ويب + تطبيق أندرويد)'
                      : 'Custom Educational Platform Development (Web + Android)'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black shadow-md transition cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'اطلب منصتك التعليمية الخاصة' : 'Request Custom Platform'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
