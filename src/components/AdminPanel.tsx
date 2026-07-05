import React, { useState } from "react";
import { 
  Sparkles, AlertCircle, FileText, CheckCircle2, DollarSign, Clock, 
  MapPin, Check, Search, Shield, Users, Award, Lock, Trash2, PlusCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdminPanelProps {
  lang: "fa" | "en";
  triggerNotification: (msg: string) => void;
}

export default function AdminPanel({ lang, triggerNotification }: AdminPanelProps) {
  // Mock Platform Metrics
  const [commissionRate, setCommissionRate] = useState(5); // 5% default
  const [featuredPrice, setFeaturedPrice] = useState(450000); // 450k Toman

  // Coupons State
  const [coupons, setCoupons] = useState([
    { code: "MEMARINO1405", discount: 15, status: "فعال" },
    { code: "NOVID2026", discount: 20, status: "فعال" }
  ]);
  const [newCode, setNewCode] = useState("");
  const [newDiscount, setNewDiscount] = useState(10);

  // Verification Applications Queue
  const [verifications, setVerifications] = useState([
    { id: "ver-1", name: "مهندس پدرام ناصری", specialty: "محاسبات سازه و بتن فشرده", licenseNo: "90-ENG-7204", status: "در انتظار تایید" },
    { id: "ver-2", name: "دکتر مریم شایان", specialty: "معماری منظر و باغ‌سازی هیدروپونیک", licenseNo: "05-ENG-3199", status: "در انتظار تایید" }
  ]);

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode) return;

    const coupon = {
      code: newCode.toUpperCase(),
      discount: newDiscount,
      status: "فعال"
    };

    setCoupons([...coupons, coupon]);
    setNewCode("");
    triggerNotification(lang === "fa" ? `کد تخفیف ${coupon.code} با موفقیت صادر شد.` : `Coupon ${coupon.code} generated.`);
  };

  const handleApproveLicense = (id: string, name: string) => {
    setVerifications(verifications.filter(v => v.id !== id));
    triggerNotification(lang === "fa" ? `پروانه نظام مهندسی ${name} تایید شد و نشان 'معمار تایید شده' به رزومه ایشان الصاق گردید.` : `License approved for ${name}.`);
  };

  const handleDeleteCoupon = (code: string) => {
    setCoupons(coupons.filter(c => c.code !== code));
    triggerNotification(lang === "fa" ? "کد تخفیف با موفقیت ابطال شد." : "Coupon revoked.");
  };

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-right">
        <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 text-right space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">مجموع تراکنش‌های جاری پلتفرم (GMV):</span>
          <strong className="text-xl font-black text-slate-900 dark:text-slate-100 font-mono">۴۸۰,۰۰۰,۰۰۰ تومان</strong>
          <span className="text-[9px] text-emerald-500 block font-bold">↑ ۲۴٪ افزایش نسبت به ماه گذشته</span>
        </div>

        <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 text-right space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">مجموع کارمزدهای انباشته پلتفرم:</span>
          <strong className="text-xl font-black text-orange-600 dark:text-amber-400 font-mono">۳۳,۶۰۰,۰۰۰ تومان</strong>
          <span className="text-[9px] text-slate-400 block font-bold">بر اساس نرخ کمیسیون فعلی {commissionRate}٪</span>
        </div>

        <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 text-right space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">کل بودجه امانی واسط مسدود شده:</span>
          <strong className="text-xl font-black text-slate-900 dark:text-slate-100 font-mono">۲۲۰,۰۰۰,۰۰۰ تومان</strong>
          <span className="text-[9px] text-emerald-500 block font-bold">● تضمین شده تحت قرارداد آنلاین</span>
        </div>

        <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 text-right space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">معماران تایید شده کل کشور:</span>
          <strong className="text-xl font-black text-slate-900 dark:text-slate-100 font-mono">۱,۲۰۰ معمار</strong>
          <span className="text-[9px] text-slate-400 block font-bold">پوشش کامل کلان‌شهرهای ایران</span>
        </div>
      </div>

      {/* 2. Double-column operations panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Verification applications queue (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 space-y-4">
          <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Shield className="h-4.5 w-4.5 text-emerald-500" />
            صف بازبینی مدارک و پروانه‌های اشتغال متخصصین
          </h3>
          <p className="text-[10px] text-slate-400">معمارانی که جدیداً اقدام به بارگذاری رزومه و پروانه نظام مهندسی کرده‌اند. بررسی صلاحیت و نشان کیفیت:</p>

          {verifications.length === 0 ? (
            <div className="text-center py-12 text-slate-400 bg-white rounded-2xl">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-600 dark:text-stone-300">صف تایید پروانه‌ها خالی است!</p>
              <p className="text-[9px] text-slate-400">تمام درخواست‌های متخصصین قبلاً مورد بازبینی قرار گرفته است.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {verifications.map((v) => (
                <div key={v.id} className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 flex justify-between items-center text-xs">
                  <div className="space-y-1 text-right">
                    <strong className="text-xs font-black text-slate-800 dark:text-slate-100 block">{v.name}</strong>
                    <span className="text-[10px] text-slate-500 block">رشته: {v.specialty}</span>
                    <span className="text-[9px] text-slate-400 font-mono block">کد پروانه: {v.licenseNo}</span>
                  </div>

                  <button 
                    onClick={() => handleApproveLicense(v.id, v.name)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold"
                  >
                    تایید پروانه و انتشار
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Coupon and config panel (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Coupon Generator */}
          <div className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <PlusCircle className="h-4.5 w-4.5 text-orange-500" />
              صادرکننده کدهای تخفیف و تبلیغات (SaaS Coupons)
            </h3>

            <form onSubmit={handleAddCoupon} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">کد تخفیف جدید:</label>
                  <input 
                    type="text" 
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="مثال: NOVID30"
                    className="w-full border rounded-lg p-2 bg-slate-50 text-slate-800 font-bold text-center"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">درصد تخفیف (٪):</label>
                  <input 
                    type="number" 
                    min="5" 
                    max="90"
                    value={newDiscount}
                    onChange={(e) => setNewDiscount(Number(e.target.value))}
                    className="w-full border rounded-lg p-2 bg-slate-50 text-slate-800 font-bold text-center"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-slate-900 text-white rounded-lg font-black text-xs cursor-pointer"
              >
                تولید کد تخفیف فعال در سبدها
              </button>
            </form>

            {/* Coupons active list */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[9px] text-slate-400 block font-bold">کدهای فعال کمپین مارکتینگ:</span>
              {coupons.map((c) => (
                <div key={c.code} className="flex justify-between items-center p-2 rounded-lg bg-slate-50 dark:bg-stone-950 border text-[10px]">
                  <span className="font-mono font-black text-slate-800 dark:text-stone-200">{c.code} ({c.discount}٪)</span>
                  <button 
                    onClick={() => handleDeleteCoupon(c.code)}
                    className="text-red-500 font-bold hover:underline"
                  >
                    ابطال کد
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing settings coordinator */}
          <div className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4 text-xs">
            <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">تنظیمات پورسانت و کارمزد پلتفرم</h3>
            
            <div className="space-y-3 font-bold text-slate-600 dark:text-stone-300">
              <div>
                <label className="block mb-1">نرخ کارمزد کل سود از معاملات: {commissionRate}٪</label>
                <input 
                  type="range" 
                  min="2" 
                  max="15" 
                  value={commissionRate}
                  onChange={(e) => {
                    setCommissionRate(Number(e.target.value));
                    triggerNotification(`کارمزد کل پلتفرم به ${e.target.value}٪ تغییر یافت.`);
                  }}
                  className="w-full accent-orange-500" 
                />
              </div>

              <div>
                <label className="block mb-1">هزینه ماهانه حق اشتراک ویژه معماران: {(featuredPrice).toLocaleString("fa-IR")} تومان</label>
                <input 
                  type="range" 
                  min="100000" 
                  max="2000000" 
                  step="50000"
                  value={featuredPrice}
                  onChange={(e) => {
                    setFeaturedPrice(Number(e.target.value));
                    triggerNotification(`حق عضویت معماران به ${(Number(e.target.value)).toLocaleString("fa-IR")} تومان آپدیت شد.`);
                  }}
                  className="w-full accent-orange-500" 
                />
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
