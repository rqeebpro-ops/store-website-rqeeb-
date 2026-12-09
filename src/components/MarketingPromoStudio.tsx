import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Megaphone,
  Download,
  Copy,
  Check,
  Image as ImageIcon,
  Upload,
  Share2,
  Sparkles,
  Smartphone,
  Layers,
  ShoppingBag,
  Globe,
  Bookmark,
  Trash2,
  Send,
  RefreshCw,
  CheckCircle2,
  Monitor,
  Square,
  RectangleVertical,
  MessageSquare
} from 'lucide-react';
import { ApkItem, Language, ServiceItem } from '../types';
import { STORE_PRODUCTS_DATA } from '../data/storeProductsData';
import { WEBSITE_TEMPLATES } from './WebsiteTemplatesModal';
import { READY_TEMPLATES } from './EducationalPlatformsModal';
import { SOLUTION_TEMPLATES_DATA } from '../data/solutionTemplatesData';

interface MarketingPromoStudioProps {
  lang: Language;
  servicesList: ServiceItem[];
  apksList: ApkItem[];
  ownerPhone: string;
  onShowToast: (msg: string) => void;
}

type AdFormat = 'square' | 'story' | 'landscape';
type AdThemeId = 'navy_gold' | 'emerald_tech' | 'cyber_dark' | 'clean_retail';
type SocialPlatform = 'facebook_ig' | 'paid_ad' | 'whatsapp_tg' | 'x_twitter';
type SourceTab = 'services' | 'products' | 'templates' | 'apks';

interface SavedPromoCampaign {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  priceText: string;
  ctaText: string;
  format: AdFormat;
  theme: AdThemeId;
  platform: SocialPlatform;
  caption: string;
  imageSrc: string;
  createdAt: string;
}

const PROMO_STORAGE_KEY = 'raqeeb_promo_campaigns_v1';
const BRAND_LOGO_PATH = '/assets/aistudio/1796761209584_4d954da4.jpg';

const AD_FORMAT_SPECS: Record<
  AdFormat,
  { width: number; height: number; labelAr: string; labelEn: string; descAr: string }
> = {
  square: {
    width: 1080,
    height: 1080,
    labelAr: 'منشور مربع (1:1)',
    labelEn: 'Square Post (1:1)',
    descAr: 'إنستغرام وفيسبوك'
  },
  story: {
    width: 1080,
    height: 1920,
    labelAr: 'ستوري / ريلز (9:16)',
    labelEn: 'Story / Reels (9:16)',
    descAr: 'واتساب وتيك توك وسناب'
  },
  landscape: {
    width: 1200,
    height: 628,
    labelAr: 'بنر إعلان ممول (16:9)',
    labelEn: 'Sponsored Ad (16:9)',
    descAr: 'فيسبوك ومنصة X'
  }
};

const AD_THEMES: Record<
  AdThemeId,
  {
    nameAr: string;
    nameEn: string;
    bgTop: string;
    bgBottom: string;
    accent: string;
    accentText: string;
    textPrimary: string;
    textMuted: string;
    cardBg: string;
    cardBorder: string;
  }
> = {
  navy_gold: {
    nameAr: 'أزرق رقيب الملكي',
    nameEn: 'Royal Navy & Gold',
    bgTop: '#061538',
    bgBottom: '#13387D',
    accent: '#F59E0B',
    accentText: '#0F172A',
    textPrimary: '#FFFFFF',
    textMuted: '#BFDBFE',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(255, 255, 255, 0.20)'
  },
  emerald_tech: {
    nameAr: 'أخضر زمردي تجاري',
    nameEn: 'Emerald Commerce',
    bgTop: '#042F2E',
    bgBottom: '#065F46',
    accent: '#34D399',
    accentText: '#022C22',
    textPrimary: '#FFFFFF',
    textMuted: '#A7F3D0',
    cardBg: 'rgba(255, 255, 255, 0.09)',
    cardBorder: 'rgba(52, 211, 153, 0.35)'
  },
  cyber_dark: {
    nameAr: 'تقني داكن وسيان',
    nameEn: 'Cyber Dark & Cyan',
    bgTop: '#090D16',
    bgBottom: '#1E1B4B',
    accent: '#06B6D4',
    accentText: '#082F49',
    textPrimary: '#F8FAFC',
    textMuted: '#CBD5E1',
    cardBg: 'rgba(15, 23, 42, 0.72)',
    cardBorder: 'rgba(34, 211, 238, 0.35)'
  },
  clean_retail: {
    nameAr: 'أبيض متاجر نظيف',
    nameEn: 'Clean Light Retail',
    bgTop: '#F8FAFF',
    bgBottom: '#E0ECFF',
    accent: '#2563EB',
    accentText: '#FFFFFF',
    textPrimary: '#0F172A',
    textMuted: '#334155',
    cardBg: '#FFFFFF',
    cardBorder: 'rgba(37, 99, 235, 0.20)'
  }
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapArabicLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
      const testLine = `${currentLine} ${words[i]}`;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
        if (lines.length >= maxLines) break;
      }
    }
    if (lines.length < maxLines) {
      lines.push(currentLine);
    }
    if (lines.length >= maxLines) break;
  }

  return lines.slice(0, maxLines);
}

