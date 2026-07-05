import React, { useState } from "react";
import { 
  Briefcase, MapPin, Send, AlertCircle, FileText, CheckCircle2,
  DollarSign, Clock, Users, Shield, PlusCircle, ArrowLeft, MessageSquare 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectRegistration, Bid } from "../types";

interface MarketplacePanelProps {
  lang: "fa" | "en";
  projects: ProjectRegistration[];
  selectedProject: ProjectRegistration | null;
  onSelectProject: (p: ProjectRegistration) => void;
  bids: Bid[];
  onOpenNewProject: () => void;
  onAcceptBid: (bid: Bid) => void;
  onNegotiateBid: (bidId: string, text: string, newPrice: number, newDuration: number) => void;
  triggerNotification: (msg: string) => void;
}

export default function MarketplacePanel({ 
  lang, projects, selectedProject, onSelectProject, bids, 
  onOpenNewProject, onAcceptBid, onNegotiateBid, triggerNotification 
}: MarketplacePanelProps) {
  
  // Negotiation form state
  const [negoId, setNegoId] = useState<string | null>(null);
  const [negoText, setNegoText] = useState("");
  const [negoPrice, setNegoPrice] = useState(0);
  const [negoDuration, setNegoDuration] = useState(30);

  const activeProjectBids = selectedProject 
    ? bids.filter((b) => b.projectId === selectedProject.id) 
    : [];

  const handleStartNego = (bid: Bid) => {
    setNegoId(bid.id);
    setNegoPrice(bid.proposedPrice);
    setNegoDuration(bid.proposedDuration);
    setNegoText("");
  };

  const handleSendNegotiation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!negoId) return;

    onNegotiateBid(negoId, negoText, negoPrice, negoDuration);
    triggerNotification(lang === "fa" ? "پیشنهاد متقابل ارسال شد. سیستم در حال شبیه‌سازی پاسخ معمار..." : "Counter-offer sent. Architect is reviewing...");
    
    // Simulate auto architect response
    setTimeout(() => {
      triggerNotification(lang === "fa" ? "معمار پیشنهاد متقابل شما را بررسی کرد و پذیرفت! آماده امضای قرارداد شوید." : "Architect approved your terms!");
    }, 3000);

    setNegoId(null);
    setNegoText("");
  };

  return (
    <div className="space-y-8 text-right animate-fade-in" dir="rtl">
      
      {/* 1. Header with call to action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-stone-50 dark:bg-stone-950 p-6 rounded-3xl border border-slate-150 dark:border-stone-900">
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-orange-500" />
            سامانه مناقصه پروژه‌های معماری و بازسازی
          </h2>
          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
            {lang === "fa" 
              ? "ملک خود را ثبت کنید تا طراحان ارشد تایید شده، پروپوزال فنی و مالی دقیق جهت رقابت ارسال کنند."
              : "List your property to receive technical proposals from vetted architectural firms."}
          </p>
        </div>
        <button 
          onClick={onOpenNewProject}
          className="px-5 py-3 bg-slate-900 hover:bg-orange-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 rounded-2xl font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          ثبت آگهی مناقصه پروژه جدید
        </button>
      </div>

      {/* 2. Dual-column matching interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Registered projects list (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 space-y-4">
          <h3 className="text-xs font-black text-slate-900 dark:text-slate-100">پروژه‌های باز ثبت شده شما</h3>
          
          {projects.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-2xl">
              <AlertCircle className="h-8 w-8 text-slate-350 mx-auto mb-2" />
              <p className="text-[10px] text-slate-400 font-bold">هنوز پروژه‌ای ثبت نکرده‌اید.</p>
              <button 
                onClick={onOpenNewProject}
                className="mt-3 text-[10px] font-black text-orange-600 underline"
              >
                ثبت اولین پروژه مسکونی
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.map((proj) => {
                const projectBidsCount = bids.filter((b) => b.projectId === proj.id).length;
                return (
                  <div 
                    key={proj.id}
                    onClick={() => onSelectProject(proj)}
                    className={`p-4 rounded-2xl border text-right cursor-pointer transition-all ${
                      selectedProject?.id === proj.id 
                        ? "bg-slate-50 dark:bg-stone-950 border-orange-500 ring-1 ring-orange-500/10" 
                        : "bg-white dark:bg-stone-900 border-slate-150 dark:border-stone-800 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="text-[9px] font-bold bg-slate-100 dark:bg-stone-950 px-2 py-0.5 rounded text-slate-600 dark:text-stone-300">
                        {proj.projectType}
                      </span>
                      <span className="text-[9px] text-emerald-600 font-bold bg-emerald-500/5 px-2 py-0.5 rounded-full">
                        {projectBidsCount} آفر فعال
                      </span>
                    </div>

                    <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">بازسازی {proj.area} متری در {proj.city}</h4>
                    
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mt-3 border-t border-slate-100 dark:border-stone-850 pt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {proj.city}، {proj.district || "نامشخص"}
                      </span>
                      <span className="font-mono text-orange-600 dark:text-amber-400">
                        بودجه: {(proj.budget / 1000000).toLocaleString("fa-IR")} م.ت
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Live bids on selected project (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {selectedProject ? (
            <div className="space-y-5">
              
              {/* Project brief card */}
              <div className="p-5 bg-slate-50 dark:bg-stone-950 rounded-2xl border border-slate-150 dark:border-stone-900 text-right space-y-3">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-200 dark:border-stone-850 pb-2.5">
                  <div>
                    <span className="text-[9px] font-mono text-orange-500 uppercase tracking-wider font-bold">Currently Inspecting Project</span>
                    <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
                      پروژه {selectedProject.projectType} ({selectedProject.style} - {selectedProject.area} متر)
                    </h3>
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] text-slate-400 block">بودجه برآوردی کارفرما:</span>
                    <strong className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                      {(selectedProject.budget).toLocaleString("fa-IR")} تومان
                    </strong>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  <strong>توضیحات تکمیلی ملک:</strong> {selectedProject.description}
                </p>
              </div>

              {/* Bids List Header */}
              <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Users className="h-4.5 w-4.5 text-orange-500" />
                لیست پیشنهادات مناقصه معماران و پیمانکاران
              </h3>

              {/* Bids cards */}
              {activeProjectBids.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 dark:bg-stone-950 rounded-3xl border border-slate-150 dark:border-stone-900">
                  <AlertCircle className="h-10 w-10 text-slate-350 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-600 dark:text-stone-300">در حال دریافت آفرها از طرف سیستم...</p>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto">معماران تایید شده ما در حین تحلیل داده‌های ملک شما برای ارائه رقابتی‌ترین قیمت هستند.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeProjectBids.map((bid) => (
                    <div 
                      key={bid.id}
                      className="p-5 bg-white dark:bg-stone-900 rounded-3xl border border-slate-200/80 dark:border-stone-800 relative overflow-hidden text-right shadow-xs hover:border-slate-350"
                    >
                      {/* Bidder Card Header */}
                      <div className="flex justify-between items-start gap-4 border-b border-slate-150 dark:border-stone-850 pb-3 mb-3">
                        <div className="flex gap-3">
                          <img src={bid.architectAvatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover border" />
                          <div>
                            <strong className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1">
                              {bid.architectName}
                              <Shield className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10" />
                            </strong>
                            <span className="text-[9px] text-slate-500 block">معمار ارشد همکار معمارینو</span>
                          </div>
                        </div>

                        <div className="text-left shrink-0">
                          <span className="text-[9px] text-slate-400 block">بودجه پیشنهادی طراحی:</span>
                          <strong className="text-xs font-black text-orange-600 dark:text-amber-400">
                            {(bid.proposedPrice).toLocaleString("fa-IR")} تومان
                          </strong>
                          <span className="text-[9px] text-slate-400 block mt-0.5">زمان تحویل فاز ۱: {bid.proposedDuration} روز</span>
                        </div>
                      </div>

                      {/* Proposal text */}
                      <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-4">
                        {bid.proposalText}
                      </p>

                      {/* Interactive Actions */}
                      <div className="flex gap-2 justify-end pt-3 border-t border-slate-150 dark:border-stone-850">
                        <button 
                          onClick={() => handleStartNego(bid)}
                          className="px-3 py-2 bg-slate-50 dark:bg-stone-950 hover:bg-slate-100 border border-slate-200 dark:border-stone-850 text-slate-700 dark:text-stone-300 text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          مذاکره و آفر متقابل
                        </button>
                        
                        <button 
                          onClick={() => onAcceptBid(bid)}
                          className="px-4 py-2 bg-slate-900 hover:bg-emerald-500 text-white dark:bg-amber-500 dark:hover:bg-emerald-500 dark:text-slate-950 dark:hover:text-white text-[10px] font-black rounded-lg transition-all cursor-pointer flex items-center gap-1"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          تایید و امضای رسمی قرارداد
                        </button>
                      </div>

                      {/* NEGOTIATION FORM EXPANSION */}
                      <AnimatePresence>
                        {negoId === bid.id && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 pt-4 border-t border-dashed border-slate-200 dark:border-stone-800"
                          >
                            <form onSubmit={handleSendNegotiation} className="space-y-4 bg-slate-50 dark:bg-stone-950 p-4 rounded-2xl border border-slate-150 dark:border-stone-900">
                              <h4 className="text-[10px] font-black text-slate-800 dark:text-slate-100">فرم ارسال آفر متقابل به {bid.architectName}:</h4>
                              
                              <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>
                                  <label className="block text-slate-500 font-bold mb-1">قیمت پیشنهادی جدید شما (تومان):</label>
                                  <input 
                                    type="number" 
                                    value={negoPrice}
                                    onChange={(e) => setNegoPrice(Number(e.target.value))}
                                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2 bg-white dark:bg-stone-900 text-slate-800 dark:text-stone-200 font-bold text-center"
                                  />
                                </div>
                                <div>
                                  <label className="block text-slate-500 font-bold mb-1">زمان تحویل درخواستی (روز):</label>
                                  <input 
                                    type="number" 
                                    value={negoDuration}
                                    onChange={(e) => setNegoDuration(Number(e.target.value))}
                                    className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2 bg-white dark:bg-stone-900 text-slate-800 dark:text-stone-200 font-bold text-center"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-slate-500 font-bold mb-1">پیام شما به طراح:</label>
                                <textarea 
                                  value={negoText}
                                  onChange={(e) => setNegoText(e.target.value)}
                                  rows={2}
                                  placeholder="مثلاً: با تشکر از پروپوزال، در صورت کاهش حق طراحی به میزان اعلامی، قرارداد همین امروز منعقد خواهد شد..."
                                  className="w-full border border-slate-200 dark:border-stone-800 rounded-lg p-2 bg-white dark:bg-stone-900 text-slate-800 dark:text-stone-200"
                                  required
                                ></textarea>
                              </div>

                              <div className="flex gap-2 justify-end">
                                <button 
                                  type="button" 
                                  onClick={() => setNegoId(null)}
                                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-[10px]"
                                >
                                  انصراف
                                </button>
                                <button 
                                  type="submit" 
                                  className="px-4 py-1.5 bg-orange-500 text-white hover:bg-orange-600 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                >
                                  ارسال پیشنهاد متقابل
                                  <Send className="h-3 w-3" />
                                </button>
                              </div>
                            </form>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  ))}
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 dark:bg-stone-950 rounded-3xl border border-slate-150 dark:border-stone-900">
              <AlertCircle className="h-12 w-12 text-slate-350 mx-auto mb-3" />
              <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">پروژه‌ای انتخاب نشده است</h4>
              <p className="text-xs text-slate-500 mt-1.5 max-w-sm mx-auto">
                از منوی سمت راست یک پروژه را انتخاب کنید تا پیشنهادهای قیمت تخصصی معماران و فازبندی‌های مربوطه صادر گردد.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
