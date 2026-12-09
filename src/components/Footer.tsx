import React from 'react';
import { 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  Send, 
  Share2, 
  Radio, 
  Lock, 
  UserCheck, 
  HardDrive, 
  Code, 
  TrendingUp, 
  Smartphone, 
  Download
} from 'lucide-react';
import { ServiceCategory, Language } from '../types';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { APK_DOWNLOAD_URL } from './AppDownloadModal';
import { OwnerSocialBar, OWNER_SOCIAL_LINKS, getSocialIconComponent } from './OwnerSocialIcons';

interface FooterProps {
  phone: string;
  onSelectCategory: (cat: ServiceCategory) => void;
  lang: Language;
  onOpenDownloadModal: () => void;
  appName?: string;
  appSlogan?: string;
}

export const Footer: React.FC<FooterProps> = ({ 
  phone, 
  onSelectCategory, 
  lang,
  onOpenDownloadModal,
  appName,
  appSlogan
}) => {
  const t = UI_TRANSLATIONS[lang];
  const isAr = lang === 'ar';

  return (
    <footer 
      className={`text-white border-t border-blue-900/50 ${isAr ? 'text-right' : 'text-left'} pt-16 pb-12 transition-colors`} 
      style={{ backgroundColor: 'var(--header-footer-bg, #0A2351)' }}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-blue-900/50">
          
          {/* Col 1: Brand info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-md shadow-amber-500/20 shrink-0">
                <img 
                  src="/assets/aistudio/1796761209584_4d954da4.jpg" 
                  alt={appName && isAr ? appName : t.brandName}
                  className="w-full h-full object-cover rounded-full bg-white"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="text-xl font-black text-white">{appName && isAr ? appName : t.brandName}</span>
                <span className="text-xs text-blue-200 block font-medium">{appSlogan && isAr ? appSlogan : t.brandSub}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed max-w-sm">
              {t.heroDesc}
            </p>

            <div className="pt-2">
              <div className="text-xs text-blue-200 mb-1.5 font-semibold">
                {isAr ? 'أرقام التواصل المباشر والاستفسارات:' : 'Direct Contact & Inquiries:'}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${phone}`}
                  dir="ltr"
                  className="text-base sm:text-lg font-black font-mono text-white hover:text-blue-300 tabular-nums"
                >
                  {phone}
                </a>
                <span className="text-blue-400">|</span>
                <a
                  href="tel:785500075"
                  dir="ltr"
                  className="text-base sm:text-lg font-black font-mono text-white hover:text-blue-300 tabular-nums"
                >
                  785500075
                </a>
                <span className="text-blue-400">|</span>
                <a
                  href={`https://wa.me/967${phone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#22C55E] hover:underline"
                >
                  {isAr ? 'محادثة واتساب سريعة' : 'Instant WhatsApp'}
                </a>
              </div>
            </div>

            {/* Android App Download button in footer */}
            <div className="pt-2 flex items-center gap-2">
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold transition cursor-pointer shadow-md"
              >
                <Smartphone className="w-4 h-4 text-white" />
                <span>{isAr ? 'تحميل تطبيق رقيب (v2.2 APK)' : 'Download Raqeeb App (APK)'}</span>
                <Download className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={onOpenDownloadModal}
                className="text-blue-200 hover:text-white text-xs underline cursor-pointer"
              >
                {isAr ? 'الباركود' : 'QR'}
              </button>
            </div>

            {/* Owner Official Social Channels (@rqeebpro & rqeebpro.online) */}
            <div className="pt-3 border-t border-blue-900/40 space-y-2">
              <div className="text-xs text-blue-200 font-bold flex items-center justify-between">
                <span>{isAr ? 'حسابات وموقع المالك الرسمي:' : 'Official Owner Channels:'}</span>
                <span className="text-[10px] text-blue-300 font-mono">@rqeebpro</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {OWNER_SOCIAL_LINKS.map(item => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${isAr ? item.name : item.nameEn} (${item.username})`}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-950/90 hover:bg-white text-blue-100 hover:text-[#0A2351] border border-blue-800/60 transition shadow-xs text-xs font-bold group cursor-pointer"
                  >
                    <span 
                      className="w-5 h-5 rounded-md flex items-center justify-center text-white shrink-0 shadow-xs"
                      style={{ backgroundColor: item.badgeColor }}
                    >
                      {getSocialIconComponent(item.id, 'w-3 h-3 text-white')}
                    </span>
                    <span className="text-[11px]">{isAr ? item.name : item.nameEn}</span>
                    <span className="text-[9px] text-blue-300 group-hover:text-blue-950 font-mono" dir="ltr">
                      {item.id === 'website' ? 'rqeebpro.online' : `@${item.username}`}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Security & Unlocking Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-[#3B82F6]" />
              <span>{isAr ? 'خدمات فك الشفرات والأجهزة' : 'Carrier & Device Unlocks'}</span>
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li>
                <button 
                  onClick={() => onSelectCategory('unlocking')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'فك شفرات الشبكات (Carrier Unlock)' : 'Carrier Network Unlocking'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('unlocking')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'إصلاح المودم وفقدان السيريال IMEI' : 'Modem & IMEI Repair'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('screen_locks')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'تخطي قفل حساب جوجل (FRP Bypass)' : 'Google FRP Lock Bypass'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('screen_locks')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'فك رمز الشاشة ونمط الأجهزة' : 'Screen Passcode & Pattern Unlock'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Data & Account Recovery */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-[#3B82F6]" />
              <span>{isAr ? 'استرجاع البيانات والحسابات' : 'Data & Account Recovery'}</span>
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li>
                <button 
                  onClick={() => onSelectCategory('account_recovery')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'استرجاع حسابات فيسبوك وانستغرام' : 'Facebook & Instagram Recovery'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('account_recovery')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'فك حظر أرقام الواتساب (Spam Ban)' : 'WhatsApp Unban (Spam Recovery)'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('data_recovery')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'استرداد الصور والمحادثات المحذوفة' : 'Deleted Photos & Chats Retrieval'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('data_recovery')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'استخراج البيانات من الهواتف التالفة' : 'Damaged Phone Data Recovery'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Programming & Marketing */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#3B82F6]" />
              <span>{isAr ? 'البرمجة والتسويق الرقمي' : 'Software & Digital Marketing'}</span>
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li>
                <button 
                  onClick={() => onSelectCategory('programming')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'تطوير المواقع والمتاجر الإلكترونية' : 'Web & E-Commerce Development'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('programming')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'برمجة البوتات الذكية والـ APIs' : 'AI Automation Bots & APIs'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('marketing')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'الحملات الإعلانية الممولة' : 'Sponsored Paid Ads'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectCategory('marketing')}
                  className="hover:text-white transition text-inherit text-start cursor-pointer"
                >
                  {isAr ? 'تهيئة محركات البحث (SEO)' : 'Search Engine Optimization (SEO)'}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and legal */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-blue-200/85">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-center lg:text-start">
            <span>
              {isAr
                ? `جميع حقوق الملكية لدى شركة رقيب برو للبرمجة والتسويق الرقمي © ${new Date().getFullYear()}`
                : `All Ownership Rights Reserved to Rqeeb Pro Programming & Digital Marketing © ${new Date().getFullYear()}`}
            </span>
            <span aria-hidden="true" className="text-blue-400">•</span>
            <a
              href="https://www.rqeebpro.online"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono font-bold text-amber-300 hover:text-white underline underline-offset-4 transition"
            >
              www.rqeebpro.online
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-semibold text-blue-200">
              {isAr ? 'أرقام التواصل:' : 'Contact Numbers:'}
            </span>
            <a
              href={`tel:${phone}`}
              dir="ltr"
              className="font-mono font-bold text-white hover:text-blue-300 tabular-nums"
            >
              {phone}
            </a>
            <span aria-hidden="true" className="text-blue-400">-</span>
            <a
              href="tel:785500075"
              dir="ltr"
              className="font-mono font-bold text-white hover:text-blue-300 tabular-nums"
            >
              785500075
            </a>
            <span aria-hidden="true" className="text-blue-400 hidden sm:inline">•</span>
            <span className="text-blue-100 hidden sm:inline">
              {isAr ? 'صُنع بحرفية وأمان تقني' : 'Engineered with Precision & Security'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
