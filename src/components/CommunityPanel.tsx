import React, { useState } from "react";
import { 
  BookOpen, Send, Sparkles, AlertCircle, FileText, CheckCircle2,
  Users, MessageSquare, Award, ArrowLeft, Heart, Search, HelpCircle, Check 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CommunityPanelProps {
  lang: "fa" | "en";
  triggerNotification: (msg: string) => void;
}

export default function CommunityPanel({ lang, triggerNotification }: CommunityPanelProps) {
  const [comTab, setComTab] = useState<"magazine" | "forum" | "competitions" | "codes">("magazine");

  // National Building Codes data
  const buildingCodes = [
    { id: "c-1", keyword: "پارکینگ", section: "مبحث چهارم - الزامات عمومی ساختمان (بند ۴-۵-۱)", rule: "حداقل ارتفاع مفید پارکینگ‌های کوچک ۲.۲۰ متر و پارکینگ‌های متوسط و بزرگ ۲.۴۰ متر است. دهانه ورود پارکینگ حداقل باید ۲.۵۰ متر طراحی گردد." },
    { id: "c-2", keyword: "آسانسور", section: "مبحث پانزدهم - آسانسورها و پله‌های برقی (بند ۱۵-۲-۲)", rule: "هر ساختمان مسکونی با طول مسیر قائم حرکت بیش از ۸ متر (معمولاً بالای ۳ طبقه) الزاماً باید دارای حداقل یک آسانسور مناسب جابجایی معلولین و برانکارد باشد." },
    { id: "c-3", keyword: "ارتفاع سقف", section: "مبحث چهارم - الزامات عمومی ساختمان (بند ۴-۳-۶)", rule: "حداقل ارتفاع مفید سقف در فضاهای اقامت (نشیمن و اتاق خواب) ۲.۶۰ متر، آشپزخانه ۲.۴۰ متر و سرویس‌های بهداشتی ۲.۲۰ متر مصوب شده است." },
    { id: "c-4", keyword: "پله فرار", section: "مبحث سوم - حفاظت ساختمان‌ها در برابر حریق (بند ۳-۱-۱۲)", rule: "ساختمان‌های با ارتفاع بالای ۲۱ متر یا بیش از ۵ طبقه مسکونی الزاماً باید مجهز به حداقل دو راه خروج مجزا و پله فرار دوربندی شده ضد دود باشند." }
  ];

  const [codeQuery, setCodeQuery] = useState("");
  const [matchingCodes, setMatchingCodes] = useState(buildingCodes);

  // Forum Q&A State
  const [forumQuestions, setForumQuestions] = useState([
    { id: 1, title: "آیا برای بازسازی ملک کلنگی در منطقه الهیه تهران نیاز به دریافت پروانه از شهرداری است؟", author: "مهندس فرزاد جم", date: "امروز", upvotes: 14, answersCount: 3, category: "قوانین شهرداری" },
    { id: 2, title: "بهترین ملات چسباننده برای سنگ اسلب اسکارلت با ابعاد ۲ متر در سالن پذیرایی چیست؟", author: "سهراب کیانی", date: "دیروز", upvotes: 9, answersCount: 1, category: "متریال و اجرا" }
  ]);
  const [newQuestionTitle, setNewQuestionTitle] = useState("");
  const [newQuestionCat, setNewQuestionCat] = useState("قوانین شهرداری");

  // Competitions
  const competitions = [
    { id: "comp-1", title: "مسابقه ملی طراحی ویلای سال ۱۴۰۵ (Gilan Eco-Villa)", prize: "۱۵۰ میلیون تومان + مدال طلا", deadline: "۳۰ آبان ۱۴۰۵", organizer: "انجمن معماران ایران", desc: "طراحی ویلای تفریحی سازگار با اقلیم پرباران گیلان با تمرکز بر مصالح بومی، سقف شیب‌دار و مدیریت چرخه آب باران." },
    { id: "comp-2", title: "جایزه معماری داخلی فضاهای تجاری لوکس تهران", prize: "۱۰۰ میلیون تومان + لوح افتخار", deadline: "۱۵ آذر ۱۴۰۵", organizer: "مجله معمار پلاس", desc: "کانسپت‌سازی مدرن و مینیمال برای بوتیک مال‌های شمال تهران با تلفیق شیشه لوکس و نورپردازی پویا." }
  ];
  const [submittingCompId, setSubmittingCompId] = useState<string | null>(null);

  const handleSearchCodes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeQuery) {
      setMatchingCodes(buildingCodes);
      return;
    }
    const filtered = buildingCodes.filter(c => c.keyword.includes(codeQuery) || c.rule.includes(codeQuery));
    setMatchingCodes(filtered);
    triggerNotification(lang === "fa" ? `مقررات ملی مربوط به "${codeQuery}" فیلتر شد.` : "Building codes filtered.");
  };

  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionTitle) return;

    const newQ = {
      id: Date.now(),
      title: newQuestionTitle,
      author: "کارفرمای معمارینو",
      date: "لحظاتی پیش",
      upvotes: 0,
      answersCount: 0,
      category: newQuestionCat
    };

    setForumQuestions([newQ, ...forumQuestions]);
    setNewQuestionTitle("");
    triggerNotification(lang === "fa" ? "سوال شما در انجمن کارشناسی با موفقیت درج شد." : "Forum question posted.");
  };

  const handleUpvoteQuestion = (id: number) => {
    setForumQuestions(forumQuestions.map(q => q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q));
    triggerNotification(lang === "fa" ? "رای مثبت به سوال ثبت شد." : "Upvoted.");
  };

  const handleUploadRender = (compTitle: string) => {
    triggerNotification(lang === "fa" ? `طرح کانسپت شما برای مسابقه "${compTitle}" با موفقیت ارسال شد و در نوبت داوری قرار گرفت.` : "Competition proposal uploaded.");
    setSubmittingCompId(null);
  };

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* Sub tabs navigation */}
      <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200/80 pb-3">
        <button 
          onClick={() => setComTab("magazine")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            comTab === "magazine" 
              ? "bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm" 
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          مجله معمارینو و ایده‌ها
        </button>
        <button 
          onClick={() => setComTab("forum")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            comTab === "forum" 
              ? "bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm" 
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          تالار پرسش و پاسخ کارشناسی
        </button>
        <button 
          onClick={() => setComTab("competitions")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            comTab === "competitions" 
              ? "bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm" 
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          مسابقات ملی و کانسپت سال
        </button>
        <button 
          onClick={() => setComTab("codes")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
            comTab === "codes" 
              ? "bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm" 
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          سامانه جستجوی مقررات ملی مسکن
        </button>
      </div>

      <AnimatePresence mode="wait">
        {comTab === "magazine" && (
          <motion.div 
            key="magazine" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right"
          >
            {/* Curated visual magazine cards */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-stone-900 rounded-3xl border border-slate-200/80 dark:border-stone-800 overflow-hidden shadow-xs hover:border-slate-300">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600" alt="Magazine" className="h-48 w-full object-cover" />
                <div className="p-5 space-y-2">
                  <span className="text-[9px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full font-bold">سبک شناسی ویلایی</span>
                  <strong className="text-sm font-black text-slate-800 dark:text-slate-100 block">معماری لوکس آجری در تلفیق با مینیمالیسم غربی</strong>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">تحلیلی بر احیای سنت آجر در طاق‌های طره‌ای و نمای ساختمان‌های سه طبقه در لواسان تهران با نمونه رندرهای تایید شده.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white dark:bg-stone-900 rounded-3xl border border-slate-200/80 dark:border-stone-800 overflow-hidden shadow-xs hover:border-slate-300">
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" alt="Magazine" className="h-48 w-full object-cover" />
                <div className="p-5 space-y-2">
                  <span className="text-[9px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full font-bold">بهینه‌سازی فضا</span>
                  <strong className="text-sm font-black text-slate-800 dark:text-slate-100 block">چگونه در آپارتمان‌های زیر ۸۰ متر کابینت جادار و مینیمال بزنیم؟</strong>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">راهنمای هوشمند طراحی کابینت آشپزخانه خطی بدون دستگیره و جانمایی وسایل توکار گاز و فر برای افزایش ۲۰ درصدی فضای باز در پذیرایی.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {comTab === "forum" && (
          <motion.div 
            key="forum" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Ask form (4 cols) */}
            <div className="lg:col-span-4 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
              <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <HelpCircle className="h-4.5 w-4.5 text-orange-500" />
                طرح سوال فنی از دکترای معماری پلتفرم
              </h3>
              <p className="text-[10px] text-slate-400">سوال خود را مطرح کنید تا با تگ‌گذاری خودکار، معماران مجرب پاسخ و پروپوزال متناظر را بفرستند.</p>

              <form onSubmit={handlePostQuestion} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">عنوان پرسش معماری شما:</label>
                  <textarea 
                    value={newQuestionTitle}
                    onChange={(e) => setNewQuestionTitle(e.target.value)}
                    rows={3}
                    placeholder="مثال: هزینه حدودی نماسازی با آجر نسوز نما چقدر افزایش می‌یابد؟"
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">دسته‌بندی پرسش:</label>
                  <select 
                    value={newQuestionCat}
                    onChange={(e) => setNewQuestionCat(e.target.value)}
                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-200"
                  >
                    <option value="قوانین شهرداری">قوانین شهرداری و جواز</option>
                    <option value="متریال و اجرا">مصالح نوین و متد اجرا</option>
                    <option value="دکوراسیون داخلی">دیزاین داخلی و نورپردازی</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 bg-slate-900 text-white rounded-lg font-black text-xs cursor-pointer"
                >
                  انتشار پرسش در انجمن کارشناسی
                </button>
              </form>
            </div>

            {/* Questions List (8 cols) */}
            <div className="lg:col-span-8 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 space-y-4">
              <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">پرسش‌های کارشناسی اخیر کارفرمایان</h3>
              
              <div className="space-y-4">
                {forumQuestions.map((q) => (
                  <div key={q.id} className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 flex justify-between items-start text-xs text-right">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded font-bold">{q.category}</span>
                        <span className="text-[9px] text-slate-400 font-bold">{q.date} - توسط {q.author}</span>
                      </div>
                      <strong className="text-xs text-slate-800 dark:text-stone-100 block">{q.title}</strong>
                      <span className="text-[10px] text-slate-400 block">{q.answersCount} پاسخ داده شده توسط معماران تایید شده</span>
                    </div>

                    <div className="flex flex-col items-center shrink-0 pr-4">
                      <button 
                        onClick={() => handleUpvoteQuestion(q.id)}
                        className="p-1 rounded hover:bg-orange-100 text-slate-400 hover:text-orange-600"
                      >
                        ▲
                      </button>
                      <span className="text-[11px] font-black font-mono text-slate-800 dark:text-stone-200">{q.upvotes}</span>
                      <span className="text-[8px] text-slate-400">رای</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {comTab === "competitions" && (
          <motion.div 
            key="competitions" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Competitions grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right">
              {competitions.map((c) => (
                <div key={c.id} className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 flex flex-col justify-between min-h-[220px]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full">برگزارکننده: {c.organizer}</span>
                      <span className="text-red-500 font-mono">مهلت: {c.deadline}</span>
                    </div>
                    <strong className="text-sm font-black text-slate-800 dark:text-slate-100 block">{c.title}</strong>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{c.desc}</p>
                  </div>

                  <div className="border-t border-slate-100 dark:border-stone-850 pt-3 flex justify-between items-center mt-4">
                    <div>
                      <span className="text-[9px] text-slate-400 block">جایزه بزرگ مسابقه:</span>
                      <strong className="text-xs font-black text-emerald-600">{c.prize}</strong>
                    </div>

                    {submittingCompId === c.id ? (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleUploadRender(c.title)}
                          className="px-3 py-1.5 bg-emerald-600 text-white text-[10px] rounded-lg font-bold"
                        >
                          آپلود کانسپت نهایی
                        </button>
                        <button 
                          onClick={() => setSubmittingCompId(null)}
                          className="px-2.5 py-1.5 border rounded-lg text-[10px]"
                        >
                          انصراف
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => {
                          setSubmittingCompId(c.id);
                          triggerNotification("فایل تصویر ۳ بعدی رندر یا پی‌دی‌اف فرضی کانسپت را بارگذاری کنید.");
                        }}
                        className="px-4 py-1.5 bg-slate-900 hover:bg-orange-500 text-white rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
                      >
                        شرکت در رقابت معمار سال
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {comTab === "codes" && (
          <motion.div 
            key="codes" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-right"
          >
            {/* Search codes bar (4 cols) */}
            <div className="lg:col-span-4 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
              <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Search className="h-4.5 w-4.5 text-orange-500" />
                موتور سرچ قوانین مقررات ملی
              </h3>
              <p className="text-[10px] text-slate-400">کلمات کلیدی مدنظر خود را بنویسید تا بندهای صریح مقررات ملی ساختمان صادر گردد.</p>

              <form onSubmit={handleSearchCodes} className="space-y-4 text-xs">
                <input 
                  type="text" 
                  value={codeQuery}
                  onChange={(e) => setCodeQuery(e.target.value)}
                  placeholder="مثال: پارکینگ، پله، آسانسور، عایق..."
                  className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-100 font-bold"
                />
                <button 
                  type="submit"
                  className="w-full py-2 bg-slate-900 text-white rounded-lg font-black text-xs cursor-pointer"
                >
                  جستجوی سریع بند قانونی
                </button>
              </form>
            </div>

            {/* Codes matching list (8 cols) */}
            <div className="lg:col-span-8 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 space-y-4 max-h-[420px] overflow-y-auto">
              <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">بندهای استخراج شده رسمی مقررات ملی ساختمان</h3>
              
              <div className="space-y-4">
                {matchingCodes.map((c) => (
                  <div key={c.id} className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 space-y-1.5 text-xs text-right">
                    <div className="flex justify-between items-center text-[9px] font-bold">
                      <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{c.section}</span>
                      <span className="text-slate-400 font-mono">کلیدواژه: {c.keyword}</span>
                    </div>
                    <p className="text-slate-800 dark:text-stone-200 leading-relaxed font-bold">{c.rule}</p>
                    <span className="text-[9px] text-emerald-600 flex items-center gap-1 font-bold mt-2">
                      <Check className="h-3.5 w-3.5" />
                      الزام‌آور برای طراحان فاز ۲ معمارینو
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
