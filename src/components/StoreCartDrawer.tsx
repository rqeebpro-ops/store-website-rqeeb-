import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Wallet,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Copy,
  Check,
  Wrench,
  Layers
} from 'lucide-react';
import { CartItem, Language } from '../types';
import { PAYMENT_WALLETS } from '../data/storeProductsData';
import { ProductCustomArtwork } from './ProductCustomArtwork';
import { addCustomerOrder } from '../utils/adminStorage';

interface StoreCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  lang: Language;
  phone: string;
}

export const StoreCartDrawer: React.FC<StoreCartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  lang,
  phone
}) => {
  const isAr = lang === 'ar';
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [selectedWallet, setSelectedWallet] = useState(PAYMENT_WALLETS[0].id);
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [confirmedWhatsappUrl, setConfirmedWhatsappUrl] = useState<string>('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const totalYer = cart.reduce((acc, item) => acc + (item.product.priceYer || 0) * item.quantity, 0);
  const totalUsd = cart.reduce((acc, item) => acc + (item.product.priceUsd || 0) * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const hasQuoteItems = cart.some((item) => (item.product.priceYer || 0) === 0);

  const handleCopyMerchantPhone = () => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const walletObj = PAYMENT_WALLETS.find((w) => w.id === selectedWallet);
    const walletLabel = isAr ? walletObj?.nameAr : walletObj?.nameEn;
    const orderNumber = `RQ-${Math.floor(1000 + Math.random() * 9000)}`;

    const itemsSummary = cart
      .map((item, idx) => {
        const title = isAr ? item.product.title : item.product.titleEn;
        const pricePart =
          (item.product.priceYer || 0) > 0
            ? `${(item.product.priceYer * item.quantity).toLocaleString()} ${isAr ? 'ر.ي' : 'YER'}`
            : isAr
            ? item.product.priceLabelAr || 'تسعير حسب الاتفاق'
            : item.product.priceLabelEn || 'Custom Quote';
        return `${idx + 1}. ${title} (x${item.quantity}) - ${pricePart}`;
      })
      .join('\n');

    addCustomerOrder({
      id: `ord-${Date.now()}`,
      clientName: customerName.trim() || (isAr ? 'عميل المتجر' : 'Store Customer'),
      clientPhone: customerPhone.trim() || phone,
      serviceTitle: `${isAr ? 'طلب سلة المشتريات والخدمات' : 'Cart Order'} #${orderNumber} (${totalItems})`,
      urgency: 'normal',
      details: `${itemsSummary} | ${isAr ? 'الدفع:' : 'Wallet:'} ${walletLabel} | ${isAr ? 'العنوان:' : 'Address:'} ${customerAddress}`,
      date: new Date().toLocaleString(isAr ? 'ar-EG' : 'en-US'),
      status: 'pending'
    });

    const totalLineAr =
      totalYer > 0
        ? `${totalYer.toLocaleString()} ر.ي ($${totalUsd})${hasQuoteItems ? ' + خدمات حسب التقييم' : ''}`
        : 'سيتم تحديد التكلفة بعد المراجعة والاتفاق';
    const totalLineEn =
      totalYer > 0
        ? `${totalYer.toLocaleString()} YER ($${totalUsd})${hasQuoteItems ? ' + custom quoted services' : ''}`
        : 'Custom quote upon review';

    const whatsappMsg = isAr
      ? `السلام عليكم متجر رقيب برو 🛒\nطلب شراء ومتابعة خدمات رقم: #${orderNumber}\n\nالمنتجات والخدمات المختارة:\n${itemsSummary}\n\nالإجمالي: ${totalLineAr}\nطريقة الدفع: ${walletLabel} (رقم الحساب: ${phone})\nالاسم: ${customerName}\nرقم التواصل: ${customerPhone}\nالمدينة / العنوان: ${customerAddress}`
      : `Hello Rqeeb Pro Store 🛒\nNew Cart Order: #${orderNumber}\n\nSelected Items & Services:\n${itemsSummary}\n\nTotal: ${totalLineEn}\nPayment Wallet: ${walletLabel} (${phone})\nName: ${customerName}\nPhone: ${customerPhone}\nAddress: ${customerAddress}`;

    const cleanPhone = phone.replace(/\D/g, '');
    const fullPhone = cleanPhone.startsWith('967') ? cleanPhone : `967${cleanPhone}`;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(whatsappMsg)}`;

    setConfirmedWhatsappUrl(url);
    setOrderConfirmedId(orderNumber);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={() => {
        setOrderConfirmedId(null);
        onClose();
      }}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-s border-blue-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-blue-100 flex items-center justify-between bg-[#F8FAFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {isAr ? 'سلة المنتجات والخدمات' : 'Cart & Service Checkout'}
              </h3>
              <p className="text-xs text-slate-500 tabular-nums">
                {totalItems} {isAr ? 'عناصر في السلة' : 'items in bag'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderConfirmedId(null);
              onClose();
            }}
            aria-label={isAr ? 'إغلاق السلة' : 'Close cart'}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {orderConfirmedId ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-emerald-950">
                  {isAr ? `تم تسجيل الطلب #${orderConfirmedId}` : `Order #${orderConfirmedId} Saved`}
                </h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {isAr
                    ? 'تم حفظ طلبك بنجاح! اضغط على الزر أدناه لمتابعة الشراء وإرسال تفاصيل السلة مباشرة إلى واتساب متجر رقيب برو.'
                    : 'Your order is saved! Click below to send your cart summary directly via WhatsApp and complete checkout.'}
                </p>
              </div>
              <a
                href={confirmedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-black shadow-md transition"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'متابعة الشراء عبر واتساب الآن' : 'Continue Purchase via WhatsApp'}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmedId(null);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-100 text-emerald-900 text-sm font-bold transition cursor-pointer"
              >
                {isAr ? 'العودة إلى المتجر' : 'Back to Store'}
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-slate-900">
                {isAr ? 'سلة المشتريات فارغة' : 'Your cart is empty'}
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                {isAr
                  ? 'أضف أي منتج أو خدمة برمجية أو قالب موقع أو متجر إلكتروني إلى السلة لمتابعة الشراء بسهولة.'
                  : 'Add any physical product, software service, or ready template to continue checkout seamlessly.'}
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="space-y-3">
                {cart.map(({ product, quantity }) => {
                  const isServiceOrTemplate =
                    product.itemType === 'service' || product.itemType === 'template';
                  const hasPrice = (product.priceYer || 0) > 0;

                  return (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 rounded-2xl border border-blue-100 bg-[#F8FAFF]/60"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-white flex items-center justify-center">
                        {product.imageSrc ? (
                          <img
                            src={product.imageSrc}
                            alt={isAr ? product.title : product.titleEn}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : product.artworkKey ? (
                          <ProductCustomArtwork artworkKey={product.artworkKey} />
                        ) : product.itemType === 'template' ? (
                          <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-blue-100 text-indigo-700 flex items-center justify-center">
                            <Layers className="w-7 h-7" />
                          </div>
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-sky-100 text-blue-700 flex items-center justify-center">
                            <Wrench className="w-7 h-7" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-bold text-blue-600 truncate">
                            {isAr ? product.categoryName : product.categoryNameEn}
                          </span>
                          {isServiceOrTemplate && (
                            <span className="text-[10px] font-bold text-emerald-700">
                              • {product.itemType === 'template' ? (isAr ? 'قالب' : 'Template') : isAr ? 'خدمة' : 'Service'}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {isAr ? product.title : product.titleEn}
                        </h4>
                        <div className="text-xs font-semibold text-indigo-700 mt-1 tabular-nums">
                          {hasPrice ? (
                            <>
                              {product.priceYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'} (${product.priceUsd})
                            </>
                          ) : (
                            <span>
                              {isAr
                                ? product.priceLabelAr || 'التسعير حسب الاتفاق والفحص'
                                : product.priceLabelEn || 'Custom Quote / Agreement'}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label="Decrease quantity"
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-slate-100 text-slate-700 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-slate-900 tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label="Increase quantity"
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-slate-100 text-slate-700 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label="Remove item"
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Electronic Wallet Notice */}
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                    <Wallet className="w-4 h-4 text-blue-600" />
                    <span>{isAr ? 'رقم حساب المحافظ المعتمد:' : 'Official Wallet Account:'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyMerchantPhone}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-blue-700 bg-white px-2.5 py-1 rounded-lg border border-blue-200 hover:bg-blue-50 cursor-pointer"
                  >
                    <span dir="ltr">{phone}</span>
                    {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {isAr
                    ? 'يدعم الدفع السريع عبر: جيب، جوالي، فلوسك، ون كاش، أو بنك الكريمي.'
                    : 'Supports fast transfer via Jeeb, Jawali, Floosak, OneCash, or Al-Kuraimi Bank.'}
                </p>
              </div>

              {/* Checkout Form */}
              <form id="store-checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? 'اختر المحفظة الإلكترونية أو وسيلة الدفع:' : 'Select Payment Method:'}
                  </label>
                  <select
                    value={selectedWallet}
                    onChange={(e) => setSelectedWallet(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    {PAYMENT_WALLETS.map((w) => (
                      <option key={w.id} value={w.id}>
                        {isAr ? w.nameAr : w.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? 'الاسم الكامل:' : 'Full Name:'}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isAr ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isAr ? 'رقم الهاتف:' : 'Phone Number:'}
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="77xxxxxxx"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isAr ? 'المدينة / العنوان:' : 'City / Address:'}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder={isAr ? 'مثال: صنعاء / تعز / عدن' : 'City & street'}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Submit */}
        {cart.length > 0 && !orderConfirmedId && (
          <div className="p-5 border-t border-blue-100 bg-[#F8FAFF] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">{isAr ? 'الإجمالي المستحق:' : 'Order Total:'}</span>
              <div className="text-end tabular-nums">
                {totalYer > 0 ? (
                  <>
                    <div className="text-base font-black text-slate-900">
                      {totalYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'}
                    </div>
                    <div className="text-xs font-semibold text-indigo-700">
                      (USD ${totalUsd.toLocaleString()}){hasQuoteItems ? (isAr ? ' + خدمات' : ' + services') : ''}
                    </div>
                  </>
                ) : (
                  <div className="text-xs font-black text-indigo-700">
                    {isAr ? 'تسعير مخصص عند تأكيد الطلب' : 'Custom quote upon confirmation'}
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              form="store-checkout-form"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#2563EB] hover:from-[#4338CA] hover:to-[#1D4ED8] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isAr ? 'متابعة الشراء وإتمام الطلب' : 'Continue Purchase & Checkout'}</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAr ? 'ضمان استبدال واسترجاع ومراجعة قبل التسليم' : 'Verified warranty & review before delivery'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
