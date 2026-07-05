import React, { useState } from "react";
import { 
  CheckCircle2, Clock, Shield, PlusCircle, AlertCircle, FileText, Send, 
  DollarSign, MapPin, Sparkles, PhoneCall, Check, Download, Camera, Lock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ActiveProject, ProjectMilestone } from "../types";

interface DashboardPanelProps {
  lang: "fa" | "en";
  activeProject: ActiveProject | null;
  signName: string;
  setSignName: (name: string) => void;
  onSignContract: () => void;
  onReleaseMilestone: (milestoneId: string) => void;
  triggerNotification: (msg: string) => void;
}

export default function DashboardPanel({
  lang, activeProject, signName, setSignName, onSignContract, onReleaseMilestone, triggerNotification
}: DashboardPanelProps) {
  
  // Site diary photo log states
  const [diaryLogs, setDiaryLogs] = useState<any[]>([
    { id: 1, date: "۱۴۰۵/۰۷/۱۲", title: "تخریب دیوار آشپزخانه و حمل نخاله", author: "علیرضا سمیعی (مجری)", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400", status: "تایید شده" },
    { id: 2, date: "۱۴۰۵/۰۷/۱۴", title: "لوله‌کشی ۵ لایه پکس آشپزخانه و تست فشار", author: "علیرضا سمیعی (مجری)", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400", status: "در انتظار تایید کارفرما" }
  ]);

  const [newDiaryTitle, setNewDiaryTitle] = useState("");
  const [newDiaryImage, setNewDiaryImage] = useState<string | null>(null);

  // Sync diary logs from backend on mount
  React.useEffect(() => {
    const fetchDiaryLogs = async () => {
      try {
        const response = await fetch("/api/projects");
        const data = await response.json();
        if (data.diaryLogs) {
          setDiaryLogs(data.diaryLogs);
        }
      } catch (err) {
        console.error("Error fetching diary logs:", err);
      }
    };
    fetchDiaryLogs();
  }, []);

  // Inspector checkmarks
  const [inspections, setInspections] = useState([
    { id: "isp-1", title: "تاییدیه فونداسیون و اسکلت", status: "approved", date: "۱۴۰۵/۰۷/۱۰" },
    { id: "isp-2", title: "ممیزی عایق کاری لوله‌های گرمایش", status: "pending", date: "-" },
    { id: "isp-3", title: "تست فشار لوله‌کشی گاز و آب", status: "approved", date: "۱۴۰۵/۰۷/۱۴" }
  ]);

  // Handle local diary image upload
  const handleDiaryImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewDiaryImage(reader.result as string);
        triggerNotification(lang === "fa" ? "تصویر گزارش کارگاهی آماده شد" : "Site progress photo loaded.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddDiaryLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiaryTitle) return;

    try {
      const response = await fetch("/api/diary-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newDiaryTitle,
          image: newDiaryImage || "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=400"
        })
      });
      const data = await response.json();
      if (data.success && data.diaryLogs) {
        setDiaryLogs(data.diaryLogs);
        setNewDiaryTitle("");
        setNewDiaryImage(null);
        triggerNotification(lang === "fa" ? "گزارش جدید کارگاه در لاگ روزانه ثبت شد." : "Site diary log entry recorded successfully.");
      }
    } catch (err) {
      console.error("Error creating diary log:", err);
    }
  };

  const handleApproveDiaryLog = (id: number) => {
    setDiaryLogs(diaryLogs.map(log => log.id === id ? { ...log, status: "تایید شده" } : log));
    triggerNotification(lang === "fa" ? "گزارش کارگاه توسط کارفرما تایید گردید." : "Site diary entry approved.");
  };

  const handleDownloadInvoice = () => {
    triggerNotification(lang === "fa" ? "فایل فاکتور رسمی با فرمت PDF صادر شد و دانلود گردید." : "Official PDF invoice downloaded successfully.");
    window.print();
  };

  if (!activeProject) {
    return (
      <div className="text-center py-20 bg-slate-50 dark:bg-stone-950 rounded-[2rem] border border-slate-150 dark:border-stone-900 text-right" dir="rtl">
        <div className="max-w-md mx-auto space-y-4 text-center">
          <AlertCircle className="h-12 w-12 text-slate-350 mx-auto mb-2" />
          <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">پروژه فعالی در جریان نیست</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            داشبورد مدیریت پروژه یکپارچه پس از تایید نهایی و پذیرش یکی از پیشنهادهای قیمت در تب مناقصه فعال خواهد شد. شما می‌توانید در بخش مناقصه پروژه‌ای را تایید کنید.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* 1. Dashboard Title Block */}
      <div className="bg-slate-900 text-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 left-1/3 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent opacity-60 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-ping"></span>
              <span className="text-[10px] font-mono text-orange-400 uppercase tracking-widest font-extrabold">Active Project Dashboard</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black">اتاق عملیات مدیریت و کنترل کیفی کارگاه</h2>
            <p className="text-xs text-slate-400 mt-1">پیگیری زنده مراحل ساخت، آزادسازی مبالغ پیمانکاری و امضای الکترونیک امن</p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 shrink-0">
            <img className="w-12 h-12 rounded-full object-cover border-2 border-orange-500" src={activeProject.assignedArchitect.avatar} alt="Architect" />
            <div>
              <span className="text-[10px] text-slate-400 block">معمار و امین ناظر پروژه:</span>
              <strong className="text-xs font-bold text-slate-100">{activeProject.assignedArchitect.name}</strong>
              <span className="text-[9px] text-orange-400 block mt-0.5">پایه ۱ نظام مهندسی</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Digital Contract Signing Interface */}
      {!activeProject.contractSigned ? (
        <div className="bg-amber-500/5 dark:bg-amber-500/5 p-6 rounded-3xl border border-amber-500/30 max-w-2xl mx-auto space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 mt-1 shrink-0">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-amber-700 dark:text-amber-400">تنفیذ و امضای دیجیتال موافقت‌نامه بازسازی</h3>
              <p className="text-xs text-slate-500 dark:text-stone-300 mt-1 leading-relaxed">
                کل مبالغ پرداختی شما طبق قانون در حساب امانی واسط معمارینو مسدود می‌شود. برای شروع کارگاه لزوماً سند پیمان زیر را با درج امضا امضا کنید.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-stone-950 p-4 rounded-xl text-[10px] text-slate-600 dark:text-stone-400 space-y-2.5 border border-slate-150 dark:border-stone-850 font-mono max-h-[140px] overflow-y-auto">
            <p><strong>ماده ۱: موضوع قرارداد</strong></p>
            <p>موضوع پیمان عبارت است از طراحی کانسپت معماری لوکس، ارائه نقشه‌های فاز ۲ اجرایی، دکوراسیون داخلی و نظارت عالیه کارگاهی بر فرآیند نوسازی بنای {activeProject.registration.projectType} به متراژ {activeProject.registration.area} مترمربع واقع در {activeProject.registration.city}.</p>
            <p><strong>ماده ۲: حساب پرداخت امن واسط معمارینو (Escrow Assurance)</strong></p>
            <p>کل مبلغ حق‌الزحمه معمار در صندوق امانی پلتفرم تا زمان تایید هر فاز از سوی کارفرما بر مبنای رضایت طرفین مسدود خواهد شد. معمارینو به عنوان داور مرضی‌الطرفین حق بازرسی و داوری کارگاه را داراست.</p>
          </div>

          <div className="flex items-center gap-3 flex-col sm:flex-row pt-2 text-xs">
            <div className="w-full">
              <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">درج امضا (نام و نام‌خانوادگی شما):</label>
              <input 
                type="text" 
                value={signName}
                onChange={(e) => setSignName(e.target.value)}
                placeholder="مثال: دکتر نوید گنجی"
                className="w-full bg-white dark:bg-stone-950 border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 text-slate-800 dark:text-stone-100 placeholder-slate-400 focus:border-amber-500 focus:outline-none font-bold text-center"
              />
            </div>
            <button 
              onClick={onSignContract}
              className="w-full sm:w-auto self-end px-6 py-2.5 bg-amber-500 text-slate-950 rounded-lg font-black hover:bg-amber-400 transition-colors shrink-0 cursor-pointer"
            >
              امضا دیجیتال قرارداد
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20 text-center text-xs max-w-xl mx-auto flex items-center justify-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          <div className="text-slate-700 dark:text-stone-300">
            موافقت‌نامه حقوقی با اثر انگشت الکترونیکی معمارینو در کلان‌شهر <strong className="text-emerald-600 font-black">[{activeProject.registration.city}]</strong> تنفیذ گردید.
            <span className="text-[10px] text-slate-400 block mt-0.5">شناسه امضا: {activeProject.signatureDate} - SEC-SIGN-{activeProject.id.slice(-6)}</span>
          </div>
        </div>
      )}

      {/* 3. Gantt Chart Timeline (Execution Phases) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Gantt Milestones List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Clock className="h-4.5 w-4.5 text-orange-500" />
            مراحل گانت‌چارت و وضعیت صندوق پرداخت امانی (Escrow Pool)
          </h3>

          <div className="space-y-3">
            {activeProject.milestones.map((ms) => (
              <div 
                key={ms.id}
                className={`p-4 rounded-2xl border transition-all ${
                  ms.status === "completed" 
                    ? "bg-emerald-500/5 border-emerald-500/20" 
                    : ms.status === "in_progress"
                    ? "bg-amber-500/5 border-amber-500/30 ring-1 ring-amber-500/10"
                    : "bg-white dark:bg-stone-900 border-slate-150 dark:border-stone-850"
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        ms.status === "completed" 
                          ? "bg-emerald-500/10 text-emerald-600" 
                          : ms.status === "in_progress"
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-slate-100 text-slate-500"
                      }`}>
                        {ms.status === "completed" ? "تایید و تسویه شده" : ms.status === "in_progress" ? "کارگاه فیزیکی فعال" : "فازهای آتی"}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">مهلت تحویل نقشه: {ms.dueDate}</span>
                    </div>
                    <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">{ms.title}</h4>
                    <p className="text-[10px] text-slate-500 leading-relaxed max-w-md">{ms.description}</p>
                  </div>

                  <div className="text-left shrink-0">
                    <span className="text-[9px] text-slate-400 block">ارزش فاز در حساب امن:</span>
                    <strong className="text-xs font-black text-orange-600 dark:text-amber-400">
                      {(ms.cost).toLocaleString("fa-IR")} تومان
                    </strong>
                  </div>
                </div>

                {ms.status === "in_progress" && (
                  <div className="mt-4 pt-3 border-t border-slate-150 dark:border-stone-850 flex justify-between items-center text-xs flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 text-amber-600 bg-amber-500/5 px-2 py-1 rounded-lg">
                      <Lock className="h-3.5 w-3.5" />
                      <span>کل مبلغ در بیمه واسط معمارینو است.</span>
                    </div>
                    <button 
                      onClick={() => onReleaseMilestone(ms.id)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-black transition-colors cursor-pointer"
                    >
                      تایید کار و آزادسازی مبلغ این فاز
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Diary & Inspection (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Inspection Checks */}
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Shield className="h-4.5 w-4.5 text-emerald-500" />
              تاییدیه و چک‌لیست مهندس ناظر مقیم
            </h3>

            <div className="space-y-3 text-[11px] font-bold">
              {inspections.map((isp) => (
                <div key={isp.id} className="flex justify-between items-center p-2 rounded-xl bg-slate-50 dark:bg-stone-950 border border-slate-150">
                  <span className="text-slate-600 dark:text-stone-300">{isp.title}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] ${
                    isp.status === "approved" 
                      ? "bg-emerald-500/10 text-emerald-600" 
                      : "bg-amber-500/10 text-amber-600"
                  }`}>
                    {isp.status === "approved" ? `تایید ${isp.date}` : "در حال نمونه‌گیری"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Construction Progress summary */}
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-3">
            <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">درصد کل پیشرفت کار دیزاین:</h3>
            <div className="w-full h-2 bg-slate-100 dark:bg-stone-950 rounded-full overflow-hidden mt-1.5 border">
              <div 
                className="bg-gradient-to-l from-orange-500 to-amber-400 h-full transition-all duration-300"
                style={{ width: `${activeProject.progressPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-bold">
              <span>{activeProject.progressPercent}٪ پیشرفت فیزیکی</span>
              <span>۱۰۰٪ تکمیل نقشه فاز ۱</span>
            </div>
          </div>

        </div>

      </div>

      {/* 4. Interactive Site Diary & Daily Logger (Master feature) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        
        {/* Diary entry form (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
          <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Camera className="h-4.5 w-4.5 text-orange-500" />
            درج گزارش روزانه کارگاه (ویژه کارفرما/مجری)
          </h3>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            برای بایگانی همیشگی و رفع تعارضات با معمار، عکس‌های زنده سیمان‌کاری، لوله‌کشی و سرامیک‌کاری کارگاه را ثبت کنید.
          </p>

          <form onSubmit={handleAddDiaryLog} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">شرح کارهای فیزیکی انجام شده امروز:</label>
              <input 
                type="text" 
                value={newDiaryTitle}
                onChange={(e) => setNewDiaryTitle(e.target.value)}
                placeholder="مثال: بارگذاری کاشی تبریز، تکمیل عایق سرویس‌ها، ..."
                className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2.5 bg-slate-50 dark:bg-stone-950 text-slate-800 dark:text-stone-100 font-bold"
                required
              />
            </div>

            {/* Photo upload component inside diary */}
            <div>
              <label className="block text-slate-700 dark:text-stone-300 font-bold mb-1.5">عکس پیشرفت امروز کارگاه:</label>
              {!newDiaryImage ? (
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:bg-slate-50 transition-colors relative cursor-pointer">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleDiaryImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Camera className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-500 font-bold block">انتخاب تصویر پیشرفت کارگاه</span>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden max-h-[120px] flex items-center justify-center bg-black">
                  <img src={newDiaryImage} alt="Site preview" className="max-h-[120px] object-contain w-full" />
                  <button 
                    type="button" 
                    onClick={() => setNewDiaryImage(null)}
                    className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/80 text-white"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-slate-900 text-white rounded-lg font-black text-xs transition-colors cursor-pointer"
            >
              ثبت گزارش در پورتال زمانی کارگاه
            </button>
          </form>
        </div>

        {/* Live Diary Timeline List (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900 space-y-4 max-h-[420px] overflow-y-auto">
          <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">دفترچه لاگ‌های تصویری فعال کارگاه</h3>
          
          <div className="space-y-4">
            {diaryLogs.map((log) => (
              <div key={log.id} className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-slate-150 flex gap-4 text-xs">
                <img src={log.image} alt="Diary" className="w-20 h-20 rounded-xl object-cover shrink-0" />
                <div className="space-y-1.5 flex-1 text-right">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-slate-400 font-bold">{log.date} - توسط {log.author}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                      log.status === "تایید شده" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <strong className="text-xs text-slate-800 dark:text-stone-200 block">{log.title}</strong>
                  
                  {log.status !== "تایید شده" && (
                    <div className="pt-2 text-left">
                      <button 
                        onClick={() => handleApproveDiaryLog(log.id)}
                        className="px-2.5 py-1 bg-orange-500 text-white rounded text-[9px] font-bold"
                      >
                        تایید نهایی گزارش کارگاه
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. Invoices & Secure Billing Portal (Direct printing integration) */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-[2rem] border border-slate-200/80 dark:border-stone-800 space-y-6">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-orange-500" />
              صورت‌حساب مالی و فاکتور رسمی معمارینو
            </h3>
            <p className="text-[10px] text-slate-400">کد ثبتی فاکتور امانی: TAX-REG-1405-{activeProject.id.slice(-6)}</p>
          </div>
          <button 
            onClick={handleDownloadInvoice}
            className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-[10px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            دانلود و پرینت فاکتور لوکس چاپی
          </button>
        </div>

        {/* Invoice Grid Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-right">
          <div className="space-y-1 p-3 bg-slate-50 dark:bg-stone-950 rounded-xl border border-slate-150">
            <span className="text-slate-400 block">مشخصات خریدار (کارفرما):</span>
            <strong className="text-slate-800 dark:text-stone-200 block">{signName || "کارفرمای مهمان معمارینو"}</strong>
            <span className="text-slate-500 block">پروژه: {activeProject.registration.projectType} ({activeProject.registration.city})</span>
          </div>
          <div className="space-y-1 p-3 bg-slate-50 dark:bg-stone-950 rounded-xl border border-slate-150">
            <span className="text-slate-400 block">مشخصات فروشنده (مجری):</span>
            <strong className="text-slate-800 dark:text-stone-200 block">{activeProject.assignedArchitect.name}</strong>
            <span className="text-slate-500 block">پروانه نظام مهندسی: {activeProject.assignedArchitect.id}</span>
          </div>
          <div className="space-y-1 p-3 bg-slate-50 dark:bg-stone-950 rounded-xl border border-slate-150">
            <span className="text-slate-400 block">تضمین‌کننده و واسط مالی:</span>
            <strong className="text-slate-800 dark:text-stone-200 block">پلتفرم مدیریت پروژه معمارینو (کد ثبتی ۱۴۰۵)</strong>
            <span className="text-emerald-500 block font-bold">● وضعیت صندوق: بیمه امانی واسط</span>
          </div>
        </div>

        {/* Totals Calculation */}
        <div className="border-t border-slate-100 dark:border-stone-850 pt-4 text-xs font-bold text-slate-700 dark:text-stone-300">
          <div className="space-y-2 max-w-sm mr-auto text-left">
            <div className="flex justify-between">
              <span>کل مبلغ حق طراحی و نظارت:</span>
              <span className="font-mono">{activeProject.milestones.reduce((acc, m) => acc + m.cost, 0).toLocaleString("fa-IR")} تومان</span>
            </div>
            <div className="flex justify-between text-slate-400 text-[10px]">
              <span>مالیات بر ارزش افزوده (۰٪ پلتفرم):</span>
              <span className="font-mono">۰ تومان</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 text-sm text-slate-900 dark:text-slate-100 font-black">
              <span>جمع کل پرداختی مسدود شده:</span>
              <span className="font-mono text-orange-600 dark:text-amber-400">{activeProject.milestones.reduce((acc, m) => acc + m.cost, 0).toLocaleString("fa-IR")} تومان</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