function buildSocialCaption(
  platform: SocialPlatform,
  title: string,
  subtitle: string,
  priceText: string,
  ctaText: string,
  phone: string
): string {
  const cleanTitle = title.trim() || 'خدمات ومنتجات متجر رقيب برو';
  const cleanSub = subtitle.trim();
  const cleanPrice = priceText.trim();
  const cleanCta = ctaText.trim() || 'اطلب الآن عبر واتساب';

  if (platform === 'paid_ad') {
    return [
      `🔥 ${cleanTitle}`,
      cleanSub ? `✅ ${cleanSub.replace(/\n+/g, '\n✅ ')}` : '',
      cleanPrice ? `💎 العرض: ${cleanPrice}` : '',
      `⚡ تنفيذ سريع وضمان معتمد 100% في اليمن`,
      `👇 ${cleanCta}:`,
      `📞 ${phone} | 785500075`,
      `🌐 www.rqeebpro.online`,
      `#رقيب_برو #عرض_خاص #حملة_إعلانية #اليمن #خدمات_تقنية #متجر_رقيب_برو`
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  if (platform === 'whatsapp_tg') {
    return [
      `🚀 *${cleanTitle}*`,
      cleanSub ? `📌 ${cleanSub.replace(/\n+/g, '\n📌 ')}` : '',
      cleanPrice ? `💰 *السعر / العرض:* ${cleanPrice}` : '',
      `✨ من *شركة ومتجر رقيب برو للبرمجة والتسويق الرقمي* — المركز التقني والتجاري الأول في اليمن.`,
      `📲 *${cleanCta}:* https://wa.me/967${phone}`,
      `📞 أرقام التواصل: ${phone} - 785500075`,
      `🌐 الموقع الرسمي: https://www.rqeebpro.online`
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  if (platform === 'x_twitter') {
    return [
      `✨ ${cleanTitle}`,
      cleanPrice ? `💎 ${cleanPrice}` : '',
      `اطلب الآن من متجر رقيب برو 👇`,
      `📞 ${phone} | 🌐 www.rqeebpro.online`,
      `#رقيب_برو #اليمن #برمجة #تسويق_رقمي`
    ]
      .filter(Boolean)
      .join('\n');
  }

  // facebook_ig default
  return [
    `📢 ${cleanTitle}`,
    cleanSub ? `\n✨ أبرز المزايا:\n• ${cleanSub.replace(/\n+/g, '\n• ')}` : '',
    cleanPrice ? `\n🏷️ ${cleanPrice}` : '',
    `\n🛡️ جودة عالية، تنفيذ احترافي، ودعم فني مستمر من شركة رقيب برو للبرمجة والتسويق الرقمي.`,
    `\n📲 ${cleanCta} الآن:`,
    `📞 اتصال وواتساب: ${phone} | 785500075`,
    `🌐 تصفح المتجر: https://www.rqeebpro.online`,
    `\n#رقيب_برو #RqeebPro #اليمن #صنعاء #عدن #تعز #برمجة #تصميم_مواقع #تسويق_رقمي #تطبيقات_أندرويد`
  ]
    .filter(Boolean)
    .join('\n');
}

export const MarketingPromoStudio: React.FC<MarketingPromoStudioProps> = ({
  lang,
  servicesList,
  apksList,
  ownerPhone,
  onShowToast
}) => {
  const isAr = lang === 'ar';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const [sourceTab, setSourceTab] = useState<SourceTab>('services');
  const [format, setFormat] = useState<AdFormat>('square');
  const [theme, setTheme] = useState<AdThemeId>('navy_gold');
  const [platform, setPlatform] = useState<SocialPlatform>('facebook_ig');

  const [adBadge, setAdBadge] = useState('حملة إعلانية ممولة • عرض حصري');
  const [adTitle, setAdTitle] = useState(
    servicesList[0]?.title || 'تصميم وبرمجة المتاجر الإلكترونية ومواقع الويب'
  );
  const [adSubtitle, setAdSubtitle] = useState(
    servicesList[0]?.shortDesc ||
      'تصميم عصري متكامل، لوحة تحكم للمالك، ربط الدفع والواتساب، وتهيئة كاملة لمحركات البحث.'
  );
  const [adPriceText, setAdPriceText] = useState('ضمان 100% + دعم فني متواصل');
  const [adCtaText, setAdCtaText] = useState('اطلب الآن عبر واتساب');
  const [adImageSrc, setAdImageSrc] = useState<string>(
    WEBSITE_TEMPLATES[0]?.previewImage || BRAND_LOGO_PATH
  );
  const [caption, setCaption] = useState<string>(() =>
    buildSocialCaption(
      'facebook_ig',
      servicesList[0]?.title || 'تصميم وبرمجة المتاجر الإلكترونية ومواقع الويب',
      servicesList[0]?.shortDesc ||
        'تصميم عصري متكامل، لوحة تحكم للمالك، ربط الدفع والواتساب، وتهيئة كاملة لمحركات البحث.',
      'ضمان 100% + دعم فني متواصل',
      'اطلب الآن عبر واتساب',
      ownerPhone
    )
  );
  const [copiedCaption, setCopiedCaption] = useState(false);

  const [savedCampaigns, setSavedCampaigns] = useState<SavedPromoCampaign[]>(() => {
    try {
      const raw = localStorage.getItem(PROMO_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(savedCampaigns));
    } catch {
      // ignore storage quota errors
    }
  }, [savedCampaigns]);

  const regenerateCaption = (
    nextPlatform = platform,
    nextTitle = adTitle,
    nextSub = adSubtitle,
    nextPrice = adPriceText,
    nextCta = adCtaText
  ) => {
    setCaption(
      buildSocialCaption(
        nextPlatform,
        nextTitle,
        nextSub,
        nextPrice,
        nextCta,
        ownerPhone
      )
    );
  };

  const handleSelectPreset = (
    title: string,
    subtitle: string,
    priceText: string,
    badge: string,
    imgSrc?: string
  ) => {
    setAdTitle(title);
    setAdSubtitle(subtitle);
    setAdPriceText(priceText);
    setAdBadge(badge);
    if (imgSrc) setAdImageSrc(imgSrc);
    regenerateCaption(platform, title, subtitle, priceText, adCtaText);
    onShowToast(isAr ? 'تم تجهيز تصميم الإعلان والمنشور بنجاح!' : 'Promo post loaded!');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const res = ev.target?.result as string;
      if (res) {
        setAdImageSrc(res);
        onShowToast(isAr ? 'تم رفع صورة الإعلان على اللوحة!' : 'Promo image uploaded!');
      }
    };
    reader.readAsDataURL(file);
  };

  const renderPosterCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const spec = AD_FORMAT_SPECS[format];
    const palette = AD_THEMES[theme];
    canvas.width = spec.width;
    canvas.height = spec.height;

    const loadImg = (src: string): Promise<HTMLImageElement | null> =>
      new Promise((resolve) => {
        if (!src) {
          resolve(null);
          return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    const [logoImg, featureImg] = await Promise.all([
      loadImg(BRAND_LOGO_PATH),
      loadImg(adImageSrc)
    ]);

    const W = spec.width;
    const H = spec.height;

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, palette.bgTop);
    bgGrad.addColorStop(1, palette.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative geometric glows
    ctx.save();
    ctx.globalAlpha = theme === 'clean_retail' ? 0.08 : 0.14;
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.arc(W * 0.88, H * 0.14, Math.min(W, H) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W * 0.1, H * 0.86, Math.min(W, H) * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pad = format === 'landscape' ? 48 : 64;
    ctx.direction = 'rtl';

    // 2. Top Brand Header Strip
    const logoSize = format === 'landscape' ? 68 : 82;
    const logoX = W - pad - logoSize;
    const logoY = pad;

    if (logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(logoX, logoY, logoSize, logoSize);
      ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
      ctx.restore();

      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(logoX + logoSize / 2, logoY + logoSize / 2, logoSize / 2 + 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = palette.textPrimary;
    ctx.font = `900 ${format === 'landscape' ? 30 : 36}px "Cairo", "Tajawal", sans-serif`;
    ctx.fillText('متجر رقيب برو', logoX - 22, logoY + 34);

    ctx.fillStyle = palette.textMuted;
    ctx.font = `700 ${format === 'landscape' ? 18 : 22}px "Cairo", "Tajawal", sans-serif`;
    ctx.fillText('المركز التقني والتجاري الأول في اليمن', logoX - 22, logoY + 68);

    // Campaign Pill Top-Left
    if (adBadge.trim()) {
      ctx.font = `800 ${format === 'landscape' ? 18 : 22}px "Cairo", "Tajawal", sans-serif`;
      const badgeMetrics = ctx.measureText(adBadge.trim());
      const pillW = Math.min(badgeMetrics.width + 48, W * 0.44);
      const pillH = format === 'landscape' ? 44 : 52;
      const pillX = pad;
      const pillY = logoY + (logoSize - pillH) / 2;

      ctx.fillStyle = palette.accent;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();

      ctx.fillStyle = palette.accentText;
      ctx.textAlign = 'center';
      ctx.fillText(
        adBadge.trim(),
        pillX + pillW / 2,
        pillY + pillH / 2 + (format === 'landscape' ? 7 : 8),
        pillW - 24
      );
    }

    // 3. Layout Image + Copy depending on Format
    const footerH = format === 'landscape' ? 88 : 112;
    const contentTop = logoY + logoSize + (format === 'landscape' ? 28 : 42);
    const contentBottom = H - pad - footerH - 24;
    const contentH = contentBottom - contentTop;

    const drawFramedImage = (ix: number, iy: number, iw: number, ih: number) => {
      ctx.save();
      ctx.fillStyle = palette.cardBg;
      drawRoundedRect(ctx, ix, iy, iw, ih, 28);
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 3;
      ctx.stroke();

      if (featureImg) {
        drawRoundedRect(ctx, ix + 8, iy + 8, iw - 16, ih - 16, 22);
        ctx.clip();
        const imgAspect = featureImg.width / featureImg.height;
        const boxAspect = (iw - 16) / (ih - 16);
        let dw = iw - 16;
        let dh = ih - 16;
        let dx = ix + 8;
        let dy = iy + 8;
        if (imgAspect > boxAspect) {
          dw = dh * imgAspect;
          dx = ix + 8 - (dw - (iw - 16)) / 2;
        } else {
          dh = dw / imgAspect;
          dy = iy + 8 - (dh - (ih - 16)) / 2;
        }
        ctx.drawImage(featureImg, dx, dy, dw, dh);
      }
      ctx.restore();
    };

    if (format === 'landscape') {
      // Two-column split: Image on Left, Text & CTA on Right
      const imgW = W * 0.43;
      drawFramedImage(pad, contentTop, imgW, contentH);

      const textX = W - pad;
      const textMaxW = W - pad * 2 - imgW - 36;
      let cursorY = contentTop + 42;

      ctx.textAlign = 'right';
      ctx.fillStyle = palette.textPrimary;
      ctx.font = '900 38px "Cairo", "Tajawal", sans-serif';
      const titleLines = wrapArabicLines(ctx, adTitle, textMaxW, 2);
      for (const line of titleLines) {
        ctx.fillText(line, textX, cursorY);
        cursorY += 48;
      }

      cursorY += 10;
      ctx.fillStyle = palette.textMuted;
      ctx.font = '600 22px "Cairo", "Tajawal", sans-serif';
      const subLines = wrapArabicLines(ctx, adSubtitle, textMaxW, 3);
      for (const line of subLines) {
        ctx.fillText(line, textX, cursorY);
        cursorY += 34;
      }

      // Price + CTA row at bottom-right
      const rowY = contentBottom - 62;
      if (adCtaText.trim()) {
        ctx.font = '900 22px "Cairo", "Tajawal", sans-serif';
        const ctaW = Math.min(ctx.measureText(adCtaText.trim()).width + 52, textMaxW * 0.55);
        const ctaX = textX - ctaW;
        ctx.fillStyle = '#22C55E';
        drawRoundedRect(ctx, ctaX, rowY, ctaW, 56, 16);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(adCtaText.trim(), ctaX + ctaW / 2, rowY + 36, ctaW - 20);

        if (adPriceText.trim()) {
          ctx.textAlign = 'right';
          ctx.fillStyle = palette.accent;
          ctx.font = '900 24px "Cairo", "Tajawal", sans-serif';
          ctx.fillText(adPriceText.trim(), ctaX - 20, rowY + 36, textMaxW - ctaW - 20);
        }
      }
    } else {
      // Vertical Stack (Square 1:1 or Story 9:16): Big Showcase Image + Copy Card
      const imgH = format === 'story' ? contentH * 0.52 : contentH * 0.46;
      drawFramedImage(pad, contentTop, W - pad * 2, imgH);

      const copyTop = contentTop + imgH + (format === 'story' ? 42 : 28);
      const copyH = contentBottom - copyTop;
      ctx.save();
      ctx.fillStyle = palette.cardBg;
      drawRoundedRect(ctx, pad, copyTop, W - pad * 2, copyH, 28);
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      const textPad = 36;
      const textX = W - pad - textPad;
      const textMaxW = W - pad * 2 - textPad * 2;
      let cursorY = copyTop + (format === 'story' ? 68 : 54);

      ctx.textAlign = 'right';
      ctx.fillStyle = palette.textPrimary;
      ctx.font = `900 ${format === 'story' ? 48 : 40}px "Cairo", "Tajawal", sans-serif`;
      const titleLines = wrapArabicLines(ctx, adTitle, textMaxW, 2);
      for (const line of titleLines) {
        ctx.fillText(line, textX, cursorY);
        cursorY += format === 'story' ? 62 : 52;
      }

      cursorY += format === 'story' ? 18 : 10;
      ctx.fillStyle = palette.textMuted;
      ctx.font = `600 ${format === 'story' ? 30 : 24}px "Cairo", "Tajawal", sans-serif`;
      const subLines = wrapArabicLines(
        ctx,
        adSubtitle,
        textMaxW,
        format === 'story' ? 5 : 3
      );
      for (const line of subLines) {
        ctx.fillText(line, textX, cursorY);
        cursorY += format === 'story' ? 44 : 36;
      }

      // Offer & CTA inside bottom of copy card
      const barH = format === 'story' ? 76 : 62;
      const barY = copyTop + copyH - barH - 26;

      if (adCtaText.trim()) {
        ctx.font = `900 ${format === 'story' ? 28 : 24}px "Cairo", "Tajawal", sans-serif`;
        const ctaW = Math.min(ctx.measureText(adCtaText.trim()).width + 64, textMaxW * 0.54);
        const ctaX = pad + textPad;
        ctx.fillStyle = '#22C55E';
        drawRoundedRect(ctx, ctaX, barY, ctaW, barH, 18);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(
          adCtaText.trim(),
          ctaX + ctaW / 2,
          barY + barH / 2 + (format === 'story' ? 10 : 8),
          ctaW - 24
        );

        if (adPriceText.trim()) {
          ctx.textAlign = 'right';
          ctx.fillStyle = palette.accent;
          ctx.font = `900 ${format === 'story' ? 32 : 26}px "Cairo", "Tajawal", sans-serif`;
          ctx.fillText(
            adPriceText.trim(),
            textX,
            barY + barH / 2 + (format === 'story' ? 10 : 9),
            textMaxW - ctaW - 24
          );
        }
      }
    }

    // 4. Bottom Contact & Domain Footer Bar
    const footerY = H - pad - footerH;
    ctx.save();
    ctx.fillStyle =
      theme === 'clean_retail' ? '#0A2351' : 'rgba(2, 6, 23, 0.55)';
    drawRoundedRect(ctx, pad, footerY, W - pad * 2, footerH, 22);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${format === 'landscape' ? 22 : 26}px "Cairo", "Tajawal", sans-serif`;
    ctx.fillText(
      `📞 تواصل معنا: ${ownerPhone}  |  785500075`,
      W - pad - 28,
      footerY + footerH / 2 + 8
    );

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FBBF24';
    ctx.font = `800 ${format === 'landscape' ? 22 : 26}px "Cairo", monospace`;
    ctx.fillText('www.rqeebpro.online', pad + 28, footerY + footerH / 2 + 8);
  }, [
    format,
    theme,
    adBadge,
    adTitle,
    adSubtitle,
    adPriceText,
    adCtaText,
    adImageSrc,
    ownerPhone
  ]);

  useEffect(() => {
    renderPosterCanvas();
  }, [renderPosterCanvas]);

  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `rqeeb-pro-ad-${format}-${Date.now()}.png`;
      a.click();
      onShowToast(isAr ? 'تم تحميل صورة الإعلان بجودة عالية PNG!' : 'Ad poster downloaded!');
    } catch {
      onShowToast(
        isAr
          ? 'تعذر تصدير الصورة الخارجية، اختر صورة من المتجر أو ارفع صورة من جهازك'
          : 'Could not export external image'
      );
    }
  };

  const handleNativeShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/png', 1.0)
        );
        if (blob) {
          const file = new File([blob], `rqeeb-ad-${format}.png`, {
            type: 'image/png'
          });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: adTitle,
              text: caption,
              files: [file]
            });
            onShowToast(isAr ? 'تمت مشاركة الإعلان والصورة!' : 'Promo shared!');
            return;
          }
        }
        await navigator.share({
          title: adTitle,
          text: caption,
          url: 'https://www.rqeebpro.online'
        });
        onShowToast(isAr ? 'تمت مشاركة المنشور بنجاح!' : 'Post shared!');
      } catch {
        // User cancelled share sheet
      }
    } else {
      navigator.clipboard.writeText(caption);
      onShowToast(
        isAr
          ? 'تم نسخ نص المنشور! قم بتحميل الصورة أعلاه ونشرها في منصاتك'
          : 'Caption copied! Download the poster above to publish.'
      );
    }
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
    onShowToast(isAr ? 'تم نسخ نص المنشور والهاشتاقات بنجاح!' : 'Caption & hashtags copied!');
  };

  const handleSaveCampaign = () => {
    const newItem: SavedPromoCampaign = {
      id: `promo-${Date.now()}`,
      title: adTitle.trim() || 'حملة إعلانية',
      badge: adBadge,
      subtitle: adSubtitle,
      priceText: adPriceText,
      ctaText: adCtaText,
      format,
      theme,
      platform,
      caption,
      imageSrc: adImageSrc.startsWith('data:') && adImageSrc.length > 250000 ? BRAND_LOGO_PATH : adImageSrc,
      createdAt: new Date().toLocaleString(isAr ? 'ar-EG' : 'en-US')
    };
    setSavedCampaigns((prev) => [newItem, ...prev.slice(0, 14)]);
    onShowToast(isAr ? 'تم حفظ الإعلان في أرشيف الحملات!' : 'Campaign saved to archive!');
  };

  const handleLoadCampaign = (item: SavedPromoCampaign) => {
    setAdTitle(item.title);
    setAdBadge(item.badge);
    setAdSubtitle(item.subtitle);
    setAdPriceText(item.priceText);
    setAdCtaText(item.ctaText);
    setFormat(item.format);
    setTheme(item.theme);
    setPlatform(item.platform);
    setCaption(item.caption);
    if (item.imageSrc) setAdImageSrc(item.imageSrc);
    onShowToast(isAr ? 'تم تحميل الحملة المحفوظة للتعديل والنشر!' : 'Loaded saved campaign!');
  };

  const handleDeleteCampaign = (id: string) => {
    setSavedCampaigns((prev) => prev.filter((c) => c.id !== id));
    onShowToast(isAr ? 'تم حذف الحملة من الأرشيف' : 'Campaign removed');
  };

  const builtInGalleryImages = [
    ...STORE_PRODUCTS_DATA.filter((p) => p.imageSrc).map((p) => ({
      label: p.title,
      src: p.imageSrc as string
    })),
    ...WEBSITE_TEMPLATES.map((t) => ({
      label: t.titleAr,
      src: t.previewImage
    })),
    ...READY_TEMPLATES.slice(0, 3).map((r) => ({
      label: r.titleAr,
      src: r.previewImage
    }))
  ];

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    'https://www.rqeebpro.online'
  )}&text=${encodeURIComponent(caption)}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    'https://www.rqeebpro.online'
  )}&quote=${encodeURIComponent(caption)}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    caption.slice(0, 260)
  )}`;

  return (
    <div className="space-y-6" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Studio Intro Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-cyan-950 border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'استوديو الترويج والحملات الإعلانية لمنصات التواصل'
                : 'Social Media Ad & Promotional Post Studio'}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              {isAr
                ? 'اختر أي خدمة أو منتج أو قالب من المتجر لتوليد صورة إعلانية عالية الدقة ومنشور احترافي جاهز للحملات الممولة والنشر المباشر.'
                : 'Pick any store service, product, or template to generate ad-ready PNG creatives and high-converting social captions.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSaveCampaign}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300 text-xs font-bold transition cursor-pointer"
          >
            <Bookmark className="w-4 h-4" />
            <span>{isAr ? 'حفظ الحملة بالأرشيف' : 'Save Campaign'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPoster}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-black shadow-lg transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'تحميل صورة الإعلان PNG' : 'Download PNG'}</span>
          </button>
        </div>
      </div>

      {/* Step 1: Quick Auto-Fill Picker from Store Items */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-black text-cyan-300">
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? '1. تعبئة سريعة من خدمات ومنتجات المتجر:' : '1. Quick Pick from Store Catalog:'}</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'services' as SourceTab, labelAr: `الخدمات (${servicesList.length})`, icon: Layers },
              { id: 'products' as SourceTab, labelAr: `المنتجات (${STORE_PRODUCTS_DATA.length})`, icon: ShoppingBag },
              { id: 'templates' as SourceTab, labelAr: 'القوالب والمنصات', icon: Globe },
              { id: 'apks' as SourceTab, labelAr: `تطبيقات APK (${apksList.length})`, icon: Smartphone }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSourceTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                    sourceTab === tab.id
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.labelAr}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {sourceTab === 'services' &&
            servicesList.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() =>
                  handleSelectPreset(
                    srv.title,
                    srv.shortDesc,
                    `${srv.guarantee} • ${srv.estimatedTime}`,
                    srv.badge || srv.categoryName
                  )
                }
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/60 text-start shrink-0 max-w-[230px] transition cursor-pointer"
              >
                <div className="text-[10px] font-bold text-cyan-400 truncate">{srv.categoryName}</div>
                <div className="text-xs font-bold text-white truncate">{srv.title}</div>
              </button>
            ))}

          {sourceTab === 'products' &&
            STORE_PRODUCTS_DATA.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() =>
                  handleSelectPreset(
                    prod.title,
                    prod.description,
                    `${prod.priceYer.toLocaleString()} ر.ي ($${prod.priceUsd})`,
                    prod.categoryName,
                    prod.imageSrc
                  )
                }
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/60 text-start shrink-0 max-w-[240px] flex items-center gap-2.5 transition cursor-pointer"
              >
                {prod.imageSrc && (
                  <img
                    src={prod.imageSrc}
                    alt={prod.title}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-lg object-cover shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-emerald-400 tabular-nums">
                    {prod.priceYer.toLocaleString()} ر.ي
                  </div>
                  <div className="text-xs font-bold text-white truncate">{prod.title}</div>
                </div>
              </button>
            ))}

          {sourceTab === 'templates' &&
            [
              ...WEBSITE_TEMPLATES.map((t) => ({
                id: t.id,
                title: t.titleAr,
                desc: t.descAr,
                cat: t.categoryAr,
                img: t.previewImage
              })),
              ...READY_TEMPLATES.map((r) => ({
                id: r.id,
                title: r.titleAr,
                desc: r.descAr,
                cat: r.categoryAr,
                img: r.previewImage
              })),
              ...SOLUTION_TEMPLATES_DATA.map((s) => ({
                id: s.id,
                title: s.titleAr,
                desc: s.descAr,
                cat: s.categoryAr,
                img: s.previewImage
              }))
            ].map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() =>
                  handleSelectPreset(
                    tpl.title,
                    tpl.desc,
                    'تخصيص كامل باسم مشروعك + لوحة تحكم',
                    tpl.cat,
                    tpl.img
                  )
                }
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/60 text-start shrink-0 max-w-[240px] flex items-center gap-2.5 transition cursor-pointer"
              >
                {tpl.img && (
                  <img
                    src={tpl.img}
                    alt={tpl.title}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-lg object-cover shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-indigo-400 truncate">{tpl.cat}</div>
                  <div className="text-xs font-bold text-white truncate">{tpl.title}</div>
                </div>
              </button>
            ))}

          {sourceTab === 'apks' &&
            apksList.map((apk) => (
              <button
                key={apk.id}
                type="button"
                onClick={() =>
                  handleSelectPreset(
                    apk.title,
                    apk.description,
                    `تحميل مجاني • ${apk.size} • إصدار ${apk.version}`,
                    apk.categoryName
                  )
                }
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/60 text-start shrink-0 max-w-[230px] transition cursor-pointer"
              >
                <div className="text-[10px] font-bold text-emerald-400 truncate">
                  {apk.categoryName} · {apk.size}
                </div>
                <div className="text-xs font-bold text-white truncate">{apk.title}</div>
              </button>
            ))}
        </div>
      </div>

      {/* Main Workspace: Left/Right Split (Controls & Caption | Live Ad Canvas Preview) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls & Social Caption Column */}
        <div className="lg:col-span-6 space-y-5">
          {/* Design & Text Form */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-4">
            <div className="text-xs font-black text-cyan-300">
              {isAr ? '2. تخصيص تصميم الصورة ومحتوى الإعلان:' : '2. Customize Visual Ad & Content:'}
            </div>

            {/* Format Selector */}
            <div className="grid grid-cols-3 gap-2">
              {(['square', 'story', 'landscape'] as AdFormat[]).map((fmt) => {
                const info = AD_FORMAT_SPECS[fmt];
                const Icon =
                  fmt === 'square' ? Square : fmt === 'story' ? RectangleVertical : Monitor;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                      format === fmt
                        ? 'bg-cyan-950/70 border-cyan-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                    <div className="text-[11px] font-bold">{isAr ? info.labelAr : info.labelEn}</div>
                    <div className="text-[10px] text-slate-400">{info.descAr}</div>
                  </button>
                );
              })}
            </div>

            {/* Visual Theme Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(AD_THEMES) as AdThemeId[]).map((tid) => {
                const th = AD_THEMES[tid];
                return (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => setTheme(tid)}
                    className={`p-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                      theme === tid
                        ? 'border-amber-400 bg-slate-800 text-white'
                        : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-white/20"
                      style={{
                        background: `linear-gradient(135deg, ${th.bgTop}, ${th.accent})`
                      }}
                    />
                    <span className="truncate text-[11px]">{isAr ? th.nameAr : th.nameEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Image Picker & Upload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">
                  {isAr ? 'صورة الإعلان / المنتج:' : 'Ad / Product Image:'}
                </label>
                <button
                  type="button"
                  onClick={() => uploadInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isAr ? 'رفع صورة من جهازك' : 'Upload Image'}</span>
                </button>
                <input
                  ref={uploadInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {builtInGalleryImages.map((imgItem, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAdImageSrc(imgItem.src)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                      adImageSrc === imgItem.src
                        ? 'border-cyan-400 scale-105'
                        : 'border-slate-800 opacity-75 hover:opacity-100'
                    }`}
                    title={imgItem.label}
                  >
                    <img
                      src={imgItem.src}
                      alt={imgItem.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Ad Text Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {isAr ? 'شارة الحملة (أعلى الإعلان)' : 'Campaign Badge'}
                </label>
                <input
                  type="text"
                  value={adBadge}
                  onChange={(e) => setAdBadge(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {isAr ? 'السعر أو عبارة العرض' : 'Offer / Price'}
                </label>
                <input
                  type="text"
                  value={adPriceText}
                  onChange={(e) => setAdPriceText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-300 font-bold focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {isAr ? 'عنوان الإعلان الرئيسي' : 'Main Ad Headline'}
              </label>
              <input
                type="text"
                value={adTitle}
                onChange={(e) => setAdTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {isAr ? 'الوصف والمزايا المختصرة' : 'Short Benefits / Details'}
              </label>
              <textarea
                rows={2}
                value={adSubtitle}
                onChange={(e) => setAdSubtitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {isAr ? 'زر الدعوة لاتخاذ إجراء (CTA)' : 'CTA Button Label'}
              </label>
              <input
                type="text"
                value={adCtaText}
                onChange={(e) => setAdCtaText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-bold focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Step 3: Social Post Text & Hashtags + Share Actions */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-black text-cyan-300">
                {isAr ? '3. نص المنشور والحملة الممولة والهاشتاقات:' : '3. Social Post Copy & Hashtags:'}
              </div>
              <button
                type="button"
                onClick={() => regenerateCaption()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{isAr ? 'تحديث النص تلقائياً' : 'Regenerate Text'}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'facebook_ig' as SocialPlatform, labelAr: 'فيسبوك وإنستغرام' },
                { id: 'paid_ad' as SocialPlatform, labelAr: 'إعلان ممول (Ads)' },
                { id: 'whatsapp_tg' as SocialPlatform, labelAr: 'واتساب وتيليجرام' },
                { id: 'x_twitter' as SocialPlatform, labelAr: 'منصة X' }
              ].map((pl) => (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => {
                    setPlatform(pl.id);
                    regenerateCaption(pl.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                    platform === pl.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {pl.labelAr}
                </button>
              ))}
            </div>

            <textarea
              rows={7}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-100 leading-relaxed focus:border-cyan-400 focus:outline-none"
            />

            {/* Direct Publish & Copy Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyCaption}
                className="py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copiedCaption ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCaption ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ المنشور' : 'Copy Post')}</span>
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{isAr ? 'مشاركة الصورة والنص' : 'Share All'}</span>
              </button>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-black flex items-center justify-center gap-1.5 transition"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'نشر بالواتساب' : 'WhatsApp'}</span>
              </a>

              <a
                href={telegramShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black flex items-center justify-center gap-1.5 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAr ? 'نشر بتيليجرام' : 'Telegram'}</span>
              </a>

              <a
                href={facebookShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-black flex items-center justify-center gap-1.5 transition"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{isAr ? 'نشر بفيسبوك' : 'Facebook'}</span>
              </a>

              <a
                href={twitterShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-black flex items-center justify-center gap-1.5 transition"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'نشر بمنصة X' : 'Post on X'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Live Poster Canvas Preview Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <ImageIcon className="w-4 h-4 text-amber-400" />
                <span>{isAr ? 'معاينة صورة الإعلان الجاهزة للنشر:' : 'Live Ad Creative Preview:'}</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 tabular-nums">
                {AD_FORMAT_SPECS[format].width} × {AD_FORMAT_SPECS[format].height} px
              </span>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-3 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[540px] w-auto h-auto rounded-xl shadow-2xl border border-slate-700/60"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPoster}
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs sm:text-sm font-black shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تنزيل صورة الإعلان الممول' : 'Download Ad Image'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveCampaign}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300 text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Bookmark className="w-4 h-4" />
                <span>{isAr ? 'حفظ الحملة في الأرشيف' : 'Save to Archive'}</span>
              </button>
            </div>
          </div>

          {/* Saved Campaigns Archive */}
          {savedCampaigns.length > 0 && (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-black text-amber-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `أرشيف الحملات والمنشورات المحفوظة (${savedCampaigns.length})`
                      : `Saved Promo Campaigns (${savedCampaigns.length})`}
                  </span>
                </div>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {savedCampaigns.map((camp) => (
                  <div
                    key={camp.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{camp.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {AD_FORMAT_SPECS[camp.format].labelAr} · {camp.createdAt}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadCampaign(camp)}
                        className="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold cursor-pointer"
                      >
                        {isAr ? 'فتح وتعديل' : 'Load'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCampaign(camp.id)}
                        className="p-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 cursor-pointer"
                        aria-label="Delete saved campaign"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
