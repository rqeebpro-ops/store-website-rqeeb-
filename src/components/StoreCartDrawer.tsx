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
  Check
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
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const totalYer = cart.reduce((acc, item) => acc + item.product.priceYer * item.quantity, 0);
  const totalUsd = cart.reduce((acc, item) => acc + item.product.priceUsd * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCopyMerchantPhone = () => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const walletObj = PAYMENT_WALLETS.find(w => w.id === selectedWallet);
    const walletLabel = isAr ? walletObj?.nameAr : walletObj?.nameEn;
    const orderNumber = `RQ-${Math.floor(1000 + Math.random() * 9000)}`;

    const itemsSummary = cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${isAr ? item.product.title : item.product.titleEn} (x${item.quantity}) - ${(
            item.product.priceYer * item.quantity
          ).toLocaleString()} ${isAr ? 'ر.ي' : 'YER'}`
      )
      .join('\n');

    // Persist order to Admin Dashboard storage
    addCustomerOrder({
      id: `ord-${Date.now()}`,
      clientName: customerName.trim() || (isAr ? 'عميل المتجر' : 'Store Customer'),
      clientPhone: customerPhone.trim() || phone,
      serviceTitle: `${isAr ? 'طلب متجر' : 'Store Order'} #${orderNumber} (${totalItems})`,
      urgency: 'normal',
      details: `${itemsSummary} | ${isAr ? 'الدفع:' : 'Wallet:'} ${walletLabel} | ${isAr ? 'العنوان:' : 'Address:'} ${customerAddress}`,
      date: new Date().toLocaleString(isAr ? 'ar-EG' : 'en-US'),
      status: 'pending'
    });

    const whatsappMsg = isAr
      ? `السلام عليكم مركز رقيب برو 🛒\nطلب شراء جديد رقم: #${orderNumber}\n\nالمنتجات:\n${itemsSummary}\n\nالإجمالي: ${totalYer.toLocaleString()} ر.ي ($${totalUsd})\nطريقة الدفع: ${walletLabel} (رقم الحساب: ${phone})\nالاسم: ${customerName}\nرقم التواصل: ${customerPhone}\nالعنوان: ${customerAddress}`
      : `Hello Rqeeb Pro Store 🛒\nNew Order: #${orderNumber}\n\nItems:\n${itemsSummary}\n\nTotal: ${totalYer.toLocaleString()} YER ($${totalUsd})\nPayment Wallet: ${walletLabel} (${phone})\nName: ${customerName}\nPhone: ${customerPhone}\nAddress: ${customerAddress}`;

    setOrderConfirmedId(orderNumber);
    const cleanPhone = phone.replace(/\D/g, '');
    const fullPhone = cleanPhone.startsWith('967') ? cleanPhone : `967${cleanPhone}`;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(whatsappMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-s border-blue-100">
        {/* Header */}
        <div className="p-5 border-b border-blue-100 flex items-center justify-between bg-[#F8FAFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {isAr ? 'سلة المشتريات والدفع' : 'Shopping Cart & Checkout'}
              </h3>
              <p className="text-xs text-slate-500 tabular-nums">
                {totalItems} {isAr ? 'منتجات في السلة' : 'items in bag'}
              </p>
            </div>
          </div>
          <button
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
                  {isAr ? `تم تأكيد الطلب #${orderConfirmedId}` : `Order #${orderConfirmedId} Confirmed`}
                </h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {isAr
                    ? 'تم حفظ طلبك وتوجيهك إلى واتساب لإتمام التحويل عبر المحفظة الإلكترونية وتأكيد التسليم.'
                    : 'Your order is saved and WhatsApp opened to finalize your wallet transfer and delivery.'}
                </p>
              </div>
              <button
                onClick={() => {
                  setOrderConfirmedId(null);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition cursor-pointer"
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
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {isAr
                  ? 'تصفح الهواتف والأدوات المدرسية والإكسسوارات وأضف ما تحتاجه إلى السلة.'
                  : 'Browse smartphones, tablets, accessories, and school supplies to add them to your cart.'}
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="space-y-3">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-blue-100 bg-[#F8FAFF]/60"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-white">
                      {product.imageSrc ? (
                        <img
                          src={product.imageSrc}
                          alt={isAr ? product.title : product.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : product.artworkKey ? (
                        <ProductCustomArtwork artworkKey={product.artworkKey} />
                      ) : null}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {isAr ? product.title : product.titleEn}
                      </h4>
                      <div className="text-xs font-semibold text-indigo-700 mt-1 tabular-nums">
                        {product.priceYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'} (${product.priceUsd})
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
                ))}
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
                    {isAr ? 'اختر المحفظة الإلكترونية للدفع:' : 'Select Payment Wallet:'}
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
                <div className="text-base font-black text-slate-900">
                  {totalYer.toLocaleString()} {isAr ? 'ر.ي' : 'YER'}
                </div>
                <div className="text-xs font-semibold text-indigo-700">
                  (USD ${totalUsd.toLocaleString()})
                </div>
              </div>
            </div>

            <button
              type="submit"
              form="store-checkout-form"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#2563EB] hover:from-[#4338CA] hover:to-[#1D4ED8] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isAr ? 'إتمام الشراء عبر واتساب والمحافظ' : 'Confirm Order via WhatsApp'}</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAr ? 'ضمان استبدال واسترجاع وفحص قبل التسليم' : 'Verified warranty & inspection before delivery'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
