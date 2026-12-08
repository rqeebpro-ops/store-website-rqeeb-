import React from 'react';
import { Gamepad2, ShieldCheck, ScanSearch, Car, Calculator, Backpack, Shirt } from 'lucide-react';

interface ProductArtworkProps {
  artworkKey: 'school_kit' | 'usb_backpack' | 'rqeeb_hoodie';
}

export const ProductCustomArtwork: React.FC<ProductArtworkProps> = ({ artworkKey }) => {
  if (artworkKey === 'school_kit') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#E0F2FE] flex items-center justify-center relative overflow-hidden p-6">
        <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-blue-200/40 rounded-full blur-xl" />
        <div className="absolute -top-8 -left-8 w-32 h-32 bg-amber-200/30 rounded-full blur-xl" />
        <div className="relative flex items-center gap-4">
          {/* Scientific Calculator Card */}
          <div className="w-24 h-32 rounded-xl bg-slate-800 border-2 border-slate-700 shadow-lg p-2.5 flex flex-col justify-between transform -rotate-3">
            <div className="h-7 rounded bg-emerald-100/90 border border-emerald-300 flex items-center justify-end px-1.5 font-mono text-[10px] font-bold text-slate-800">
              sin(90)=1
            </div>
            <div className="grid grid-cols-4 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-3 rounded-[2px] ${i === 11 ? 'bg-blue-500' : i < 4 ? 'bg-slate-600' : 'bg-slate-500'}`}
                />
              ))}
            </div>
          </div>
          {/* Geometry & Pens Badge */}
          <div className="flex flex-col gap-2 transform rotate-3">
            <div className="w-20 h-20 rounded-2xl bg-white border border-blue-200 shadow-md flex items-center justify-center text-blue-600">
              <Calculator className="w-10 h-10" />
            </div>
            <div className="flex gap-1.5 justify-center">
              <span className="w-4 h-10 rounded-t-full bg-amber-400 shadow-xs" />
              <span className="w-4 h-10 rounded-t-full bg-blue-500 shadow-xs" />
              <span className="w-4 h-10 rounded-t-full bg-emerald-400 shadow-xs" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (artworkKey === 'usb_backpack') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] flex items-center justify-center relative overflow-hidden p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_60%)]" />
        <div className="relative flex flex-col items-center">
          <div className="w-32 h-36 rounded-3xl bg-gradient-to-b from-[#1E293B] to-[#0F172A] border border-slate-700 shadow-xl flex flex-col items-center justify-center relative">
            <Backpack className="w-16 h-16 text-slate-200 stroke-[1.5]" />
            <div className="mt-2 px-2.5 py-0.5 rounded bg-blue-500/20 border border-blue-400/40 text-[10px] font-mono font-bold text-blue-300">
              USB 3.0 + WATERPROOF
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E2E8F0] flex items-center justify-center relative overflow-hidden p-6">
      <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-indigo-200/40 rounded-full blur-xl" />
      <div className="relative flex items-center justify-center">
        <div className="w-36 h-36 rounded-3xl bg-gradient-to-br from-[#0A2351] to-[#1E3A8A] border border-blue-900 shadow-xl flex flex-col items-center justify-center text-white relative">
          <Shirt className="w-16 h-16 text-blue-100 stroke-[1.5]" />
          <div className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-white text-[#0A2351] font-black text-sm flex items-center justify-center shadow">
            R
          </div>
          <span className="mt-1.5 text-[10px] font-bold tracking-wider text-amber-300">
            100% COTTON EDITION
          </span>
        </div>
      </div>
    </div>
  );
};

interface ApkSvgIconProps {
  iconValue: string;
  alt: string;
  className?: string;
}

export const ApkIconRenderer: React.FC<ApkSvgIconProps> = ({ iconValue, alt, className = 'w-14 h-14' }) => {
  if (iconValue === 'svg:racing') {
    return (
      <div className={`${className} rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-sm shrink-0`}>
        <Car className="w-7 h-7" />
      </div>
    );
  }
  if (iconValue === 'svg:gamepad') {
    return (
      <div className={`${className} rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-600 flex items-center justify-center text-white shadow-sm shrink-0`}>
        <Gamepad2 className="w-7 h-7" />
      </div>
    );
  }
  if (iconValue === 'svg:shield') {
    return (
      <div className={`${className} rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-sm shrink-0`}>
        <ShieldCheck className="w-7 h-7" />
      </div>
    );
  }
  if (iconValue === 'svg:scanner') {
    return (
      <div className={`${className} rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm shrink-0`}>
        <ScanSearch className="w-7 h-7" />
      </div>
    );
  }

  return (
    <img
      src={iconValue}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} rounded-2xl object-cover border border-blue-100 bg-blue-50 shadow-xs shrink-0`}
    />
  );
};
