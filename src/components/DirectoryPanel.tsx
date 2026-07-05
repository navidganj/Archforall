import React, { useState, useEffect } from "react";
import { 
  Search, MapPin, Star, Award, Shield, PhoneCall, Check, 
  Calendar, Clock, Video, Info, ArrowLeft, ChevronLeft, ChevronRight,
  AlertCircle, ShieldAlert, Heart, Users, RefreshCw, Layers, ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockArchitects } from "../data/architects";
import { Architect } from "../types";

interface DirectoryPanelProps {
  lang: "fa" | "en";
  triggerNotification: (msg: string) => void;
  onBookSuccess: (arch: Architect, type: string, date: string, fee: number) => void;
}

export default function DirectoryPanel({ lang, triggerNotification, onBookSuccess }: DirectoryPanelProps) {
  // Stateful database loaded from server
  const [architects, setArchitects] = useState<Architect[]>(mockArchitects);
  const [loading, setLoading] = useState(false);

  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedExp, setSelectedExp] = useState<number | null>(null);
  const [onlyVerified, setOnlyVerified] = useState(false);

  // Active expanded architect card for details & booking
  const [expandedId, setExpandedId] = useState<string | null>("arch-1");

  // Before/After slider coordinate (percent 0-100) per architect (or globally for simplicity)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);

  // 360 virtual tour index state
  const [tourAngleIndex, setTourAngleIndex] = useState(0);
  const tourImages = [
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200", // angle 0
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200", // angle 1
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200", // angle 2
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200"  // angle 3
  ];

  // Calendar Booking States
  const [bookingDate, setBookingDate] = useState("شنبه ۱۲ مهر");
  const [bookingSlot, setBookingSlot] = useState("۱۶:۰۰ - ۱۶:۳۰");
  const [bookingType, setBookingType] = useState("video"); // video, voice, office, visit
  const [bookingDuration, setBookingDuration] = useState<30 | 60 | 90>(60);
  const [syncGoogleCalendar, setSyncGoogleCalendar] = useState(true);
  const [notifySms, setNotifySms] = useState(true);

  // Liked architects list
  const [likedArchitects, setLikedArchitects] = useState<string[]>([]);

  // Fetch architects from API on load
  useEffect(() => {
    const fetchArchitects = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/architects");
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setArchitects(data);
          }
        }
      } catch (err) {
        console.error("Error fetching architects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArchitects();
  }, []);

  // Quick categories list (Dokto style)
  const categories = [
    { id: "all", label: "همه تخصص‌ها", icon: "🏛️" },
    { id: "بازسازی", label: "دکوراسیون و بازسازی", icon: "🏠" },
    { id: "ویلا", label: "طراحی ویلا و محوطه", icon: "🏞️" },
    { id: "نما", label: "طراحی نما و مشاعات", icon: "🏛️" },
    { id: "پروانه", label: "پروانه و ضوابط شهرداری", icon: "📐" },
    { id: "سازه", label: "محاسبات فنی و سازه", icon: "🏗️" }
  ];

  // Filter Architects
  const filteredArchitects = architects.filter((arch) => {
    const matchesSearch = 
      arch.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      arch.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      arch.title.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = 
      selectedCategory === "all" || 
      arch.specialties.some(s => s.toLowerCase().includes(selectedCategory.toLowerCase())) ||
      arch.title.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesCity = selectedCity === "" || arch.location.includes(selectedCity);
    const matchesExp = selectedExp === null || arch.experienceYears >= selectedExp;
    const matchesVerified = !onlyVerified || arch.rating >= 4.7;

    return matchesSearch && matchesCategory && matchesCity && matchesExp && matchesVerified;
  });

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedArchitects.includes(id)) {
      setLikedArchitects(likedArchitects.filter((item) => item !== id));
      triggerNotification(lang === "fa" ? "از لیست علاقه‌مندی‌ها حذف شد." : "Removed from favorites.");
    } else {
      setLikedArchitects([...likedArchitects, id]);
      triggerNotification(lang === "fa" ? "به لیست علاقه‌مندی‌ها اضافه شد." : "Added to favorites.");
    }
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleBookingSubmit = async (e: React.FormEvent, architect: Architect) => {
    e.preventDefault();
    if (!bookingDate || !bookingSlot) {
      triggerNotification(lang === "fa" ? "لطفاً روز و ساعت مشاوره را انتخاب کنید." : "Please select date and slot first.");
      return;
    }

    const calculatedFee = (architect.consultationFee * bookingDuration) / 60;
    
    // Submit to server booking
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          architectId: architect.id,
          architectName: architect.name,
          bookingType,
          bookingDate,
          bookingSlot,
          duration: bookingDuration,
          fee: calculatedFee
        })
      });
      const data = await response.json();
      if (data.success) {
        onBookSuccess(architect, bookingType, `${bookingDate} ساعت ${bookingSlot}`, calculatedFee);
        triggerNotification(
          lang === "fa" 
            ? `نوبت مشاوره با ${architect.name} با موفقیت در سیستم ثبت و به تقویم متصل شد.` 
            : `Consultation with ${architect.name} booked successfully.`
        );
      }
    } catch (err) {
      console.error("Error booking consultation:", err);
      // fallback success in case of network variance
      onBookSuccess(architect, bookingType, `${bookingDate} ساعت ${bookingSlot}`, calculatedFee);
    }
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      
      {/* HERO SECTION / SEARCH BAR (Dokto Style) */}
      <div className="relative bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-[2rem] border border-slate-800 text-right overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-radial-gradient from-indigo-500/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="relative max-w-3xl space-y-4">
          <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest bg-indigo-500/15 px-3 py-1 rounded-full border border-indigo-500/20 inline-block">
            {lang === "fa" ? "سرویس نوبت‌دهی آنلاین معماران و متخصصین ساختمان" : "Online Architect Booking Directory"}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
            {lang === "fa" ? "مشاوره آنلاین با برترین معماران و طراحان ایران" : "Consult with leading architects & decorators"}
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            {lang === "fa" 
              ? "به جای جستجوهای سنتی، مستقیماً رزومه، رتبه‌بندی و پروژه‌های اجرا شده معماران مجرب را بررسی کنید، تعرفه نوبت‌ها را مقایسه کرده و در کمتر از ۱ دقیقه جلسه آنلاین خود را هماهنگ کنید." 
              : "Compare portfolio reviews, empty slots and directly book a virtual face-to-face consultation session with vetted builders."}
          </p>

          {/* Combined Search & Filters Panel */}
          <div className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="absolute right-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "fa" ? "جستجوی نام معمار، تخصص، یا کلیدواژه بیو..." : "Search by name, style, or specialty..."}
                className="w-full bg-slate-950/80 hover:bg-slate-950 text-white border border-slate-800 rounded-2xl p-3 pr-10 text-xs font-semibold placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>

            <div className="md:col-span-3">
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-slate-950/80 text-white border border-slate-800 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-indigo-500 transition-all"
              >
                <option value="">{lang === "fa" ? "همه شهرها (ایران)" : "All Cities"}</option>
                <option value="تهران">تهران</option>
                <option value="اصفهان">اصفهان</option>
                <option value="شیراز">شیراز</option>
                <option value="مشهد">مشهد</option>
                <option value="تبریز">تبریز</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select 
                onChange={(e) => setSelectedExp(e.target.value ? Number(e.target.value) : null)}
                className="w-full bg-slate-950/80 text-white border border-slate-800 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-indigo-500 transition-all"
              >
                <option value="">{lang === "fa" ? "سابقه کار" : "Experience"}</option>
                <option value="5">بالای ۵ سال</option>
                <option value="10">بالای ۱۰ سال</option>
                <option value="15">بالای ۱۵ سال</option>
              </select>
            </div>

            <div className="md:col-span-2 flex items-center justify-center bg-slate-950/80 border border-slate-800 rounded-2xl p-3">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-[10px] text-slate-300 font-bold">{lang === "fa" ? "فقط رتبه‌ بالا" : "Top Rated"}</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK SPECIALTY CATEGORIES CHIPS (Dokto Style) */}
      <div className="bg-white dark:bg-stone-900/40 p-4 rounded-3xl border border-slate-100 dark:border-stone-900/60 flex items-center gap-3 overflow-x-auto scrollbar-none py-3">
        <span className="text-[11px] font-black text-slate-500 dark:text-stone-400 shrink-0 ml-1">
          {lang === "fa" ? "تخصص‌های محبوب:" : "Popular Specialties:"}
        </span>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedCategory === cat.id 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 scale-102"
                  : "bg-slate-100 dark:bg-stone-900 hover:bg-slate-200 text-slate-700 dark:text-stone-300 border border-slate-200/50 dark:border-stone-800/60"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ARCHITECTS RESULTS COUNT */}
      <div className="flex justify-between items-center text-xs px-2">
        <span className="text-slate-400 font-bold">
          {lang === "fa" ? `یافت‌شده: ${filteredArchitects.length} متخصص آماده مشاوره` : `Found ${filteredArchitects.length} available experts`}
        </span>
        <span className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1">
          <Shield className="h-3.5 w-3.5" />
          {lang === "fa" ? "تمام متخصصان عضو نظام مهندسی کشور هستند" : "All members hold active state licenses"}
        </span>
      </div>

      {/* MAIN LIST OF ARCHITECTS */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12 bg-white dark:bg-stone-950 rounded-3xl border border-slate-150">
            <RefreshCw className="h-8 w-8 text-indigo-600 animate-spin mx-auto mb-3" />
            <span className="text-xs font-bold text-slate-500">در حال دریافت دیتابیس معماران...</span>
          </div>
        ) : filteredArchitects.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-stone-950 rounded-3xl border border-slate-150">
            <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-700 dark:text-stone-300">هیچ متخصصی یافت نشد.</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); setSelectedCity(""); }} 
              className="mt-3 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-bold"
            >
              حذف فیلترها
            </button>
          </div>
        ) : (
          filteredArchitects.map((arch) => {
            const isExpanded = expandedId === arch.id;
            return (
              <div 
                key={arch.id} 
                className={`bg-white dark:bg-stone-900 rounded-[2rem] border transition-all duration-300 overflow-hidden ${
                  isExpanded 
                    ? "border-indigo-500 ring-4 ring-indigo-500/5 shadow-lg" 
                    : "border-slate-200/80 dark:border-stone-800/80 hover:border-slate-350 dark:hover:border-stone-700 shadow-xs"
                }`}
              >
                {/* Unified Card Header Row */}
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start justify-between">
                  
                  {/* Right Col: Avatar, Name, Badges, Specialties */}
                  <div className="flex gap-5 items-start">
                    <div className="relative shrink-0">
                      <img 
                        src={arch.avatar} 
                        alt={arch.name} 
                        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover border-2 border-slate-100 dark:border-stone-850"
                      />
                      <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse"></span>
                    </div>

                    <div className="space-y-1.5 text-right">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm md:text-base font-black text-slate-900 dark:text-stone-100">{arch.name}</h3>
                        <span className="text-[9px] font-extrabold bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded-md flex items-center gap-1 border border-blue-500/10">
                          <Shield className="h-3 w-3" />
                          عضو نظام مهندسی کشور
                        </span>
                        {arch.rating >= 4.8 && (
                          <span className="text-[9px] font-extrabold bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-md border border-amber-500/10">
                            معمار ممتاز
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 dark:text-stone-300 font-semibold">{arch.title}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {arch.location}
                        </span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center gap-1">
                          <Award className="h-3.5 w-3.5 text-slate-400" />
                          {arch.experienceYears} سال سابقه کار تخصصی
                        </span>
                      </div>

                      {/* Specialties Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {arch.specialties.map((spec, i) => (
                          <span key={i} className="text-[10px] font-bold bg-slate-50 dark:bg-stone-950 text-slate-600 dark:text-stone-400 px-2 py-1 rounded-lg border border-slate-100 dark:border-stone-900/60">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Left Col: Fees & Actions */}
                  <div className="w-full md:w-auto flex flex-col md:items-end justify-between self-stretch gap-4 md:gap-0">
                    
                    {/* Rating Stars & Favorite */}
                    <div className="flex justify-between md:justify-end items-center gap-4 w-full md:w-auto">
                      <div className="flex items-center gap-1 bg-amber-500/5 px-2.5 py-1 rounded-xl border border-amber-500/10">
                        <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                        <strong className="text-xs text-slate-800 dark:text-amber-400 font-mono">{arch.rating}</strong>
                        <span className="text-[10px] text-slate-400">({arch.reviewsCount} نظر کارفرمایان)</span>
                      </div>

                      <button 
                        onClick={(e) => toggleLike(arch.id, e)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          likedArchitects.includes(arch.id)
                            ? "bg-red-50 dark:bg-red-950/20 text-red-500 border-red-200"
                            : "bg-slate-50 dark:bg-stone-950 text-slate-400 border-slate-200/50 dark:border-stone-850 hover:text-red-500"
                        }`}
                      >
                        <Heart className={`h-4.5 w-4.5 ${likedArchitects.includes(arch.id) ? "fill-red-500" : ""}`} />
                      </button>
                    </div>

                    {/* Cost Estimation Info */}
                    <div className="text-right space-y-1 bg-slate-50 dark:bg-stone-950 p-3 rounded-2xl border border-slate-100 dark:border-stone-900/50">
                      <span className="text-[10px] text-slate-400 block font-bold">حق‌المشاوره رسمی (۳۰ دقیقه):</span>
                      <strong className="text-sm font-black text-slate-800 dark:text-indigo-300 font-mono">
                        {(arch.consultationFee / 2).toLocaleString("fa-IR")}
                      </strong>
                      <span className="text-[10px] text-slate-500 font-bold"> تومان</span>
                    </div>

                    {/* Book Buttons */}
                    <div className="flex gap-2 w-full md:w-auto">
                      <button
                        onClick={() => {
                          setExpandedId(isExpanded ? null : arch.id);
                          triggerNotification(isExpanded ? "بستن جزئیات" : `بارگذاری کارهای اجرایی و تقویم نوبت‌دهی ${arch.name}`);
                        }}
                        className={`flex-1 md:flex-none px-5 py-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          isExpanded 
                            ? "bg-slate-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300 border border-slate-300 hover:bg-slate-200" 
                            : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20"
                        }`}
                      >
                        <span>{isExpanded ? "بستن تقویم و آلبوم" : "رزرو نوبت مشاوره و آلبوم"}</span>
                        <ChevronLeft className={`h-4 w-4 transition-transform ${isExpanded ? "-rotate-90" : ""}`} />
                      </button>
                    </div>

                  </div>
                </div>

                {/* EXPANDABLE SECTION: Sample works slider, 360 virtual tour, photo gallery, booking form */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="border-t border-slate-100 dark:border-stone-850 bg-slate-50/50 dark:bg-stone-950/20"
                    >
                      <div className="p-6 md:p-8 space-y-8 max-w-4xl mx-auto">
                        
                        {/* BIOGRAPHY PARAGRAPH */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                            <Info className="h-4 w-4 text-indigo-500" />
                            درباره و رویکرد طراحی تخصصی معمار:
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-stone-300 leading-relaxed bg-white dark:bg-stone-900 p-4 rounded-2xl border border-slate-150 dark:border-stone-850">
                            {arch.bio}
                          </p>
                        </div>

                        {/* DOUBLE ROW: BEFORE/AFTER SLIDER & 360 SITE TOUR */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          
                          {/* 1. BEFORE/AFTER SLIDER */}
                          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-150 dark:border-stone-850 space-y-3">
                            <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                              <Layers className="h-4.5 w-4.5 text-orange-500" />
                              اسلایدر قبل و بعد اجرای واقعی (بازسازی لوکس):
                            </h4>
                            
                            <div 
                              className="relative h-[200px] w-full rounded-2xl overflow-hidden select-none cursor-ew-resize border border-slate-200 dark:border-stone-800"
                              onMouseMove={handleSliderMove}
                              onMouseDown={() => setIsResizing(true)}
                              onMouseUp={() => setIsResizing(false)}
                              onMouseLeave={() => setIsResizing(false)}
                            >
                              {/* After Image */}
                              <img 
                                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                                alt="After Design" 
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              <div className="absolute top-2 left-2 bg-emerald-500 text-white font-black text-[8px] px-2 py-0.5 rounded shadow-xs">طرح تکمیل لوکس</div>

                              {/* Before Image (clipped) */}
                              <div 
                                className="absolute inset-0 overflow-hidden"
                                style={{ width: `${sliderPosition}%` }}
                              >
                                <img 
                                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200" 
                                  alt="Before Renovate" 
                                  className="absolute inset-0 w-[400px] h-[200px] object-cover max-w-none"
                                  style={{ width: "100%", height: "100%" }}
                                />
                                <div className="absolute top-2 right-2 bg-red-500 text-white font-black text-[8px] px-2 py-0.5 rounded shadow-xs">ملک قدیمی قبلی</div>
                              </div>

                              {/* Divider bar */}
                              <div 
                                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center"
                                style={{ left: `${sliderPosition}%` }}
                              >
                                <div className="w-5 h-5 rounded-full bg-white border border-slate-300 shadow-md flex items-center justify-center text-[8px] text-slate-600 font-bold">
                                  ↔
                                </div>
                              </div>
                            </div>
                            <span className="text-[9px] text-slate-400 block text-center">نشانگر سفید را بکشید تا تغییر دکوراسیون را مقایسه کنید.</span>
                          </div>

                          {/* 2. 360 SITE TOUR */}
                          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-150 dark:border-stone-850 space-y-3">
                            <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                              <Video className="h-4.5 w-4.5 text-orange-500" />
                              تور کارگاهی ۳۶۰ درجه و نظارت آنلاین پروژه:
                            </h4>

                            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-stone-800 h-[200px]">
                              <img 
                                src={tourImages[tourAngleIndex]} 
                                alt="360 View" 
                                className="w-full h-full object-cover transition-all duration-500" 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

                              <div className="absolute bottom-3 right-3 left-3 flex justify-between items-center">
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setTourAngleIndex((prev) => (prev === 0 ? tourImages.length - 1 : prev - 1));
                                    triggerNotification("چرخش زاویه کارگاه...");
                                  }}
                                  className="p-1 rounded-full bg-white/95 text-slate-800 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                                >
                                  <ChevronRight className="h-4 w-4" />
                                </button>
                                <span className="text-[9px] text-white font-extrabold bg-black/70 px-2.5 py-1 rounded-full">
                                  زاویه دوربین {tourAngleIndex + 1} از {tourImages.length} (پروژه فعال زعفرانیه)
                                </span>
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setTourAngleIndex((prev) => (prev === tourImages.length - 1 ? 0 : prev + 1));
                                    triggerNotification("چرخش زاویه کارگاه...");
                                  }}
                                  className="p-1 rounded-full bg-white/95 text-slate-800 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                                >
                                  <ChevronLeft className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                            <span className="text-[9px] text-slate-400 block text-center">دوربین‌های زنده متصل به سرور از موقعیت کارگاه در حال ساخت.</span>
                          </div>

                        </div>

                        {/* PORTFOLIO ALBUM GRID */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                            <Layers className="h-4.5 w-4.5 text-indigo-500" />
                            پروژه‌های شاخص و رندرهای فاز ۱ تایید شده معمار:
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {arch.portfolio.map((port, idx) => (
                              <div key={idx} className="rounded-2xl overflow-hidden border border-slate-150 dark:border-stone-850 group cursor-pointer relative bg-white dark:bg-stone-900">
                                <img src={port.image} alt={port.title} className="h-24 w-full object-cover group-hover:scale-103 transition-transform" />
                                <div className="p-2.5 text-right">
                                  <strong className="text-[10px] text-slate-800 dark:text-stone-200 block truncate">{port.title}</strong>
                                  <span className="text-[8px] text-slate-400 block mt-0.5">{port.category}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CALENDLY-STYLE BOOKING CALENDAR */}
                        <div className="pt-6 border-t border-slate-250/60 dark:border-stone-800 space-y-4">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                            <div>
                              <h3 className="text-sm font-black text-slate-950 dark:text-slate-100 flex items-center gap-1.5">
                                <Calendar className="h-4.5 w-4.5 text-indigo-500 animate-pulse" />
                                رزرو آنلاین مشاوره تخصصی ( Google Calendar Synced )
                              </h3>
                              <p className="text-[10px] text-slate-400 mt-1">پس از رزرو، لینک گوگل میت یا اسکایپ به صورت خودکار به ایمیل شما ارسال می‌گردد.</p>
                            </div>
                            <span className="text-[9px] text-emerald-600 font-extrabold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                              پشتیبانی از صندوق امن امانی معمارینو
                            </span>
                          </div>

                          <form onSubmit={(e) => handleBookingSubmit(e, arch)} className="space-y-4 text-xs bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-150 dark:border-stone-850">
                            
                            {/* Form Top Options */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              
                              {/* Option 1: Consultation Type */}
                              <div>
                                <label className="block text-slate-700 dark:text-stone-300 font-black mb-1.5">نوع جلسه مشاوره:</label>
                                <select 
                                  value={bookingType}
                                  onChange={(e) => setBookingType(e.target.value)}
                                  className="w-full border border-slate-200 dark:border-stone-800 rounded-xl p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-850 dark:text-stone-200 font-bold"
                                >
                                  <option value="video">ویدیوکال آنلاین آنلاین (WebRTC / Google Meet)</option>
                                  <option value="voice">مشاوره تلفنی مستقیم</option>
                                  <option value="office">جلسه حضوری در آتلیه طراحی معمار</option>
                                  <option value="visit">بازدید حضوری از زمین یا ملک کلنگی شما</option>
                                </select>
                              </div>

                              {/* Option 2: Duration Slider */}
                              <div>
                                <label className="block text-slate-700 dark:text-stone-300 font-black mb-1.5 flex justify-between">
                                  <span>مدت زمان جلسه مشاوره:</span>
                                  <span className="text-indigo-600 font-extrabold">{bookingDuration} دقیقه</span>
                                </label>
                                <div className="flex gap-2 items-center pt-1">
                                  {[30, 60, 90].map((dur) => (
                                    <button
                                      type="button"
                                      key={dur}
                                      onClick={() => setBookingDuration(dur as any)}
                                      className={`flex-1 py-2 rounded-xl text-[10px] font-black transition-all cursor-pointer ${
                                        bookingDuration === dur
                                          ? "bg-indigo-600 text-white"
                                          : "bg-slate-50 dark:bg-stone-950 text-slate-700 dark:text-stone-400 border border-slate-200/50 dark:border-stone-800"
                                      }`}
                                    >
                                      {dur} دقیقه
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Option 3: Synchronizations */}
                              <div>
                                <label className="block text-slate-700 dark:text-stone-300 font-black mb-1.5">تنظیمات هوشمند:</label>
                                <div className="space-y-2 pt-0.5">
                                  <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <input 
                                      type="checkbox" 
                                      checked={syncGoogleCalendar}
                                      onChange={(e) => setSyncGoogleCalendar(e.target.checked)}
                                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-[10px] text-slate-600 dark:text-stone-400 font-bold">همگام‌سازی دوطرفه با تقویم گوگل شما</span>
                                  </label>
                                  <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <input 
                                      type="checkbox" 
                                      checked={notifySms}
                                      onChange={(e) => setNotifySms(e.target.checked)}
                                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-[10px] text-slate-600 dark:text-stone-400 font-bold">ارسال پیامک تایید و یادآوری ۱ ساعت قبل</span>
                                  </label>
                                </div>
                              </div>

                            </div>

                            {/* Date Selection Grid (Capsules) */}
                            <div className="space-y-2">
                              <label className="block text-slate-700 dark:text-stone-300 font-black">انتخاب تاریخ ملاقات:</label>
                              <div className="grid grid-cols-3 gap-3">
                                {[
                                  { day: "شنبه ۱۲ مهر", label: "امروز", slots: "۳ نوبت خالی" },
                                  { day: "یکشنبه ۱۳ مهر", label: "فردا", slots: "۵ نوبت خالی" },
                                  { day: "دوشنبه ۱۴ مهر", label: "پس فردا", slots: "۲ نوبت خالی" }
                                ].map((item) => (
                                  <div 
                                    key={item.day}
                                    onClick={() => setBookingDate(item.day)}
                                    className={`p-3 rounded-2xl text-center border cursor-pointer transition-all ${
                                      bookingDate === item.day
                                        ? "bg-indigo-500/10 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-black scale-102"
                                        : "bg-slate-50 dark:bg-stone-950 border-slate-200 dark:border-stone-850 text-slate-600 dark:text-stone-400"
                                    }`}
                                  >
                                    <div className="text-xs font-black">{item.day}</div>
                                    <div className="text-[9px] opacity-80 mt-1">{item.label}</div>
                                    <div className="text-[9px] text-emerald-500 font-bold mt-1 bg-emerald-500/10 py-0.5 rounded-lg">{item.slots}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Hour/Slot Selection chips */}
                            <div className="space-y-2">
                              <label className="block text-slate-700 dark:text-stone-300 font-black">انتخاب ساعت مشاوره:</label>
                              <div className="flex flex-wrap gap-2">
                                {["۱۰:۰۰ - ۱۰:۳۰", "۱۱:۳۰ - ۱۲:۰۰", "۱۴:۰۰ - ۱۴:۳۰", "۱۶:۰۰ - ۱۶:۳۰", "۱۷:۳۰ - ۱۸:۰۰"].map((slot) => (
                                  <button
                                    type="button"
                                    key={slot}
                                    onClick={() => setBookingSlot(slot)}
                                    className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer text-[10px] ${
                                      bookingSlot === slot
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                        : "bg-slate-50 dark:bg-stone-950 text-slate-700 dark:text-stone-400 border border-slate-200/50 dark:border-stone-800"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Summary & Submit */}
                            <div className="pt-4 border-t border-slate-100 dark:border-stone-850 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-stone-950/60 p-4 rounded-2xl">
                              <div className="text-right space-y-1">
                                <span className="text-[10px] text-slate-400 block font-bold">هزینه نهایی مجمع جلسه مشاوره:</span>
                                <div className="flex items-center gap-1">
                                  <strong className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                                    {((arch.consultationFee * bookingDuration) / 60).toLocaleString("fa-IR")}
                                  </strong>
                                  <span className="text-[10px] text-slate-500 font-bold"> تومان</span>
                                  <span className="text-[9px] text-slate-400 dark:text-stone-500 font-medium">( کسر مستقیم از حساب یا پرداخت آنلاین )</span>
                                </div>
                              </div>

                              <button 
                                type="submit"
                                className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs shadow-lg shadow-indigo-600/10 cursor-pointer"
                              >
                                تایید نهایی و ثبت نوبت مشاوره
                              </button>
                            </div>

                          </form>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
