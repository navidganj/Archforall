import React, { useState } from "react";
import { 
  Sparkles, Calculator, Upload, X, Shield, RefreshCw, 
  Sun, Moon, AlertCircle, FileText, Send, Info, CheckCircle2 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AIPanelProps {
  lang: "fa" | "en";
  theme: "light" | "dark";
  triggerNotification: (msg: string) => void;
  renderMarkdown: (text: string) => React.ReactNode;
}

export default function AIPanel({ lang, theme, triggerNotification, renderMarkdown }: AIPanelProps) {
  const [aiMode, setAiMode] = useState<"estimate" | "design" | "color" | "lighting">("estimate");

  // State for Cost Estimator
  const [estType, setEstType] = useState("بازسازی مسکونی");
  const [estArea, setEstArea] = useState(120);
  const [estCity, setEstCity] = useState("تهران");
  const [estQuality, setEstQuality] = useState("متوسط");
  const [estYear, setEstYear] = useState(1390);
  const [estDetails, setEstDetails] = useState("");
  const [estLoading, setEstLoading] = useState(false);
  const [estResult, setEstResult] = useState<string | null>(null);

  // State for AI Design Studio
  const [designType, setDesignType] = useState("طراحی داخلی سالن پذیرایی");
  const [designArea, setDesignArea] = useState(80);
  const [designStyle, setDesignStyle] = useState("مدرن");
  const [designCity, setDesignCity] = useState("تهران");
  const [designDesc, setDesignDesc] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [designLoading, setDesignLoading] = useState(false);
  const [designResult, setDesignResult] = useState<string | null>(null);
  const [activeConcept, setActiveConcept] = useState<number>(0);

  // State for Interactive Color swatch
  const [selectedPalette, setSelectedPalette] = useState("turquoise");
  const palettes = {
    turquoise: {
      name: "فیروزه ایرانی (Turquoise Heritage)",
      colors: ["#00A896", "#028090", "#F0F3F4", "#114B5F", "#E9C46A"],
      description: "تلفیقی سنتی و اشرافی از لاجوردی کویری و ماسه طلایی برای لابی و سالن پذیرایی."
    },
    desert: {
      name: "شن‌های کویر (Warm Desert)",
      colors: ["#DDA15E", "#BC6C25", "#FEFAE0", "#283618", "#606C38"],
      description: "گرما و خلوص دشت‌های ایران، ایده‌آل برای اتاق خواب و کتابخانه معمارانه."
    },
    nordic: {
      name: "زمستان نوردیک (Nordic Winter)",
      colors: ["#E3F2FD", "#90CAF9", "#FFFFFF", "#1E293B", "#64748B"],
      description: "فضایی سرد، مدرن و بسیار وسیع که نور طبیعی را حداکثر بازتاب می‌دهد."
    },
    charcoal: {
      name: "لوکس ذغالی (Charcoal Chic)",
      colors: ["#1A1A1A", "#333333", "#E0A96D", "#D4AF37", "#FFFFFF"],
      description: "تم سوپرلوکس و گران‌قیمت با اکسنت‌های طلایی و صفحات بتن تیره."
    }
  };

  // State for Lighting simulator
  const [lightingTemp, setLightingTemp] = useState<"day" | "evening" | "neon">("day");

  // State for Energy audit
  const [windowArea, setWindowArea] = useState(25);
  const [insulation, setInsulation] = useState("high");

  // Handlers
  const handleEstimateCost = async (e: React.FormEvent) => {
    e.preventDefault();
    setEstLoading(true);
    setEstResult(null);

    try {
      const response = await fetch("/api/gemini/cost-estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: estType,
          area: estArea,
          city: estCity,
          quality: estQuality,
          constructionYear: estYear,
          details: estDetails,
          buildingType: "مسکونی"
        })
      });

      const data = await response.json();
      if (data.estimate) {
        setEstResult(data.estimate);
        triggerNotification(lang === "fa" ? "برآورد قیمت هوشمند با موفقیت تولید شد" : "Smart cost estimation successfully generated.");
      } else {
        throw new Error(data.error || "خطا در برآورد");
      }
    } catch (err: any) {
      console.error(err);
      setEstResult(`### خطا در ارتباط با سرور هوش مصنوعی\n\nمتاسفانه برآورد قیمت در این لحظه با خطا مواجه شد. لطفاً اتصال اینترنت خود را چک کرده و مجدداً تلاش کنید.\n\nجزئیات خطا: ${err.message}`);
    } finally {
      setEstLoading(false);
    }
  };

  const handleDesignFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setDesignLoading(true);
    setDesignResult(null);

    try {
      let base64Image = null;
      if (uploadedImage) {
        base64Image = uploadedImage.split(",")[1]; // extract base64 data
      }

      const response = await fetch("/api/gemini/design-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: designType,
          area: designArea,
          city: designCity,
          style: designStyle,
          description: designDesc,
          image: base64Image,
          mimeType: uploadedImage ? "image/jpeg" : undefined
        })
      });

      const data = await response.json();
      if (data.feedback) {
        setDesignResult(data.feedback);
        triggerNotification(lang === "fa" ? "طراحی کانسپت با هوش مصنوعی آماده شد" : "AI design concept successfully generated.");
      } else {
        throw new Error(data.error || "خطا در دریافت پاسخ");
      }
    } catch (err: any) {
      console.error(err);
      setDesignResult(`### خطا در استودیوی طراحی هوشمند\n\nامکان تولید کانسپت آنلاین در این لحظه میسر نیست.\n\nخطا: ${err.message}`);
    } finally {
      setDesignLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        triggerNotification(lang === "fa" ? "عکس با موفقیت آپلود شد" : "Image successfully uploaded.");
      };
      reader.readAsDataURL(file);
    }
  };

  // Mock room preview image based on style and lighting
  const getRoomPreviewUrl = () => {
    let base = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"; // modern kitchen/room
    if (designStyle === "کلاسیک رومی") {
      base = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c";
    } else if (designStyle === "سنتی تلفیقی ایرانی") {
      base = "https://images.unsplash.com/photo-1513694203232-719a280e022f";
    } else if (designStyle === "نئوکلاسیک") {
      base = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6";
    }
    return `${base}?auto=format&fit=crop&q=80&w=1200`;
  };

  // Energy Calculation Score
  const calculateEnergyScore = () => {
    let score = 75;
    if (windowArea > 40) score -= 15; // too much glass, high heat loss/gain
    if (insulation === "high") score += 20;
    if (insulation === "none") score -= 25;
    return Math.min(100, Math.max(10, score));
  };

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* AI Sub Navigation */}
      <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200/80 dark:border-stone-800 pb-3">
        <button 
          onClick={() => setAiMode("estimate")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            aiMode === "estimate" 
              ? "bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm" 
              : "text-slate-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-stone-900"
          }`}
        >
          {lang === "fa" ? "برآورد مالی و مصالح هوشمند" : "AI Cost Estimator"}
        </button>
        <button 
          onClick={() => setAiMode("design")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            aiMode === "design" 
              ? "bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm" 
              : "text-slate-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-stone-900"
          }`}
        >
          {lang === "fa" ? "استودیو کانسپت و پلان دو بعدی" : "AI Concept Studio"}
        </button>
        <button 
          onClick={() => setAiMode("color")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            aiMode === "color" 
              ? "bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm" 
              : "text-slate-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-stone-900"
          }`}
        >
          {lang === "fa" ? "پالت رنگ و متریال ایرانی" : "AI Color Schemes"}
        </button>
        <button 
          onClick={() => setAiMode("lighting")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            aiMode === "lighting" 
              ? "bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm" 
              : "text-slate-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-stone-900"
          }`}
        >
          {lang === "fa" ? "شبیه‌ساز نورپردازی و ممیزی انرژی" : "Lighting & Energy Audit"}
        </button>
      </div>

      {/* RENDER MODES */}
      <AnimatePresence mode="wait">
        {aiMode === "estimate" && (
          <motion.div 
            key="estimate" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Input Form Column (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4 shadow-xs">
              <h3 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-amber-500" />
                {lang === "fa" ? "مشخصات برآورد متره ساختمان" : "Cost Calculation Input"}
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {lang === "fa" 
                  ? "با وارد کردن دقیق جزئیات، هوش مصنوعی معمارینو هزینه‌ها را به ریخت بازار امروز با در نظر گرفتن نوسان‌ها تخمین می‌زند."
                  : "Input your parameters to get real-time price estimation from Gemini based on Iranian Rial coefficients."}
              </p>

              <form onSubmit={handleEstimateCost} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "نوع پروژه:" : "Project Type:"}</label>
                  <select 
                    value={estType} 
                    onChange={(e) => setEstType(e.target.value)}
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                  >
                    <option value="بازسازی مسکونی">بازسازی کامل آپارتمان</option>
                    <option value="ساخت صفر تا صد ویلا">ساخت ویلا باغ</option>
                    <option value="کابینت و دکوراسیون داخلی">دکوراسیون و کابینت آشپزخانه</option>
                    <option value="طراحی نما و مشاعات">نمای بیرونی ساختمان</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "متراژ (مترمربع):" : "Area (Sqm):"}</label>
                    <input 
                      type="number" 
                      value={estArea}
                      onChange={(e) => setEstArea(Number(e.target.value))}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-bold text-center"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "سال ساخت ملک:" : "Construction Year:"}</label>
                    <input 
                      type="number" 
                      value={estYear}
                      onChange={(e) => setEstYear(Number(e.target.value))}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-bold text-center"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "کلان‌شهر:" : "City:"}</label>
                    <select 
                      value={estCity} 
                      onChange={(e) => setEstCity(e.target.value)}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                    >
                      <option value="تهران">تهران</option>
                      <option value="اصفهان">اصفهان</option>
                      <option value="شیراز">شیراز</option>
                      <option value="مشهد">مشهد</option>
                      <option value="تبریز">تبریز</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "کیفیت متریال:" : "Material Quality:"}</label>
                    <select 
                      value={estQuality} 
                      onChange={(e) => setEstQuality(e.target.value)}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                    >
                      <option value="اقتصادی">اقتصادی (بهینه)</option>
                      <option value="متوسط">متوسط ایرانی پسند</option>
                      <option value="لوکس">لوکس با متریال برند</option>
                      <option value="سوپر لوکس">سوپر لوکس (وارداتی)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "توضیحات و نیازهای خاص (اختیاری):" : "Specific details (Optional):"}</label>
                  <textarea 
                    value={estDetails}
                    onChange={(e) => setEstDetails(e.target.value)}
                    rows={3}
                    placeholder="مثال: تعویض کامل سیم‌کشی، افزودن گرمایش کف، برند شیرآلات، ..."
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={estLoading}
                  className="w-full py-3 bg-slate-900 dark:bg-amber-500 hover:bg-orange-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 rounded-xl font-black text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {estLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      {lang === "fa" ? "در حال محاسبه مالی با هوش مصنوعی..." : "Calculating..."}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      {lang === "fa" ? "برآورد ریالی هوشمند" : "Run Financial Audit"}
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Output Column (7 cols) */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900 flex flex-col min-h-[450px]">
              {estLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                  <RefreshCw className="h-10 w-10 text-orange-500 animate-spin" />
                  <p className="text-xs font-bold text-slate-600 dark:text-stone-300 animate-pulse">
                    در حال اتصال به موتور هوش مصنوعی Gemini 3.5-Flash...
                  </p>
                  <p className="text-[10px] text-slate-400 max-w-xs">
                    محاسبه دستمزد، هزینه فونداسیون، سفت‌کاری، شیرآلات، گچ‌کاری و عوارض پروانه در شهر {estCity} بر اساس تعرفه امسال.
                  </p>
                </div>
              ) : estResult ? (
                <div className="flex-1 overflow-y-auto max-h-[500px] text-xs leading-relaxed space-y-4 pr-1 text-slate-800 dark:text-stone-200 markdown-body" dir="rtl">
                  {renderMarkdown(estResult)}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                    <Info className="h-6 w-6" />
                  </div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">در انتظار آغاز برآورد مالی</h4>
                  <p className="text-[10px] text-slate-400 max-w-sm">
                    لطفا مشخصات ملک خود را در سمت راست تنظیم نموده و دکمه برآورد را کلیک کنید. یک جدول فوق‌العاده تفکیکی صادر خواهد شد.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {aiMode === "design" && (
          <motion.div 
            key="design" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Design Inputs */}
            <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
              <h3 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                {lang === "fa" ? "طراحی کانسپت معمارانه" : "AI Concept Architect"}
              </h3>

              <form onSubmit={handleDesignFeedback} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "نوع فضای کاربری:" : "Space to Design:"}</label>
                  <select 
                    value={designType} 
                    onChange={(e) => setDesignType(e.target.value)}
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                  >
                    <option value="طراحی داخلی سالن پذیرایی">اتاق پذیرایی و نشیمن</option>
                    <option value="دکوراسیون اتاق خواب مستر">اتاق خواب مستر لوکس</option>
                    <option value="نمای آپارتمان مدرن">نمای بیرونی ساختمان</option>
                    <option value="طراحی آشپزخانه و کابینت">آشپزخانه جزیره</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "سبک دلخواه:" : "Aesthetic Style:"}</label>
                    <select 
                      value={designStyle} 
                      onChange={(e) => setDesignStyle(e.target.value)}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                    >
                      <option value="مدرن / مینیمال">مدرن مینیمال</option>
                      <option value="نئوکلاسیک لوکس">نئوکلاسیک</option>
                      <option value="کلاسیک رومی">کلاسیک رومی مجلل</option>
                      <option value="سنتی تلفیقی ایرانی">سنتی تلفیقی ایرانی</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "متراژ فضا:" : "Space Size (Sqm):"}</label>
                    <input 
                      type="number" 
                      value={designArea}
                      onChange={(e) => setDesignArea(Number(e.target.value))}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-bold text-center"
                    />
                  </div>
                </div>

                {/* Photo upload component */}
                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "آپلود تصویر فعلی فضا (اختیاری):" : "Upload Current Space Photo:"}</label>
                  {!uploadedImage ? (
                    <div className="border-2 border-dashed border-slate-200 dark:border-stone-800 rounded-xl p-6 text-center hover:bg-slate-50 dark:hover:bg-stone-950 transition-colors relative cursor-pointer">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                      <span className="text-[10px] text-slate-500 font-bold block">برای انتخاب تصویر فضا کلیک کنید</span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">فرمت‌های JPG، PNG تا ۱۰ مگابایت</span>
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-stone-800 max-h-[140px] flex items-center justify-center bg-black">
                      <img src={uploadedImage} alt="Uploaded Space" className="max-h-[140px] object-contain w-full" />
                      <button 
                        type="button" 
                        onClick={() => setUploadedImage(null)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-red-500 transition-colors"
                      >
                        <X className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">{lang === "fa" ? "توضیحات و اولویت‌های طراحی:" : "Design goals:"}</label>
                  <textarea 
                    value={designDesc}
                    onChange={(e) => setDesignDesc(e.target.value)}
                    rows={2}
                    placeholder="تم رنگی، نیاز به پارتیشن، پنجره، ارتفاع سقف و ..."
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={designLoading}
                  className="w-full py-3 bg-slate-900 dark:bg-amber-500 hover:bg-orange-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 rounded-xl font-black text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {designLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      {lang === "fa" ? "در حال خلاقیت معمارانه با Gemini..." : "Running Creative AI Architect..."}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      {lang === "fa" ? "تولید کانسپت و فیدبک ۳ بعدی" : "Generate Concept"}
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Design Output Workspace */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900 flex flex-col min-h-[480px]">
              {designLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                  <RefreshCw className="h-10 w-10 text-purple-500 animate-spin" />
                  <p className="text-xs font-bold text-slate-600 dark:text-stone-300 animate-pulse">
                    در حال ترسیم و برنامه‌ریزی کانسپت با هوش مصنوعی...
                  </p>
                  <p className="text-[10px] text-slate-400 max-w-xs">
                    هوش مصنوعی در حال بررسی چیدمان پلان، مصالح متناسب و نورپردازی است.
                  </p>
                </div>
              ) : designResult ? (
                <div className="space-y-6 flex-1 flex flex-col h-full">
                  {/* Generated Concept Images Header */}
                  <div>
                    <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 mb-2">پیش‌نمایش سه کانسپت بصری متناظر:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((idx) => (
                        <div 
                          key={idx}
                          onClick={() => setActiveConcept(idx)}
                          className={`relative rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                            activeConcept === idx ? "border-purple-500 ring-2 ring-purple-500/20 scale-98" : "border-transparent"
                          }`}
                        >
                          <img 
                            src={getRoomPreviewUrl()} 
                            alt="Concept" 
                            className="h-14 w-full object-cover brightness-95 hover:brightness-100" 
                          />
                          <span className="absolute bottom-1 right-1 bg-black/70 px-1 py-0.5 rounded text-[8px] text-white font-mono">
                            کانسپت {idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main active concept view */}
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-stone-900 max-h-[180px]">
                    <img 
                      src={getRoomPreviewUrl()} 
                      alt="Active Concept View" 
                      className="w-full h-[180px] object-cover" 
                    />
                  </div>

                  <div className="flex-1 overflow-y-auto max-h-[300px] text-xs leading-relaxed space-y-4 text-slate-800 dark:text-stone-200" dir="rtl">
                    {renderMarkdown(designResult)}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-500">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">استودیوی کانسپت و فیدبک هوشمند</h4>
                  <p className="text-[10px] text-slate-400 max-w-sm">
                    تصویر اتاق، مغازه یا ملک کلنگی خود را بارگذاری کنید یا فقط سبک را انتخاب کنید تا هوش مصنوعی پلان‌بندی اجرایی و عکاسی رندری کانسپت را تقدیم کند.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {aiMode === "color" && (
          <motion.div 
            key="color" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Color Palette Panel */}
            <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
              <h3 className="text-base font-black text-slate-900 dark:text-slate-100">{lang === "fa" ? "تولید پالت رنگ معمارانه" : "Architectural Color Palette"}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                رنگ‌ها روح هر ساختمان هستند. ترکیب‌های زیر توسط معماران طراز اول با الهام از اصالت و لوکس‌گرایی طراحی شده‌اند.
              </p>

              <div className="space-y-3">
                {Object.entries(palettes).map(([key, palette]) => (
                  <div 
                    key={key}
                    onClick={() => setSelectedPalette(key)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                      selectedPalette === key 
                        ? "bg-slate-50 dark:bg-stone-950 border-orange-500 ring-1 ring-orange-500/10" 
                        : "bg-white dark:bg-stone-900 border-slate-150 dark:border-stone-800 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{palette.name}</span>
                      <span className="text-[9px] text-slate-400 font-mono">#{key}</span>
                    </div>

                    <div className="flex gap-1.5 h-6 rounded-md overflow-hidden mb-2">
                      {palette.colors.map((color, idx) => (
                        <div key={idx} className="flex-1" style={{ backgroundColor: color }} />
                      ))}
                    </div>

                    <p className="text-[10px] text-slate-500 leading-relaxed">{palette.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Apply to Room Visualizer */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900 flex flex-col justify-between min-h-[450px]">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-slate-800 dark:text-slate-100">شبیه‌ساز زنده اتاق با رنگ‌های پالت منتخب</span>
                  <span className="text-[10px] text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full">Interactive Swatch Canvas</span>
                </div>

                {/* Animated Room Overlay Canvas with simulated styling */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-stone-900 h-[220px]">
                  <img 
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200" 
                    alt="Room Preview" 
                    className="w-full h-full object-cover filter transition-all duration-700" 
                    style={{
                      // Simulate color shift based on selected palette
                      filter: selectedPalette === "turquoise" 
                        ? "hue-rotate(150deg) saturate(1.2)" 
                        : selectedPalette === "desert" 
                        ? "sepia(0.3) hue-rotate(10deg) saturate(1.1)" 
                        : selectedPalette === "nordic"
                        ? "saturate(0.4) brightness(1.15)"
                        : "brightness(0.8) contrast(1.1) saturate(0.9)"
                    }}
                  />
                  
                  {/* Floating swatches panel on top of the image */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 dark:bg-stone-900/95 p-2 rounded-xl backdrop-blur-md flex justify-between items-center border border-white/20">
                    <span className="text-[10px] font-bold text-slate-800 dark:text-stone-200">اکسنت‌های وال‌پپر و قرنیز:</span>
                    <div className="flex gap-2">
                      {palettes[selectedPalette as keyof typeof palettes].colors.map((color, idx) => (
                        <div 
                          key={idx} 
                          className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center cursor-pointer group"
                          style={{ backgroundColor: color }}
                          onClick={() => triggerNotification(`رنگ هگز ${color} در پالت کانسپت ذخیره شد.`)}
                        >
                          <span className="opacity-0 group-hover:opacity-100 text-[8px] text-white bg-black/80 px-1 py-0.5 rounded absolute -top-8 transition-opacity font-mono">
                            {color}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 dark:border-stone-800 space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                    پیشنهاد متریال فیزیکی متناظر:
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {selectedPalette === "turquoise" && "رنگ نیمه مات فیروزه‌ای برند نیپون، کاشی کویری لعاب‌دار یزد، پارکت لمینت بلوط سفید آلمانی."}
                    {selectedPalette === "desert" && "رنگ کرم خاکی برند سحر، گچ‌بری پیش‌ساخته دستی، قرنیزهای ام‌دی‌اف بلوط تیره."}
                    {selectedPalette === "nordic" && "بتن اکسپوز سفید برند سالکو، سنگ مرمریت دبل‌بلک کاشان با رگه‌های ظریف."}
                    {selectedPalette === "charcoal" && "رنگ فوق مات فوق تیره جوتن، سقف کشسان کهکشانی، شیرآلات طلایی برس‌خورده کی‌دبلیوسی."}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {aiMode === "lighting" && (
          <motion.div 
            key="lighting" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Simulation controls */}
            <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-6">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-slate-100 mb-2">شبیه‌ساز نورپردازی زمان‌های روز</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                  نورپردازی فضا بر ریتم بیولوژیک ساکنین موثر است. زاویه و تم نوری را انتخاب کنید تا تاثیر آن را روی فضا به صورت زنده ببینید.
                </p>

                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => {
                      setLightingTemp("day");
                      triggerNotification("نور طبیعی خورشید ظهر (5500 کلوین) اعمال شد.");
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      lightingTemp === "day" 
                        ? "border-amber-500 bg-amber-500/5 text-amber-600 font-bold" 
                        : "border-slate-150 dark:border-stone-850 hover:bg-slate-50"
                    }`}
                  >
                    <Sun className="h-5 w-5 mx-auto mb-1" />
                    <span className="text-[10px] block">خورشید مستقیم</span>
                  </button>
                  <button 
                    onClick={() => {
                      setLightingTemp("evening");
                      triggerNotification("نور گرم غروب آفتاب و نور مخفی (2700 کلوین) اعمال شد.");
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      lightingTemp === "evening" 
                        ? "border-amber-500 bg-amber-500/5 text-amber-600 font-bold" 
                        : "border-slate-150 dark:border-stone-850 hover:bg-slate-50"
                    }`}
                  >
                    <Moon className="h-5 w-5 mx-auto mb-1" />
                    <span className="text-[10px] block">غروب و نور گرم</span>
                  </button>
                  <button 
                    onClick={() => {
                      setLightingTemp("neon");
                      triggerNotification("نورپردازی کافه و تئاتری شبانگاهی اعمال شد.");
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      lightingTemp === "neon" 
                        ? "border-amber-500 bg-amber-500/5 text-amber-600 font-bold" 
                        : "border-slate-150 dark:border-stone-850 hover:bg-slate-50"
                    }`}
                  >
                    <RefreshCw className="h-5 w-5 mx-auto mb-1" />
                    <span className="text-[10px] block">نئون گالری</span>
                  </button>
                </div>
              </div>

              {/* Energy Audit Form */}
              <div className="pt-4 border-t border-slate-150 dark:border-stone-850 space-y-4">
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <FileText className="h-4.5 w-4.5 text-emerald-500" />
                  ممیزی اتلاف حرارتی و بازده انرژی ساختمان
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">میزان سطح شیشه‌ها (نسبت به دیوار): {windowArea}٪</label>
                    <input 
                      type="range" 
                      min="10" 
                      max="80" 
                      value={windowArea}
                      onChange={(e) => setWindowArea(Number(e.target.value))}
                      className="w-full accent-emerald-500" 
                    />
                  </div>

                  <div>
                    <label className="block text-slate-500 font-bold mb-1">عایق‌بندی حرارتی دیوارها و سقف:</label>
                    <select 
                      value={insulation} 
                      onChange={(e) => setInsulation(e.target.value)}
                      className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200 font-medium"
                    >
                      <option value="high">پشم سنگ دانسیته ۱۲۰ و پنجره دوجداره یوپی‌وی‌سی (عالی)</option>
                      <option value="medium">یونولیت فشرده و شیشه تک‌جداره معمولی (متوسط)</option>
                      <option value="none">آجر توخالی بدون عایق‌بندی حرارتی (ضعیف)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live visual change */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900 flex flex-col justify-between min-h-[450px]">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-slate-800 dark:text-slate-100">نمای شبیه‌سازی زنده دمای نوری اتاق</span>
                  <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">Energy & Lighting Matrix</span>
                </div>

                {/* Animated Room Overlay with custom lighting filters */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-stone-900 h-[220px]">
                  <img 
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                    alt="Lighting Room" 
                    className="w-full h-full object-cover transition-all duration-700"
                    style={{
                      filter: lightingTemp === "day" 
                        ? "brightness(1.1) saturate(1.0)" 
                        : lightingTemp === "evening" 
                        ? "sepia(0.65) brightness(0.85) saturate(1.3)" 
                        : "hue-rotate(240deg) saturate(1.6) brightness(0.75)"
                    }}
                  />
                  
                  {/* Glowing layer simulation */}
                  <div className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                    lightingTemp === "evening" ? "bg-amber-500/10 mix-blend-overlay opacity-100" : "opacity-0"
                  }`} />
                  <div className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                    lightingTemp === "neon" ? "bg-blue-500/10 mix-blend-color-dodge opacity-100" : "opacity-0"
                  }`} />
                </div>

                {/* Interactive Energy Score Gauge */}
                <div className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 dark:border-stone-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-black text-slate-800 dark:text-slate-100">کلاس بهره‌وری انرژی ساختمان:</span>
                    <p className="text-[10px] text-slate-500 leading-relaxed max-w-sm">
                      {calculateEnergyScore() >= 80 && "رده مصرف سوخت A. ساختمان شما سازگار با استانداردهای مبحث ۱۹ مقررات ملی مسکن است."}
                      {calculateEnergyScore() >= 50 && calculateEnergyScore() < 80 && "رده مصرف سوخت C. متوسط کلان‌شهرهای ایران. با تعویض پنجره دوجداره، ۲۵٪ اتلاف سوخت کاسته می‌شود."}
                      {calculateEnergyScore() < 50 && "رده مصرف سوخت F. اتلاف انرژی بسیار بالاست. در فصول سرما هزینه‌های قبض موتورخانه چشمگیر خواهد بود."}
                    </p>
                  </div>

                  <div className="text-center shrink-0">
                    <div className="inline-flex items-center justify-center rounded-full w-14 h-14 border-4 border-slate-100 dark:border-stone-850" style={{
                      borderColor: calculateEnergyScore() >= 80 ? "#10B981" : calculateEnergyScore() >= 50 ? "#F59E0B" : "#EF4444"
                    }}>
                      <strong className="text-xs font-black text-slate-800 dark:text-slate-100">{calculateEnergyScore()}٪</strong>
                    </div>
                    <span className="text-[9px] text-slate-400 block mt-1 font-bold">امتیاز کل سبز</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
