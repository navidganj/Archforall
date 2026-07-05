import React, { useState } from "react";
import { 
  Briefcase, TrendingUp, Target, Users, ShieldAlert, Award, 
  MapPin, Landmark, DollarSign, ArrowLeft, ArrowRight, Layers,
  ChevronLeft, ChevronRight, FileText, PieChart, Calendar, BarChart2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slides = [
  {
    id: 1,
    title: "مقدمه و کاور",
    persianTitle: "معمارینو (Memarino)",
    subtitle: "پلتفرم جامع و سوپر‌اپلیکیشن خدمات مدیریت پروژه ساخت و بازسازی مسکن ایران",
    visualType: "cover",
    content: [
      "بنیان‌گذار: دکتر نوید گنجی (دکترای معماری و فعال صنعت ساختمان)",
      "حل مسئله سنتی مارکت مسکن از طریق فناوری مدرن مالی و نظارتی",
      "گذار از دکتریاب معماران به هاب مدیریت پروژه و متریال ساختمانی ایران",
      "سطح ارائه: شتاب‌دهنده‌ها، سرمایه‌گذاران فرشته و صندوق‌های جسورانه (VC)"
    ]
  },
  {
    id: 2,
    title: "مسئله اصلی بازار ایران",
    persianTitle: "چرا بازار فعلی ناکارآمد است؟",
    subtitle: "چالش‌های عمیق کارفرمایان و معماران در بازار سنتی ایران",
    visualType: "problem",
    content: [
      "عدم تکرار خرید (Rare Market): بر خلاف پزشکی، مردم هر ۱۰ الی ۱۵ سال یکبار نیاز به بازسازی یا ساخت مسکن دارند؛ پس دکتریاب ساده معماری به دلیل هزینه جذب مشتری (CAC) بالا شکست می‌خورد.",
      "عدم شفافیت مالی: ۸۵٪ پروژه‌های ساختمانی در ایران با اضافه هزینه غیرمنتظره بیش از ۳۰٪ مواجه می‌شوند.",
      "فقدان مکانیزم نظارت و داوری: عدم تعهد زمان‌بندی و کیفیت توسط پیمانکاران سنتی و سردرگمی کارفرمایان.",
      "بی‌ارزش بودن مشاوره خالص: کارفرما پول برای 'حرف زدن' نمی‌دهد؛ او به دنبال حل یک دغدغه فیزیکی (بازسازی، اخذ مجوز، کابینت) است."
    ]
  },
  {
    id: 3,
    title: "راهکار معمارینو",
    persianTitle: "سوپر‌اپلیکیشن صنعت ساختمان ایران",
    subtitle: "تلفیقی هوشمند از اسنپ برای معماران، پونیشا برای مناقصات و دیجی‌کالا برای متریال",
    visualType: "solution",
    content: [
      "ثبت پروژه چندبعدی: کارفرما جزئیات ملک و بودجه خود را وارد کرده و ده‌ها معمار و پیمانکار مجرب به او پیشنهاد قیمت رقابتی (Bid) می‌دهند.",
      "تضمین پرداخت و قرارداد امن: پرداخت‌های مرحله‌ای کارفرما در حساب واسط پلتفرم مسدود شده و پس از تأیید ناظر بی‌طرف به معمار پرداخت می‌شود.",
      "برآورد هوشمند هزینه با هوش مصنوعی: محاسبه دقیق هزینه ساخت/بازسازی بر اساس قیمت‌های روز آهن‌آلات، سیمان، متریال فینیشینگ و دستمزد شهرهای مختلف ایران.",
      "طراحی هوشمند معماری (AI Plan Generator): دریافت ایده‌های اولیه دکوراسیون و جانمایی پلان با استفاده از هوش مصنوعی برای ترغیب سریع کارفرمایان."
    ]
  },
  {
    id: 4,
    title: "اندازه بازار و فرصت",
    persianTitle: "حجم بازار و پتانسیل رشد (TAM-SAM-SOM)",
    subtitle: "صنعت عظیم مسکن و بازسازی، سودآورترین بخش اقتصاد ایران",
    visualType: "market_size",
    content: [
      "TAM (کل بازار قابل دستیابی): بیش از ۷.۵ میلیارد دلار در سال، حجم کل تراکنش‌های بازسازی مسکونی و طراحی معماری در کل ایران.",
      "SAM (بازار در دسترس): ۱.۲ میلیارد دلار، حجم معاملات بازسازی آپارتمانی و ویلایی در کلان‌شهرهای تهران، اصفهان، شیراز و مشهد.",
      "SOM (سهم قابل تصاحب در ۳ سال): ۲۴ میلیون دلار (حدود ۲٪ از بازار کلان‌شهرها) از طریق جذب شبکه مستقیم معماران.",
      "محرک بازار: پیری بافت مسکونی در تهران (بیش از ۴۰٪ آپارتمان‌ها نیاز به بازسازی دارند) و افزایش نجومی قیمت خرید مسکن نو که مردم را به سمت بازسازی ملک فعلی سوق می‌دهد."
    ]
  },
  {
    id: 5,
    title: "محدوده فاز اول (MVP Scope)",
    persianTitle: "استراتژی تمرکز و کاهش ریسک شروع",
    subtitle: "چگونه با هزینه کم، بیشترین بازخورد را در بازار بگیریم؟",
    visualType: "product_architecture",
    content: [
      "محدوده جغرافیایی: تمرکز انحصاری روی کلان‌شهر تهران در سال اول.",
      "بخش بازار هدف: پروژه‌های بازسازی آپارتمانی با بودجه ۵۰۰ میلیون الی ۱۰ میلیارد تومان (پرهیز از پروژه‌های مگا‌سازه در شروع).",
      "هسته فنی محصول: سیستم مناقصه پروژه، برآورد آنلاین قیمت، پروفایل کاربری معماران به همراه رزرو نوبت مشاوره حضوری/آنلاین، و چت امن درون‌برنامه‌ای.",
      "اعتبار سنجی اولیه: استفاده از برند شخصی بنیان‌گذار و شبکه مستقیم فارغ‌التحصیلان دکتری دانشگاه تهران جهت ثبت‌نام ۵۰ معمار برجسته اولیه."
    ]
  },
  {
    id: 6,
    title: "مدل درآمدی چندبعدی",
    persianTitle: "چگونه معمارینو درآمدزایی می‌کند؟",
    subtitle: "عبور از کارمزد ساده به هاب درآمدهای زنجیره تامین ساختمان",
    visualType: "financials",
    content: [
      "کمیسیون موفقیت پروژه‌ها: اخذ ۳٪ الی ۷٪ کارمزد از قراردادهای منعقد شده در پلتفرم از طریق سیستم حساب واسط (Escrow).",
      "حق اشتراک معماران (Premium Subscriptions): بسته‌های ارتقای پروفایل معماران برای قرارگیری در رتبه‌های بالای جستجو و دریافت پیشنهادهای بیشتر.",
      "کمیسیون فروش متریال ساختمانی: پورسانت ۵٪ الی ۱۲٪ از تامین‌کنندگان متریال (کاشی، شیرآلات، کابینت، سیستم‌های هوشمند) معرفی شده در برآورد پروژه.",
      "کارمزد خدمات مالی و وام بازسازی: شراکت با بانک‌ها و پلتفرم‌های لندتک (BNPL) جهت ارائه وام بازسازی و دریافت کارمزد تسهیل‌گری."
    ]
  },
  {
    id: 7,
    title: "برآورد مالی ۳ ساله",
    persianTitle: "پیش‌بینی جریان‌های درآمدی و نقطه سر‌به‌سر",
    subtitle: "برآوردهای واقع‌بینانه مالی بر اساس نرخ رشد و میانگین قیمت‌های سال ۱۴۰۵",
    visualType: "financial_projections",
    content: [
      "سال اول (تثبیت): تراکنش ناخالص (GMV) ۱۲۰ میلیارد تومانی، درآمد پلتفرم: ۸.۵ میلیارد تومان (نقطه سر‌به‌سر در ماه نهم).",
      "سال دوم (توسعه کلان‌شهرها): تراکنش ناخالص (GMV) ۵۴۰ میلیارد تومانی، درآمد پلتفرم: ۴۲ میلیارد تومان.",
      "سال سوم (رهبری بازار): تراکنش ناخالص (GMV) ۱,۸۰۰ میلیارد تومانی، درآمد پلتفرم: ۱۵۵ میلیارد تومان با حاشیه سود خالص ۳۵٪.",
      "بودجه درخواستی برای راند بذری (Seed Round): ۱۵ میلیارد تومان در ازای ۱۲٪ سهام (مدت مصرف بودجه: ۱۵ ماه)."
    ]
  },
  {
    id: 8,
    title: "نقشه راه ۳ ساله",
    persianTitle: "گام‌های اجرایی و فازهای پیشرفت پلتفرم",
    subtitle: "نقشه مسیر محصول، مارکتینگ و جذب سرمایه از شروع تا توسعه سراسری",
    visualType: "roadmap",
    content: [
      "فاز ۱ (ماه‌های ۱ تا ۶): پیاده‌سازی پلتفرم اولیه MVP، جذب ۵۰ معمار تایید شده در تهران، راه‌اندازی برآورد قیمت هوشمند.",
      "فاز ۲ (ماه‌های ۶ تا ۱۲): شروع سیستم پرداخت واسط، عقد قرارداد تامین متریال با برندهای درجه یک، کمپین‌های متمرکز SEO و دیجیتال مارکتینگ.",
      "فاز ۳ (ماه‌های ۱۲ تا ۲۴): جذب راند بعدی سرمایه (سری A)، توسعه به اصفهان، شیراز و مشهد، راه‌اندازی وام بازسازی مسکن.",
      "فاز ۴ (ماه‌های ۲۴ تا ۳۶): تلفیق مدل‌های هوش مصنوعی پیشرفته طراحی پلان سه بعدی، راه‌اندازی اپلیکیشن استادکاران خرد و دستیار صوتی کارگاه."
    ]
  },
  {
    id: 9,
    title: "مزیت رقابتی و استراتژی رشد",
    persianTitle: "چرا معمارینو برنده می‌شود؟",
    subtitle: "مزایای رقابتی بنیان‌گذار و موانع ورود رقبای جدید (Unfair Advantages)",
    visualType: "competitive",
    content: [
      "دانش عمیق و تخصصی درون صنعت: شناخت دقیق چالش‌های کارگاه‌ها، پروسه‌های شهرداری و دغدغه‌های معماران به دلیل حضور فعال بنیان‌گذار (دکتر نوید گنجی).",
      "شبکه ارتباطی گسترده: امکان پر کردن سریع عرضه (Supply Side) پلتفرم با معماران برجسته، دانش‌آموختگان دکتری معماری و استادکاران مجرب ساختمان.",
      "رویکرد مبتنی بر اعتماد و ضمانت: با ارائه بیمه تضمین کیفیت و داوری حقوقی آنلاین، بزرگ‌ترین چالش خریداران (ترس از کلاهبرداری یا عدم کیفیت) را حل می‌کنیم."
    ]
  },
  {
    id: 10,
    title: "فراخوان جذب سرمایه",
    persianTitle: "همراهی در ساختن آینده صنعت ساختمان",
    subtitle: "پیشنهاد سرمایه‌گذاری راند اول (Seed Round Investment)",
    visualType: "team",
    content: [
      "مبلغ مورد نیاز: ۱۵ میلیارد تومان",
      "محل مصرف سرمایه: ۴۵٪ مارکتینگ و جذب مشتری، ۳۵٪ تحقیق و توسعه فنی، ۲۰٪ هزینه‌های جاری و حقوق اکیپ ناظران تخصصی.",
      "نرخ بازگشت سرمایه پیش‌بینی شده (IRR): ۷۸٪ سالانه بر اساس سناریوی متوسط.",
      "راه‌های ارتباطی پلتفرم معمارینو: info@memarino.ir | navidganjii@gmail.com"
    ]
  }
];

export default function InvestorDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Dynamic Financial Calculator state inside the deck
  const [monthlyProjects, setMonthlyProjects] = useState(50);
  const [avgProjectBudget, setAvgProjectBudget] = useState(1500); // in million Tomans
  const [platformCommission, setPlatformCommission] = useState(5); // percent

  // Calculations
  const calculatedGMV = monthlyProjects * avgProjectBudget * 12; // Yearly GMV in million Tomans
  const calculatedRevenue = calculatedGMV * (platformCommission / 100); // Yearly platform revenue in million Tomans

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const slideData = slides[currentSlide];

  return (
    <div id="investor-deck-section" className="bg-stone-900 text-stone-100 rounded-2xl p-6 md:p-8 shadow-2xl border border-stone-800 relative overflow-hidden" dir="rtl">
      {/* Decorative architectural grid lines */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none opacity-5">
        <div className="col-span-1 border-r border-stone-500 h-full"></div>
        <div className="col-span-1 border-r border-stone-500 h-full"></div>
        <div className="col-span-1 border-r border-stone-500 h-full"></div>
        <div className="col-span-1 border-r border-stone-500 h-full"></div>
        <div className="col-span-1 border-r border-stone-500 h-full"></div>
        <div className="row-span-1 border-b border-stone-500 w-full col-span-12"></div>
        <div className="row-span-1 border-b border-stone-500 w-full col-span-12"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between border-b border-stone-800 pb-4 mb-6 gap-4">
        <div>
          <span className="text-xs font-mono text-amber-500 tracking-widest uppercase block mb-1">PROPOSAL & BUSINESS PLAN</span>
          <h2 className="text-2xl font-sans font-bold text-stone-100 flex items-center gap-2">
            <Landmark className="h-6 w-6 text-amber-500" />
            پروپوزال سرمایه‌گذاری معمارینو
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-stone-400 bg-stone-950/60 px-3 py-1.5 rounded-lg border border-stone-800">
          <span>صفحه {currentSlide + 1} از {slides.length}</span>
          <div className="w-24 h-1.5 bg-stone-800 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Slide Canvas */}
      <div className="relative z-10 min-h-[460px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-sm font-semibold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full self-start mb-3">
                {slideData.title}
              </span>
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-stone-100 mb-2 leading-tight">
                {slideData.persianTitle}
              </h3>
              <p className="text-stone-400 text-sm md:text-base mb-6 leading-relaxed border-r-2 border-amber-500/40 pr-3">
                {slideData.subtitle}
              </p>

              <ul className="space-y-3.5">
                {slideData.content.map((item, idx) => {
                  // bold prefix detector (splits at ':')
                  const parts = item.split(":");
                  return (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="text-stone-300 text-sm md:text-base flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2.5 shrink-0" />
                      <div>
                        {parts.length > 1 ? (
                          <>
                            <strong className="text-amber-100 font-medium">{parts[0]}:</strong>
                            <span className="text-stone-300">{parts.slice(1).join(":")}</span>
                          </>
                        ) : (
                          <span>{item}</span>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            {/* Right Visual Element Column */}
            <div className="lg:col-span-5 bg-stone-950/60 rounded-xl p-5 border border-stone-800/80 flex flex-col justify-center min-h-[300px]">
              {slideData.visualType === "cover" && (
                <div className="text-center space-y-4 py-8">
                  <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
                    <Layers className="h-10 w-10 text-stone-900 stroke-[2]" />
                  </div>
                  <h4 className="text-2xl font-extrabold font-sans text-stone-100 tracking-wider">M E M A R I N O</h4>
                  <p className="text-xs font-mono text-amber-500 tracking-widest">ARCHITECTURE SUPER APP</p>
                  <div className="pt-4 border-t border-stone-900 text-xs text-stone-500 flex flex-col gap-1">
                    <span>بازار هدف: ایران (سراسر کلان‌شهرها)</span>
                    <span>گروه سرمایه‌گذاری: فرشته و جسورانه (Pre-Seed / Seed)</span>
                  </div>
                </div>
              )}

              {slideData.visualType === "problem" && (
                <div className="space-y-4">
                  <h4 className="text-sm font-mono text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-rose-500" />
                    پارادوکس جذب مشتری در بازار غیرمکرر
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-rose-950/20 border border-rose-900/30 rounded-lg p-3">
                      <div className="text-rose-400 text-xs font-bold mb-1">دکتریاب معماری (تک‌منظوره)</div>
                      <div className="text-xs text-stone-400">هزینه جذب مشتری فوق‌العاده بالا به دلیل مراجعه نادر کاربر (هر ۱۰ سال یکبار) و در نتیجه ورشکستگی زودهنگام پلتفرم.</div>
                    </div>
                    <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-lg p-3">
                      <div className="text-emerald-400 text-xs font-bold mb-1">معمارینو (سوپر اپ همه‌جانبه)</div>
                      <div className="text-xs text-stone-400">ثبت پروژه، تخمین قیمت، متریال، پیمانکار، و وام. ارزش طول عمر مشتری (LTV) فوق‌العاده بالا و پوشش هزینه‌های CAC.</div>
                    </div>
                  </div>
                </div>
              )}

              {slideData.visualType === "solution" && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 text-center">
                    <div className="text-amber-500 font-bold text-lg mb-1">Escrow</div>
                    <div className="text-[10px] text-stone-400">حساب امانی پرداخت جهت ایجاد اعتماد ۱۰۰٪ کارفرما و معمار</div>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 text-center">
                    <div className="text-amber-500 font-bold text-lg mb-1">Bidding</div>
                    <div className="text-[10px] text-stone-400">سیستم مناقصه جهت رسیدن به منصفانه‌ترین قیمت بازار</div>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 text-center">
                    <div className="text-amber-500 font-bold text-lg mb-1">AI Cost</div>
                    <div className="text-[10px] text-stone-400">محاسبه هوشمند برآورد ریالی بر مبنای نرخ تورم شهرداری</div>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 text-center">
                    <div className="text-amber-500 font-bold text-lg mb-1">AI Design</div>
                    <div className="text-[10px] text-stone-400">تولید پلان‌ها و کانسپت‌های سه بعدی اولیه آنلاین</div>
                  </div>
                </div>
              )}

              {slideData.visualType === "market_size" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-mono text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <PieChart className="h-4 w-4 text-amber-500" />
                    تحلیل پتانسیل مالی و حجم بازار هدف (سالانه)
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>کل مارکت بازسازی ایران (TAM)</span>
                        <span className="font-mono text-stone-200">۷.۵ میلیارد دلار</span>
                      </div>
                      <div className="w-full h-2.5 bg-stone-850 rounded-full overflow-hidden border border-stone-800">
                        <div className="bg-amber-800 h-full w-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>مارکت کلان‌شهرها (SAM)</span>
                        <span className="font-mono text-amber-500">۱.۲ میلیارد دلار</span>
                      </div>
                      <div className="w-full h-2.5 bg-stone-850 rounded-full overflow-hidden border border-stone-800">
                        <div className="bg-amber-600 h-full w-[25%]"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>هدف ۳ ساله معمارینو (SOM)</span>
                        <span className="font-mono text-emerald-400">۲۴ میلیون دلار</span>
                      </div>
                      <div className="w-full h-2.5 bg-stone-850 rounded-full overflow-hidden border border-stone-800">
                        <div className="bg-emerald-500 h-full w-[5%]"></div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg text-[11px] text-amber-100 text-center">
                    ۴۰٪ مساکن تهران بیش از ۲۰ سال سن داشته و کاندیدای بازسازی دکوراسیونی هستند.
                  </div>
                </div>
              )}

              {slideData.visualType === "product_architecture" && (
                <div className="space-y-3">
                  <div className="text-center pb-2 border-b border-stone-900">
                    <span className="text-xs font-mono text-amber-500">MVP ARCHITECTURE</span>
                  </div>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center gap-2 bg-stone-900 p-2 rounded border border-stone-800">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>سایت ریسپانسیو و اپ وب (PWA)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-stone-900 p-2 rounded border border-stone-800">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>داشبورد زمان‌بندی پروژه و گانت چارت</span>
                    </div>
                    <div className="flex items-center gap-2 bg-stone-900 p-2 rounded border border-stone-800">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>پنل چت معمار - کارفرما به همراه مستندات</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-stone-500 text-center">کاهش هزینه‌های توسعه فنی در شروع با تکیه بر ابزارهای نوین کدهلس.</p>
                </div>
              )}

              {slideData.visualType === "financials" && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    ماشین‌حساب زنده درآمدزایی معمارینو
                  </h4>
                  
                  {/* Slider 1 */}
                  <div>
                    <div className="flex justify-between text-[11px] text-stone-400 mb-1">
                      <span>تعداد پروژه‌ها در ماه:</span>
                      <span className="font-mono text-amber-400">{monthlyProjects} پروژه</span>
                    </div>
                    <input 
                      type="range" min="10" max="200" step="5"
                      value={monthlyProjects} 
                      onChange={(e) => setMonthlyProjects(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex justify-between text-[11px] text-stone-400 mb-1">
                      <span>میانگین بودجه هر پروژه:</span>
                      <span className="font-mono text-amber-400">{avgProjectBudget} میلیون تومان</span>
                    </div>
                    <input 
                      type="range" min="200" max="5000" step="100"
                      value={avgProjectBudget} 
                      onChange={(e) => setAvgProjectBudget(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>

                  {/* Slider 3 */}
                  <div>
                    <div className="flex justify-between text-[11px] text-stone-400 mb-1">
                      <span>کارمزد پلتفرم (کمیسیون):</span>
                      <span className="font-mono text-amber-400">{platformCommission}٪</span>
                    </div>
                    <input 
                      type="range" min="3" max="10" step="0.5"
                      value={platformCommission} 
                      onChange={(e) => setPlatformCommission(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>

                  {/* Output Card */}
                  <div className="bg-stone-900 p-2.5 rounded-lg border border-stone-850 space-y-1 mt-2">
                    <div className="flex justify-between text-xs text-stone-400">
                      <span>گردش مالی ناخالص سالانه پلتفرم (GMV):</span>
                      <span className="font-mono font-bold text-stone-100">
                        {(calculatedGMV / 1000).toFixed(1)} میلیارد تومان
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-stone-400">
                      <span>درآمد خالص سالانه معمارینو:</span>
                      <span className="font-mono font-bold text-emerald-400">
                        {(calculatedRevenue / 1000).toFixed(2)} میلیارد تومان
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {slideData.visualType === "financial_projections" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-mono text-stone-400 uppercase tracking-wider mb-1 flex items-center gap-2">
                    <BarChart2 className="h-4 w-4 text-emerald-400" />
                    نمودار پیش‌بینی درآمد پلتفرم (۳ ساله)
                  </h4>
                  {/* Dynamic Custom Bar Chart */}
                  <div className="h-32 flex items-end justify-around gap-2 pt-6 border-b border-stone-800 px-2">
                    {/* Year 1 */}
                    <div className="flex flex-col items-center w-full">
                      <span className="text-[10px] font-mono text-stone-400 mb-1">۸.۵ م.ت</span>
                      <div className="w-10 bg-amber-600/30 hover:bg-amber-600/50 rounded-t-md transition-all duration-300 border border-amber-600/50" style={{ height: '24px' }}></div>
                      <span className="text-[11px] font-sans text-stone-400 mt-1">سال اول</span>
                    </div>
                    {/* Year 2 */}
                    <div className="flex flex-col items-center w-full">
                      <span className="text-[10px] font-mono text-stone-300 mb-1">۴۲ م.ت</span>
                      <div className="w-10 bg-amber-500/60 hover:bg-amber-500/80 rounded-t-md transition-all duration-300 border border-amber-500" style={{ height: '64px' }}></div>
                      <span className="text-[11px] font-sans text-stone-400 mt-1">سال دوم</span>
                    </div>
                    {/* Year 3 */}
                    <div className="flex flex-col items-center w-full">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold mb-1">۱۵۵ م.ت</span>
                      <div className="w-10 bg-emerald-500 hover:bg-emerald-400 rounded-t-md transition-all duration-300 shadow-lg shadow-emerald-500/10" style={{ height: '110px' }}></div>
                      <span className="text-[11px] font-sans text-stone-400 mt-1">سال سوم</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-stone-400 leading-tight">
                    * ارقام بر اساس جذب متوسط ۱۸۰ پروژه فعال در ماه در سال سوم و گسترش جغرافیایی به ۴ کلان‌شهر ایران مدل شده است.
                  </div>
                </div>
              )}

              {slideData.visualType === "roadmap" && (
                <div className="space-y-3 font-mono text-xs">
                  <h4 className="text-xs font-mono text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-amber-500" />
                    مراحل توسعه استراتژیک
                  </h4>
                  <div className="relative border-r border-amber-500/30 pr-4 mr-2 space-y-4">
                    <div className="relative">
                      <div className="absolute -right-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                      <div className="text-amber-400 font-bold text-[11px]">فاز اول (تثبیت تهران)</div>
                      <p className="text-[10px] text-stone-400">جذب ۵۰ معمار نخبه، راه‌اندازی سورس تخمین قیمت هوشمند.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -right-[21px] top-1 w-2.5 h-2.5 rounded-full bg-stone-700"></div>
                      <div className="text-stone-300 font-bold text-[11px]">فاز دوم (تامین متریال)</div>
                      <p className="text-[10px] text-stone-400">اتصال تامین‌کنندگان خرد و شروع سیستم کمیسیون دکور.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -right-[21px] top-1 w-2.5 h-2.5 rounded-full bg-stone-700"></div>
                      <div className="text-stone-300 font-bold text-[11px]">فاز سوم (وام و لندتک)</div>
                      <p className="text-[10px] text-stone-400">تسهیل قراردادهای اقساطی بازسازی مسکن با همکاری بانک‌ها.</p>
                    </div>
                  </div>
                </div>
              )}

              {slideData.visualType === "competitive" && (
                <div className="space-y-3 text-xs">
                  <h4 className="text-xs font-mono text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-500" />
                    موانع ورود رقبا (Competitive Moat)
                  </h4>
                  <div className="space-y-2">
                    <div className="bg-stone-900 p-2.5 rounded border border-stone-850">
                      <span className="text-amber-500 font-bold">شبکه معماران تراز اول:</span>
                      <p className="text-[11px] text-stone-400 mt-1">اتصال آسان به جامعه نظام مهندسی و اساتید دانشگاهی تراز اول کشور.</p>
                    </div>
                    <div className="bg-stone-900 p-2.5 rounded border border-stone-850">
                      <span className="text-amber-500 font-bold">بیمه پروژه و تضمین حسن انجام کار:</span>
                      <p className="text-[11px] text-stone-400 mt-1">ایجاد سازوکار داوری فنی بی‌طرف که پاشنه آشیل تمام قراردادهای بازسازی ایران است.</p>
                    </div>
                  </div>
                </div>
              )}

              {slideData.visualType === "team" && (
                <div className="space-y-4 text-center">
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 inline-block">
                    <div className="font-bold text-amber-500 text-sm">پیشنهاد سرمایه‌گذاری راند بذری</div>
                    <div className="text-2xl font-mono font-black text-stone-100 mt-1">۱۵ میلیارد تومان</div>
                    <div className="text-xs text-stone-400 mt-1">در ازای ۱۲٪ سهام ممتاز پلتفرم</div>
                  </div>
                  <div className="text-[11px] text-stone-400 space-y-1">
                    <p>جهت دریافت بیزنس‌پلن تفصیلی و مدل مالی اکسل با ما در ارتباط باشید:</p>
                    <p className="font-mono text-stone-200">navidganjii@gmail.com</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls */}
      <div className="relative z-10 flex items-center justify-between mt-8 pt-4 border-t border-stone-800">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
            currentSlide === 0 
              ? "text-stone-600 bg-stone-900/40 cursor-not-allowed" 
              : "text-stone-300 bg-stone-800 hover:bg-stone-750 border border-stone-700"
          }`}
        >
          <ChevronRight className="h-4 w-4" />
          اسلاید قبلی
        </button>

        <div className="hidden md:flex gap-1.5">
          {slides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? "bg-amber-500 scale-125" : "bg-stone-750 hover:bg-stone-600"
              }`}
            ></button>
          ))}
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
            currentSlide === slides.length - 1 
              ? "text-stone-600 bg-stone-900/40 cursor-not-allowed" 
              : "text-stone-900 bg-amber-500 hover:bg-amber-400 font-medium"
          }`}
        >
          اسلاید بعدی
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
