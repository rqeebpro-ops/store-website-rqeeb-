import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../i18n/translations';

interface HeroProps {
  phone: string;
  lang: Language;
  heroBadgeText?: string;
}

export const Hero: React.FC<HeroProps> = ({
  phone,
  lang,
  heroBadgeText
}) => {
  const t = UI_TRANSLATIONS[lang];
  const isAr = lang === 'ar';

  return (
    <section id="home" className="relative overflow-hidden pt-6 pb-6 sm:pt-8 sm:pb-8">
      {/* Decorative soft blue circles for background */}
      <div className="absolute top-6 right-5 w-72 sm:w-80 h-72 sm:h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-2 left-5 w-72 sm:w-80 h-72 sm:h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`max-w-3xl space-y-3 sm:space-y-4 ${isAr ? 'text-right' : 'text-left'}`}>
          {/* Top Verified Chip */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] text-xs font-bold shadow-[0_2px_10px_rgba(37,99,235,0.06)]">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]"></span>
            </span>
            <span className="truncate">{heroBadgeText && isAr ? heroBadgeText : t.heroBadge}</span>
            <span className="text-slate-300 hidden xs:inline">•</span>
            <span className="text-[#64748B] font-mono hidden xs:inline" dir="ltr">{phone}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0F172A] leading-[1.2] sm:leading-[1.15]">
            {t.heroTitlePrefix}{' '}
            <span className="text-[#2563EB]">
              {t.heroTitleHighlight}
            </span>{' '}
            {t.heroTitleSuffix}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-[#64748B] max-w-2xl leading-relaxed">
            {t.heroDesc}
          </p>
        </div>
      </div>
    </section>
  );
};
