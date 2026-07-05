import React, { useState, useEffect } from "react";
import { 
  Home, Sparkles, Calendar, Briefcase, Clock, Wrench, ShoppingBag, 
  BookOpen, Settings, AlertCircle, Play, Info, Layers, CheckCircle2,
  PhoneCall, Users, Star, PlusCircle, Check, X, Shield, ChevronLeft, Volume2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockArchitects } from "./data/architects";
import { Architect, ProjectRegistration, Bid, ActiveProject, ProjectMilestone } from "./types";

// Import Modular Panels
import AIPanel from "./components/AIPanel";
import DirectoryPanel from "./components/DirectoryPanel";
import MarketplacePanel from "./components/MarketplacePanel";
import DashboardPanel from "./components/DashboardPanel";
import SuppliersPanel from "./components/SuppliersPanel";
import CommunityPanel from "./components/CommunityPanel";
import AdminPanel from "./components/AdminPanel";
import InvestorDeck from "./components/InvestorDeck";

function formatBoldText(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-slate-950 font-extrabold">{part}</strong> : part);
}

// Light-weight custom markdown parser for beautiful rendering of Gemini responses
function renderMarkdown(text: string) {
  if (!text) return null;
  const lines = text.split("\n");

  return (
    <div className="space-y-2.5 text-right leading-relaxed text-slate-800 font-sans">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        
        // Headers
        if (trimmed.startsWith("###")) {
          return (
            <h4 key={idx} className="text-sm font-bold text-slate-900 mt-4 mb-2 flex items-center gap-1.5 border-r-4 border-orange-500 pr-2">
              {trimmed.replace("###", "").trim()}
            </h4>
          );
        }
        if (trimmed.startsWith("##")) {
          return (
            <h3 key={idx} className="text-base font-extrabold text-slate-900 mt-5 mb-2.5 border-b border-slate-200 pb-1">
              {trimmed.replace("##", "").trim()}
            </h3>
          );
        }
        if (trimmed.startsWith("#")) {
          return (
            <h2 key={idx} className="text-lg font-black text-slate-900 mt-6 mb-3">
              {trimmed.replace("#", "").trim()}
            </h2>
          );
        }

        // Table formatting
        if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
          const cells = trimmed.split("|").map(c => c.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
          if (trimmed.includes("---")) return null; // skip markdown divider lines
          
          return (
            <div key={idx} className="overflow-x-auto my-2 rounded-lg border border-slate-150 bg-white">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {cells.map((cell, cIdx) => (
                      <th key={cIdx} className="p-2 text-xs font-bold text-slate-800">{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-slate-50/50">
                    {cells.map((cell, cIdx) => (
                      <td key={cIdx} className="p-2 text-xs text-slate-650 font-mono">{cell}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          );
        }

        // Bullet lists
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const cleanText = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 pr-2 text-xs md:text-sm">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 shrink-0"></span>
              <span className="text-slate-700">{formatBoldText(cleanText)}</span>
            </div>
          );
        }

        // Empty lines
        if (trimmed === "") return <div key={idx} className="h-1"></div>;
        
        // Standard paragraphs
        return (
          <p key={idx} className="text-xs md:text-sm text-slate-700">
            {formatBoldText(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<"fa" | "en">("fa");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [notification, setNotification] = useState<string | null>(null);
  
  // Modals & form state
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjType, setNewProjType] = useState("طراحی ویلا دوبلکس");
  const [newProjArea, setNewProjArea] = useState(150);
  const [newProjCity, setNewProjCity] = useState("تهران");
  const [newProjBudget, setNewProjBudget] = useState(1000000000);
  const [newProjStyle, setNewProjStyle] = useState("مدرن");
  const [newProjTimeline, setNewProjTimeline] = useState("۳ ماه");
  const [newProjDesc, setNewProjDesc] = useState("");

  // Projects & Bidding database state
  const [projects, setProjects] = useState<ProjectRegistration[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectRegistration | null>(null);
  const [activeProject, setActiveProject] = useState<ActiveProject | null>(null);
  const [signName, setSignName] = useState("");

  // Fetch all stateful data from backend
  const fetchBackendData = async () => {
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();
      if (data.projects) {
        setProjects(data.projects);
        // Automatically select the first project if none is selected
        if (data.projects.length > 0 && !selectedProject) {
          setSelectedProject(data.projects[0]);
        } else if (data.projects.length > 0 && selectedProject) {
          const stillExists = data.projects.find((p: any) => p.id === selectedProject.id);
          if (stillExists) {
            setSelectedProject(stillExists);
          } else {
            setSelectedProject(data.projects[0]);
          }
        }
      }
      if (data.bids) setBids(data.bids);
      setActiveProject(data.activeProject || null);
    } catch (err) {
      console.error("Error fetching project data from backend:", err);
    }
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    // Play subtle interface click audio synth to enhance sensory experience
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {}
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Handle registering a new project in the database
  const handleRegisterProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: newProjType,
          area: newProjArea,
          city: newProjCity,
          budget: newProjBudget,
          style: newProjStyle,
          timeline: newProjTimeline,
          description: newProjDesc || "درخواست بررسی و برآورد قیمت"
        })
      });
      const resData = await response.json();
      if (resData.success) {
        await fetchBackendData();
        setShowProjectModal(false);
        setNewProjDesc("");
        
        // Switch to Bidding tab
        setCurrentTab("bidding");
        triggerNotification(lang === "fa" ? "آگهی مناقصه شما منتشر شد و اولین پروپوزال معمار صادر گردید." : "Bidding project listed successfully.");
      }
    } catch (err) {
      console.error("Error creating project:", err);
      triggerNotification(lang === "fa" ? "خطا در ثبت آگهی مناقصه" : "Error creating project");
    }
  };

  // Negotiating a bid in the backend
  const handleNegotiateBid = async (bidId: string, text: string, newPrice: number, newDuration: number) => {
    try {
      const response = await fetch(`/api/projects/${selectedProject?.id}/negotiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bidId,
          proposedPrice: newPrice,
          proposedDuration: newDuration,
          proposalText: text
        })
      });
      const resData = await response.json();
      if (resData.success) {
        await fetchBackendData();
      }
    } catch (err) {
      console.error("Error negotiating bid:", err);
    }
  };

  // Accepting a Bid (Spawns active project on server)
  const handleAcceptBid = async (bid: Bid) => {
    try {
      const response = await fetch(`/api/projects/${bid.projectId}/accept-bid`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bidId: bid.id })
      });
      const resData = await response.json();
      if (resData.success) {
        await fetchBackendData();
        setCurrentTab("dashboard");
        triggerNotification(lang === "fa" ? "آفر معمار پذیرفته شد! پیش‌نویس قرارداد مسدود گردید. لطفاً آن را امضا کنید." : "Bid accepted! View escrow contract draft.");
      }
    } catch (err) {
      console.error("Error accepting bid:", err);
    }
  };

  const handleSignContract = async () => {
    if (!activeProject) return;
    try {
      const response = await fetch(`/api/projects/${activeProject.registration.id}/sign`, {
        method: "POST"
      });
      const resData = await response.json();
      if (resData.success) {
        await fetchBackendData();
        triggerNotification(lang === "fa" ? "قرارداد به صورت رسمی با امضای دیجیتال شما منعقد گردید!" : "Contract digitally signed.");
      }
    } catch (err) {
      console.error("Error signing contract:", err);
    }
  };

  const handleReleaseMilestone = async (milestoneId: string) => {
    if (!activeProject) return;
    try {
      const response = await fetch(`/api/projects/${activeProject.registration.id}/milestones/${milestoneId}/pay`, {
        method: "POST"
      });
      const resData = await response.json();
      if (resData.success) {
        await fetchBackendData();
        triggerNotification(lang === "fa" ? "مبلغ امانی با موفقیت تایید و به حساب معمار واریز گردید." : "Escrow fund released to architect successfully.");
      }
    } catch (err) {
      console.error("Error releasing milestone:", err);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-stone-950 text-stone-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* 1. TOP PREMIUM HEADER BAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-opacity-80 border-b border-slate-200/50 dark:border-stone-900/50 px-4 md:px-8 py-3.5 flex justify-between items-center transition-all bg-white dark:bg-stone-950/80">
        
        {/* Brand Logo & Lang switcher (RTL placement support) */}
        <div className="flex items-center gap-4">
          <div 
            onClick={() => setCurrentTab("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-black text-sm shadow-md group-hover:scale-102 transition-transform">
              M
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-orange-500 transition-colors">
                {lang === "fa" ? "معمارینو | MEMARINO" : "ARCHITECTA PLATFORM"}
              </h1>
              <span className="text-[9px] text-slate-400 block -mt-0.5">SaaS & Architect Booking App</span>
            </div>
          </div>

          {/* Quick Pitch slide deck trigger */}
          <button 
            onClick={() => setCurrentTab("deck")}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-full text-[9px] font-bold cursor-pointer transition-colors"
          >
            <Layers className="h-3 w-3" />
            {lang === "fa" ? "پرزنتیشن جذب سرمایه استارتاپ" : "Pitch Slide Deck"}
          </button>
        </div>

        {/* Mid Navigation Tabs (Desktop view) */}
        <nav className="hidden lg:flex items-center gap-1 text-xs">
          {[
            { id: "home", label: "خانه و بستر هوشمند", icon: Home },
            { id: "directory", label: "نوبت‌دهی معماران", icon: Calendar },
            { id: "bidding", label: "بازارچه مناقصات", icon: Briefcase },
            { id: "dashboard", label: "مدیریت کارگاه و امانی", icon: Clock },
            { id: "suppliers", label: "فروشگاه مصالح لوکس", icon: ShoppingBag },
            { id: "community", label: "مقررات و تالار گفتگو", icon: BookOpen },
            { id: "admin", label: "کنسول مدیریت پلتفرم", icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`px-3 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive 
                    ? "bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-black" 
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-stone-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Global Controls & Toggles (Theme, Lang, Action button) */}
        <div className="flex items-center gap-3">
          
          {/* Lang Selector */}
          <button 
            onClick={() => {
              setLang(lang === "fa" ? "en" : "fa");
              triggerNotification(lang === "fa" ? "Language changed to English" : "زبان به فارسی تغییر یافت");
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-stone-800 hover:bg-slate-100 dark:hover:bg-stone-900 text-[10px] font-black cursor-pointer"
          >
            {lang === "fa" ? "EN" : "FA"}
          </button>

          {/* Theme Selector */}
          <button 
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              triggerNotification(theme === "dark" ? "حالت روشن فعال شد." : "Dark mode activated.");
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-stone-800 hover:bg-slate-100 dark:hover:bg-stone-900 text-xs cursor-pointer"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* Post project call to action */}
          <button 
            onClick={() => setShowProjectModal(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-orange-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 rounded-xl font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            <span className="hidden sm:inline">{lang === "fa" ? "ثبت مناقصه" : "Post Project"}</span>
          </button>
        </div>

      </header>

      {/* 2. LIVE NOTIFICATION TOAST */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 md:left-auto md:right-8 z-50 max-w-sm bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 p-4 rounded-2xl shadow-2xl border border-slate-800 flex items-center gap-3 text-right"
            dir="rtl"
          >
            <Volume2 className="h-5 w-5 shrink-0" />
            <div className="flex-1 text-xs font-black">
              {notification}
            </div>
            <button onClick={() => setNotification(null)} className="text-white dark:text-slate-950 font-bold font-mono">×</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MOBILE BOTTOM NAVIGATION (Hidden on Desktop) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-stone-950 border-t border-slate-200 dark:border-stone-900 py-2.5 px-4 flex justify-around z-40">
        {[
          { id: "home", label: "خانه", icon: Home },
          { id: "directory", label: "نوبت‌دهی", icon: Calendar },
          { id: "bidding", label: "مناقصات", icon: Briefcase },
          { id: "dashboard", label: "کارگاه", icon: Clock },
          { id: "suppliers", label: "مصالح", icon: ShoppingBag }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 text-[9px] font-bold ${
                isActive ? "text-orange-500 dark:text-amber-400 font-black" : "text-slate-400"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 4. MAIN CORE CONTENT ROUTER */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 pb-24 md:pb-12 text-right">
        
        <AnimatePresence mode="wait">
          
          {/* HOME LANDING SCREEN WITH EXQUISITE BENTO GRID */}
          {currentTab === "home" && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
              dir="rtl"
            >
              {/* Hero Luxury Section */}
              <div className="text-center py-12 md:py-16 space-y-4 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 rounded-full border border-orange-500/20 text-xs font-black text-orange-600 dark:text-orange-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  برترین پلتفرم مدیریت و نوبت‌دهی معماری خاورمیانه
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                  پروژه معماری خود را هوشمند شروع، کنترل و نهایی کنید!
                </h1>
                <p className="text-xs md:text-sm text-slate-500 dark:text-stone-300 max-w-xl mx-auto leading-relaxed">
                  از مشاوره آنلاین با معماران پایه یک نظام مهندسی، تا برآورد دقیق قیمت هوش مصنوعی، مناقصه گذاری برای کانسپت‌ها و نظارت زنده کارگاهی با حساب امانی معمارینو.
                </p>

                <div className="flex gap-3 justify-center pt-4">
                  <button 
                    onClick={() => setCurrentTab("directory")}
                    className="px-6 py-3 bg-slate-900 hover:bg-orange-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-black rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    رزرو نوبت مشاوره با معمار ارشد
                  </button>
                  <button 
                    onClick={() => setCurrentTab("bidding")}
                    className="px-6 py-3 bg-slate-100 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 text-slate-700 dark:text-stone-300 font-bold rounded-xl text-xs hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    پیگیری پروژه‌های باز مناقصه
                  </button>
                </div>
              </div>

              {/* Real-time stats marquee ticker */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-slate-50 dark:bg-stone-950 rounded-[2rem] border border-slate-150 dark:border-stone-900 text-center">
                <div>
                  <strong className="text-2xl font-black text-orange-600 dark:text-amber-400 font-mono">۴.۹ / ۵</strong>
                  <span className="text-[10px] text-slate-400 block mt-1">رضایت قلبی کارفرمایان</span>
                </div>
                <div>
                  <strong className="text-2xl font-black text-slate-800 dark:text-stone-200 font-mono">۱۲ ساعت</strong>
                  <span className="text-[10px] text-slate-400 block mt-1">میانگین زمان اولین رندر مسابقه</span>
                </div>
                <div>
                  <strong className="text-2xl font-black text-slate-800 dark:text-stone-200 font-mono">۳۰٪ صرفه‌جویی</strong>
                  <span className="text-[10px] text-slate-400 block mt-1">در خرید مستقیم مصالح لوکس</span>
                </div>
                <div>
                  <strong className="text-2xl font-black text-emerald-600 font-mono">۱۰۰٪ امن</strong>
                  <span className="text-[10px] text-slate-400 block mt-1">مسدودی مبالغ تحت صندوق امانی</span>
                </div>
              </div>

              {/* MASTER BENTO GRID */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">مجموعه ابزارهای هوشمند یکپارچه معمارینو</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Bento block 1: AI Cost Estimator (6 cols) */}
                  <div 
                    onClick={() => {
                      setCurrentTab("ai");
                      triggerNotification("بخش تخمین هزینه هوشمند فعال گردید.");
                    }}
                    className="md:col-span-6 bg-radial from-orange-500/10 via-white to-white dark:from-stone-900 dark:to-stone-950 p-6 rounded-[2rem] border border-orange-500/20 shadow-xs hover:shadow-md hover:border-orange-500/40 transition-all cursor-pointer text-right flex flex-col justify-between group min-h-[220px]"
                  >
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center font-bold">
                        <Sparkles className="h-4.5 w-4.5" />
                      </div>
                      <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 group-hover:text-orange-600 transition-colors">تخمین هزینه و دیزاینر هوش مصنوعی</h4>
                      <p className="text-xs text-slate-500 dark:text-stone-300 leading-relaxed max-w-sm">
                        مبتنی بر مدل Gemini 2.5 Flash، متراژ، شهر و نوع اسکلت ساختمان را وارد کنید تا جزئیات هزینه‌های سفت‌کاری و نازک‌کاری برآورد گردد.
                      </p>
                    </div>
                    <span className="text-[10px] text-orange-600 font-bold flex items-center gap-1 self-end mt-4">
                      ورود به آزمایشگاه هوش مصنوعی
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bento block 2: Booking Directory (6 cols) */}
                  <div 
                    onClick={() => setCurrentTab("directory")}
                    className="md:col-span-6 bg-white dark:bg-stone-900 p-6 rounded-[2rem] border border-slate-200/80 dark:border-stone-800 shadow-xs hover:border-slate-350 transition-all cursor-pointer text-right flex flex-col justify-between group min-h-[220px]"
                  >
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 flex items-center justify-center">
                        <Calendar className="h-4.5 w-4.5" />
                      </div>
                      <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">دایرکتوری نوبت‌دهی و مقایسه معماران</h4>
                      <p className="text-xs text-slate-500 dark:text-stone-300 leading-relaxed max-w-sm">
                        پروفایل‌های ثبت‌شده در سطح استاندارد Airbnb را مقایسه کنید، کارهای قبل/بعد طراحان را اسلاید کنید و جلسه مشاوره تصویری رزرو نمایید.
                      </p>
                    </div>
                    <span className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 self-end mt-4">
                      جستجوی معماران مجرب کشور
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bento block 3: Marketplace Bidding (4 cols) */}
                  <div 
                    onClick={() => setCurrentTab("bidding")}
                    className="md:col-span-4 bg-white dark:bg-stone-900 p-6 rounded-[2rem] border border-slate-200/80 dark:border-stone-800 shadow-xs hover:border-slate-350 transition-all cursor-pointer text-right flex flex-col justify-between group min-h-[200px]"
                  >
                    <div className="space-y-1.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 transition-colors">مناقصات و جذب طرح معمار</h4>
                      <p className="text-[11px] text-slate-400">کسب طرح‌های رقابتی فاز ۱ از طرف پیمانکاران ارشد.</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 self-end mt-2">
                      مشاهده آخرین آفرها
                      <ChevronLeft className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Bento block 4: Escrow Tracking Dashboard (4 cols) */}
                  <div 
                    onClick={() => setCurrentTab("dashboard")}
                    className="md:col-span-4 bg-white dark:bg-stone-900 p-6 rounded-[2rem] border border-slate-200/80 dark:border-stone-800 shadow-xs hover:border-slate-350 transition-all cursor-pointer text-right flex flex-col justify-between group min-h-[200px]"
                  >
                    <div className="space-y-1.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
                        <Clock className="h-4 w-4" />
                      </div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-amber-600 transition-colors">مدیریت امانی و نظارت عالی کارگاه</h4>
                      <p className="text-[11px] text-slate-400">پیشرفت فیزیکی کارگاه را کنترل و مبالغ را طبق رضایت آزاد کنید.</p>
                    </div>
                    <span className="text-[10px] text-amber-600 font-bold flex items-center gap-1 self-end mt-2">
                      اتاق عملیات پیمانکاری
                      <ChevronLeft className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Bento block 5: Supplier Materials (4 cols) */}
                  <div 
                    onClick={() => setCurrentTab("suppliers")}
                    className="md:col-span-4 bg-white dark:bg-stone-900 p-6 rounded-[2rem] border border-slate-200/80 dark:border-stone-800 shadow-xs hover:border-slate-350 transition-all cursor-pointer text-right flex flex-col justify-between group min-h-[200px]"
                  >
                    <div className="space-y-1.5">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center">
                        <ShoppingBag className="h-4 w-4" />
                      </div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-rose-600 transition-colors">تامین زنجیره‌ای متریال لوکس</h4>
                      <p className="text-[11px] text-slate-400">سفارش‌گذاری با فاکتور رسمی چاپی و درخواست اعتبار خرید LC.</p>
                    </div>
                    <span className="text-[10px] text-rose-600 font-bold flex items-center gap-1 self-end mt-2">
                      ورود به کاتالوگ مصالح لوکس
                      <ChevronLeft className="h-3 w-3" />
                    </span>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {/* AI CALCULATORS & GENERATORS PANEL */}
          {currentTab === "ai" && (
            <motion.div key="ai" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <AIPanel 
                lang={lang} 
                theme={theme} 
                triggerNotification={triggerNotification} 
                renderMarkdown={renderMarkdown} 
              />
            </motion.div>
          )}

          {/* ARCHITECT DIRECTORY & BOOKING PANEL */}
          {currentTab === "directory" && (
            <motion.div key="directory" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <DirectoryPanel 
                lang={lang} 
                triggerNotification={triggerNotification} 
                onBookSuccess={(arch, type, date, fee) => {
                  triggerNotification(lang === "fa" ? `نوبت مشاوره با ${arch.name} (${type}) برای تاریخ ${date} ثبت گردید!` : `Consultation booked with ${arch.name} for ${date}!`);
                }} 
              />
            </motion.div>
          )}

          {/* BIDDING MARKETPLACE PANEL */}
          {currentTab === "bidding" && (
            <motion.div key="bidding" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <MarketplacePanel 
                lang={lang}
                projects={projects}
                selectedProject={selectedProject}
                onSelectProject={(p) => setSelectedProject(p)}
                bids={bids}
                onOpenNewProject={() => setShowProjectModal(true)}
                onAcceptBid={handleAcceptBid}
                onNegotiateBid={handleNegotiateBid}
                triggerNotification={triggerNotification}
              />
            </motion.div>
          )}

          {/* ESCROW & ACTIVE CONTRACTS DASHBOARD */}
          {currentTab === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <DashboardPanel 
                lang={lang}
                activeProject={activeProject}
                signName={signName}
                setSignName={setSignName}
                onSignContract={handleSignContract}
                onReleaseMilestone={handleReleaseMilestone}
                triggerNotification={triggerNotification}
              />
            </motion.div>
          )}

          {/* SUPPLIERS STORE MARKETPLACE */}
          {currentTab === "suppliers" && (
            <motion.div key="suppliers" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <SuppliersPanel lang={lang} triggerNotification={triggerNotification} />
            </motion.div>
          )}

          {/* COMMUNITY LEARNING & REGULATIONS CODES SEARCH */}
          {currentTab === "community" && (
            <motion.div key="community" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <CommunityPanel lang={lang} triggerNotification={triggerNotification} />
            </motion.div>
          )}

          {/* SAAS PLATFORM ADMIN CONTROL PANEL */}
          {currentTab === "admin" && (
            <motion.div key="admin" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <AdminPanel lang={lang} triggerNotification={triggerNotification} />
            </motion.div>
          )}

          {/* STARTUP INVESTOR PITCH DECK PRESENTATION */}
          {currentTab === "deck" && (
            <motion.div key="deck" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-6">
              <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-2xl border border-slate-800">
                <div className="text-right">
                  <h3 className="text-sm font-black text-amber-400">پرزنتیشن دک استارتاپ معمارینو (Pitch Deck Presentation)</h3>
                  <p className="text-[10px] text-slate-400">بخش جذب سرمایه و بررسی اندازه بازار مسکن، بیزینس‌مدل، پتانسیل رشد و ساختار درآمدی استارتاپ.</p>
                </div>
                <button 
                  onClick={() => setCurrentTab("home")}
                  className="px-3.5 py-1.5 border border-slate-700 hover:bg-slate-800 rounded-xl text-[10px] font-bold"
                >
                  بازگشت به خانه
                </button>
              </div>
              <InvestorDeck lang={lang} />
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* 5. REGISTER NEW PROJECT MODAL */}
      <AnimatePresence>
        {showProjectModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center z-50 p-4" dir="rtl">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-stone-900 rounded-[2.5rem] border border-slate-200 dark:border-stone-850 p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto text-right space-y-6 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-stone-850 pb-4">
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Briefcase className="h-5 w-5 text-orange-500" />
                    انتشار آگهی مناقصه پروژه بازسازی و ساخت
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">مشخصات فنی ملک خود را برای صدور آفر رقابتی توسط معماران برتر نظام مهندسی ثبت کنید.</p>
                </div>
                <button 
                  onClick={() => setShowProjectModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-150 dark:hover:bg-stone-850 text-slate-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterProject} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">نوع آگهی پروژه:</label>
                    <select 
                      value={newProjType}
                      onChange={(e) => setNewProjType(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100"
                    >
                      <option value="طراحی ویلا دوبلکس">طراحی ویلا دوبلکس</option>
                      <option value="بازسازی آپارتمان مسکونی">بازسازی آپارتمان مسکونی</option>
                      <option value="طراحی داخلی اداری/تجاری">طراحی داخلی اداری/تجاری</option>
                      <option value="طراحی نما و روف گاردن">طراحی نما و روف گاردن</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">متراژ تقریبی بنا (مترمربع):</label>
                    <input 
                      type="number"
                      value={newProjArea}
                      onChange={(e) => setNewProjArea(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100 text-center font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">شهر محل ملک:</label>
                    <input 
                      type="text"
                      value={newProjCity}
                      onChange={(e) => setNewProjCity(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100 text-center"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">بودجه کل ساخت (تومان):</label>
                    <input 
                      type="number"
                      value={newProjBudget}
                      onChange={(e) => setNewProjBudget(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100 text-center font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">سبک دیزاین مورد علاقه:</label>
                    <select 
                      value={newProjStyle}
                      onChange={(e) => setNewProjStyle(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100"
                    >
                      <option value="مدرن / مینیمال">مدرن / مینیمال</option>
                      <option value="کلاسیک / مجلل">کلاسیک / مجلل</option>
                      <option value="سنتی ایرانی / اسلیمی">سنتی ایرانی / اسلیمی</option>
                      <option value="روستیک / بومی">روستیک / بومی</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">جدول زمان‌بندی مدنظر:</label>
                    <input 
                      type="text"
                      value={newProjTimeline}
                      onChange={(e) => setNewProjTimeline(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 font-bold text-slate-800 dark:text-stone-100 text-center"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-stone-300 font-bold mb-1.5">توضیحات تکمیلی و درخواست‌ها:</label>
                  <textarea 
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    rows={3}
                    placeholder="مثال: طراحی روف گاردن با آلاچیق شیشه‌ای مدرن، جکوزی روباز..."
                    className="w-full bg-slate-50 dark:bg-stone-950 border rounded-xl p-2.5 text-slate-800 dark:text-stone-100"
                  ></textarea>
                </div>

                <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-stone-850">
                  <button 
                    type="button"
                    onClick={() => setShowProjectModal(false)}
                    className="px-4 py-2 border rounded-xl font-bold hover:bg-slate-50"
                  >
                    انصراف آگهی
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-2 bg-slate-900 text-white hover:bg-orange-500 rounded-xl font-black"
                  >
                    تایید و انتشار فوری در مناقصه
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. AESTHETIC FOOTER */}
      <footer className="bg-white dark:bg-stone-950 border-t border-slate-200 dark:border-stone-900 py-12 px-4 md:px-8 text-center text-xs text-slate-400 space-y-4">
        <p className="max-w-md mx-auto leading-relaxed">
          {lang === "fa" 
            ? "معمارینو | بستر پیشرفته مدیریت هوشمند پروژه‌های مسکونی، دایرکتوری تخصصی نوبت‌دهی و امضای دیجیتال قراردادهای ساخت و ساز کلان‌شهرهای ایران."
            : "MEMARINO - Iran's leading visual matching ecosystem for luxury architecture projects, vetted contractors, and digital escrow accounts."}
        </p>
        <p className="font-mono text-[10px]">© ۱۴۰۵ معمارینو. کلیه حقوق محفوظ است. | Powered by Google Gemini AI Studio</p>
      </footer>

    </div>
  );
}
