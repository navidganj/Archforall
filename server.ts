import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// --- IN-MEMORY DATABASE STATE (COMPLETE BACKEND STATE) ---
let architects = [
  {
    id: "arch-1",
    name: "دکتر نوید گنجی",
    title: "معمار ارشد و دکترای معماری از دانشگاه تهران",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 4.9,
    reviewsCount: 42,
    experienceYears: 14,
    location: "تهران، الهیه",
    specialties: ["بازسازی کامل لوکس", "طراحی ویلا مدرن", "طراحی داخلی مسکونی", "ضوابط شهرداری و پروانه"],
    bio: "دکتر نوید گنجی، با بیش از ۱۴ سال سابقه طراحی و اجرای پروژه‌های لوکس مسکونی و ویلایی در تهران و لواسان. متخصص در بهینه‌سازی فضایی و تلفیق معماری مدرن با الگوهای بومی ایران.",
    consultationFee: 750000,
    projectsCount: 28,
    portfolio: [
      {
        title: "ویلا لواسان (رتبه اول مسابقه معمار)",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        category: "طراحی ویلا"
      },
      {
        title: "بازسازی آپارتمان مدرن الهیه",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
        category: "بازسازی و دکوراسیون"
      },
      {
        title: "دفتر اداری نیاوران",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
        category: "اداری"
      }
    ],
    availableHours: ["شنبه ۱۶:۰۰", "دوشنبه ۱۷:۳۰", "چهارشنبه ۱۵:۰۰"]
  },
  {
    id: "arch-2",
    name: "مهندس مهسا راد",
    title: "طراح ارشد دکوراسیون داخلی و فضاهای تجاری",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    rating: 4.8,
    reviewsCount: 31,
    experienceYears: 10,
    location: "تهران، پاسداران",
    specialties: ["کابینت و آشپزخانه", "طراحی دکوراسیون کلاسیک", "محوطه‌سازی و استخر", "نورپردازی تخصصی"],
    bio: "فارغ‌التحصیل کارشناسی ارشد معماری داخلی از دانشگاه هنر. تمرکز بر جزئیات اجرایی بی‌نقص، طراحی کابینت مدرن و نئوکلاسیک، و نورپردازی که اتمسفر فضا را دگرگون می‌کند.",
    consultationFee: 500000,
    projectsCount: 19,
    portfolio: [
      {
        title: "پنت‌هاوس مدرن فرمانیه",
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800",
        category: "طراحی داخلی"
      },
      {
        title: "رستوران معلق زعفرانیه",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
        category: "تجاری"
      }
    ],
    availableHours: ["یکشنبه ۱۰:۰۰", "سه شنبه ۱۴:۰۰", "چهارشنبه ۱۰:۰۰"]
  },
  {
    id: "arch-3",
    name: "مهندس علیرضا سمیعی",
    title: "متخصص بازسازی مدرن و پیمانکار مجرب ساخت",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    rating: 4.7,
    reviewsCount: 24,
    experienceYears: 12,
    location: "اصفهان، جلفا",
    specialties: ["سفت‌کاری و اسکلت", "بازسازی با بودجه محدود", "تاسیسات مکانیکی و هوشمندسازی", "طراحی نما"],
    bio: "مهندس عمران و معمار با رویکرد مدیریت پیمان شفاف. دارای اکیپ‌های اجرایی متعهد و متخصص در اصفهان و تهران. ما متعهد به زمان‌بندی و برآورد قیمت کاملاً دقیق هستیم.",
    consultationFee: 400000,
    projectsCount: 34,
    portfolio: [
      {
        title: "مجموعه مسکونی زاینده‌رود",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
        category: "طراحی نما"
      },
      {
        title: "بازسازی خانه سنتی جلفا",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
        category: "مرمت و بازسازی"
      }
    ],
    availableHours: ["شنبه ۱۱:۰۰", "دوشنبه ۱۱:۰۰", "چهارشنبه ۱۱:۰۰"]
  },
  {
    id: "arch-4",
    name: "مهندس سهراب یزدانی",
    title: "طراح نما و فضاهای مشاع برج‌های مسکونی",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    rating: 4.6,
    reviewsCount: 18,
    experienceYears: 8,
    location: "شیراز، قصرالدشت",
    specialties: ["طراحی نما مدرن و رومی", "طراحی لابی و مشاعات", "روف گاردن و فضای سایه"],
    bio: "طراح جوان و خلاق با تمرکز بر المان‌های چشمگیر بصری در نما و لابی ساختمان. استفاده از نرم‌افزارهای روز دنیا برای رندرهای سه‌بعدی واقع‌گرایانه قبل از ساخت.",
    consultationFee: 450000,
    projectsCount: 12,
    portfolio: [
      {
        title: "نمای مدرن ویلای صدرا",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
        category: "طراحی نما"
      }
    ],
    availableHours: ["یکشنبه ۱۶:۰۰", "سه شنبه ۱۶:۰۰", "چهارشنبه ۱۶:۰۰"]
  }
];

let projects = [
  {
    id: "proj-101",
    projectType: "طراحی ویلا دوبلکس",
    area: 320,
    city: "تهران (لواسان)",
    budget: 850000000,
    style: "مدرن / مینیمال",
    timeline: "۶ ماه",
    description: "طراحی ویلا در لواسان، نیاز به روف‌گاردن، استخر روباز آب‌گرم و چهار اتاق خواب مستر.",
    status: "bidding",
    bidsCount: 2,
    createdAt: "امروز"
  }
];

let bids = [
  {
    id: "bid-1",
    projectId: "proj-101",
    architectId: "arch-1",
    architectName: "دکتر نوید گنجی",
    architectAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    architectRating: 4.9,
    proposedPrice: 120000000,
    proposedDuration: 45,
    proposalText: "با توجه به شیب زمین لواسان، استفاده از کانسپت پله‌ای بتن اکسپوز توصیه می‌شود. آماده ارائه کانسپت اولیه فاز ۱ به صورت ۳بعدی رایگان هستم.",
    createdAt: "امروز"
  },
  {
    id: "bid-2",
    projectId: "proj-101",
    architectId: "arch-2",
    architectName: "مهندس مهسا راد",
    architectAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    architectRating: 4.8,
    proposedPrice: 95000000,
    proposedDuration: 35,
    proposalText: "طرح پیشنهادی من مینیمال با نورگیری شیشه‌ای قدی کرتین‌وال است. برای دتایل‌های بهینه‌سازی مصرف انرژی آمادگی دارم فاز ۲ را همزمان نهایی کنم.",
    createdAt: "امروز"
  }
];

let bookings = [
  {
    id: "book-1",
    architectId: "arch-1",
    architectName: "دکتر نوید گنجی",
    type: "تصویری (ویدیوکال)",
    date: "فردا ساعت ۱۶:۰۰",
    fee: 750000,
    status: "confirmed"
  }
];

let activeProject: any = null;

let diaryLogs = [
  { id: 1, date: "۱۴۰۵/۰۷/۱۲", title: "تخریب دیوار آشپزخانه و حمل نخاله", author: "علیرضا سمیعی (مجری)", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400", status: "تایید شده" },
  { id: 2, date: "۱۴۰۵/۰۷/۱۴", title: "لوله‌کشی ۵ لایه پکس آشپزخانه و تست فشار", author: "علیرضا سمیعی (مجری)", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400", status: "در انتظار تایید کارفرما" }
];

// --- REST API ROUTES ---

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Get Architects
app.get("/api/architects", (req, res) => {
  res.json(architects);
});

// Get Projects & Bids
app.get("/api/projects", (req, res) => {
  res.json({ projects, bids, activeProject, diaryLogs });
});

// Create a Project (triggers Gemini AI auto-bidding!)
app.post("/api/projects", async (req, res) => {
  try {
    const { projectType, area, city, budget, style, timeline, description } = req.body;

    if (!projectType || !area || !city) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newProject = {
      id: `proj-${Date.now()}`,
      projectType,
      area: Number(area),
      city,
      budget: Number(budget || 500000000),
      style: style || "مدرن",
      timeline: timeline || "۳ ماه",
      description: description || "طراحی و برآورد مهندسی پروژه جدید",
      status: "bidding" as const,
      bidsCount: 0,
      createdAt: "امروز"
    };

    projects.unshift(newProject);

    // Call Gemini to generate a highly tailored bid from one of our professional architects!
    // Select a random architect from our list who will bid
    const bidderIndex = Math.floor(Math.random() * architects.length);
    const chosenArchitect = architects[bidderIndex];

    const systemInstruction = `
      You are an expert Iranian Principal Architect and Builder (${chosenArchitect.name} - ${chosenArchitect.title}).
      Write a highly personalized, inspiring, and professional bidding proposal (پروپوزال مناقصه) for a client's project on the Memarino platform.
      Your proposal must address their project details (type: ${projectType}, area: ${area} sqm, city: ${city}, style: ${style}).
      Suggest creative, customized design concepts, structural advice, municipal code tips, or premium finishes.
      Write in Persian (Farsi) with polite, expert tone. Do NOT include markdown headers like ### or ##. Just write 2 clean, elegant paragraphs.
    `;

    const promptText = `
      نیازهای کارفرمای گرامی:
      - نوع کاربری: ${projectType}
      - متراژ زمین/بنا: ${area} متر مربع
      - شهر: ${city}
      - بودجه حدودی: ${(budget || 500000000).toLocaleString("fa-IR")} تومان
      - سبک مطلوب: ${style}
      - جزئیات اعلام شده: ${description || "درخواست بررسی مهندسی"}

      لطفاً یک پروپوزال عالی و ترغیب‌کننده برای این پروژه بنویسید که نشان‌دهنده تخصص من باشد.
    `;

    let generatedProposal = "";
    try {
      const geminiResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.6,
        },
      });
      generatedProposal = geminiResponse.text || "";
    } catch (apiErr) {
      console.warn("AI Bid generation failed, fallback to static proposal", apiErr);
      generatedProposal = `با سلام خدمت شما کارفرمای محترم. پروژه شما در ${city} با متراژ ${area} متر مربع پتانسیل فوق‌العاده‌ای برای یک طراحی ${style} منحصر‌به‌فرد دارد. من آماده‌ام با توجه به سابقه طولانی در حوزه ${projectType}، کانپست اولیه سه‌بعدی را منطبق بر بودجه پیشنهادی و آیین‌نامه‌های شهرداری آماده کنم. خوشحال می‌شوم جزئیات بیشتر را در جلسه حضوری بررسی کنیم.`;
    }

    // Determine proposed price based on budget (around 8% - 12% of budget, realistic architect fee)
    const proposedPrice = Math.floor((budget || 500000000) * (0.08 + Math.random() * 0.05));
    const proposedDuration = Math.floor(25 + Math.random() * 20);

    const aiBid = {
      id: `bid-ai-${Date.now()}`,
      projectId: newProject.id,
      architectId: chosenArchitect.id,
      architectName: chosenArchitect.name,
      architectAvatar: chosenArchitect.avatar,
      architectRating: chosenArchitect.rating,
      proposedPrice: proposedPrice,
      proposedDuration: proposedDuration,
      proposalText: generatedProposal,
      createdAt: "همین الان"
    };

    bids.unshift(aiBid);
    newProject.bidsCount = 1;

    res.json({ success: true, project: newProject, bids: [aiBid] });
  } catch (error: any) {
    console.error("Create Project Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Negotiate Counter-Offer
app.post("/api/projects/:id/negotiate", (req, res) => {
  const { bidId, proposedPrice, proposedDuration, proposalText } = req.body;
  const bid = bids.find(b => b.id === bidId);
  if (!bid) {
    return res.status(404).json({ error: "Bid not found" });
  }

  bid.proposedPrice = Number(proposedPrice);
  bid.proposedDuration = Number(proposedDuration);
  bid.proposalText = `[تایید پیشنهاد متقابل]: ${proposalText}`;

  res.json({ success: true, bid });
});

// Accept a Bid (Instantiates a contract)
app.post("/api/projects/:id/accept-bid", (req, res) => {
  const projectId = req.params.id;
  const { bidId } = req.body;

  const matchedProject = projects.find(p => p.id === projectId);
  const matchedBid = bids.find(b => b.id === bidId);

  if (!matchedProject || !matchedBid) {
    return res.status(404).json({ error: "Project or Bid not found" });
  }

  const matchedArchitect = architects.find(a => a.id === matchedBid.architectId) || architects[0];

  const milestones = [
    { id: "ms-1", title: "طراحی کانسپت اولیه و نقشه فاز ۱", description: "تهیه نقشه‌های معماری پلان‌ها، نماها و رندرهای ۳ بعدی", status: "in_progress" as const, cost: Math.floor(matchedBid.proposedPrice * 0.4), dueDate: "۱۵ روز آینده" },
    { id: "ms-2", title: "طراحی نقشه‌های اجرایی فاز ۲", description: "تهیه جزییات محاسبات سازه، تاسیسات MEP و پلان اجرایی", status: "upcoming" as const, cost: Math.floor(matchedBid.proposedPrice * 0.4), dueDate: "۳۵ روز آینده" },
    { id: "ms-3", title: "نظارت عالیه کارگاهی بر نازک‌کاری", description: "بررسی حضوری تطابق فیزیکی نازک‌کاری و تایید نهایی کارگاه", status: "upcoming" as const, cost: Math.floor(matchedBid.proposedPrice * 0.2), dueDate: "۶۰ روز آینده" }
  ];

  activeProject = {
    id: `act-${Date.now()}`,
    registration: matchedProject,
    assignedArchitect: matchedArchitect,
    contractSigned: false,
    progressPercent: 15,
    milestones,
    timelineEvents: [
      { date: "امروز", title: "توافق اولیه", description: "کارفرما آفر معمار را پذیرفت و پیش‌نویس قرارداد مسدود شد.", completed: true }
    ]
  };

  matchedProject.status = "active";

  res.json({ success: true, activeProject });
});

// Sign contract
app.post("/api/projects/:id/sign", (req, res) => {
  if (!activeProject) {
    return res.status(400).json({ error: "No active project draft exists" });
  }

  activeProject.contractSigned = true;
  activeProject.signatureDate = "امروز";
  activeProject.timelineEvents.push({
    date: "امروز",
    title: "قرارداد امضا شد",
    description: "قرارداد به صورت رسمی با امضای دیجیتال کارفرما منعقد گردید و مبلغ فاز اول مسدود شد.",
    completed: true
  });

  res.json({ success: true, activeProject });
});

// Pay Milestone
app.post("/api/projects/:id/milestones/:mid/pay", (req, res) => {
  if (!activeProject) {
    return res.status(400).json({ error: "No active project exists" });
  }

  const { mid } = req.params;
  const milestoneId = mid;

  activeProject.milestones = activeProject.milestones.map((ms: any) => {
    if (ms.id === milestoneId) {
      return { ...ms, status: "completed" };
    }
    if (ms.id === "ms-2" && milestoneId === "ms-1") {
      return { ...ms, status: "in_progress" };
    }
    if (ms.id === "ms-3" && milestoneId === "ms-2") {
      return { ...ms, status: "in_progress" };
    }
    return ms;
  });

  const isFirstReleased = milestoneId === "ms-1";
  activeProject.progressPercent = isFirstReleased ? 60 : 100;

  activeProject.timelineEvents.push({
    date: "امروز",
    title: `آزاد‌سازی فاز مالی`,
    description: `مبلغ مربوط به فاز تایید شده به حساب معمار محترم واریز گردید.`,
    completed: true
  });

  res.json({ success: true, activeProject });
});

// Get Bookings
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// Book Architect
app.post("/api/bookings", (req, res) => {
  const { architectId, type, date, fee } = req.body;
  const arch = architects.find(a => a.id === architectId);
  if (!arch) {
    return res.status(404).json({ error: "Architect not found" });
  }

  const newBooking = {
    id: `book-${Date.now()}`,
    architectId,
    architectName: arch.name,
    type: type || "تصویری (ویدیوکال)",
    date: date || "فردا",
    fee: Number(fee || arch.consultationFee),
    status: "confirmed"
  };

  bookings.unshift(newBooking);
  res.json({ success: true, booking: newBooking });
});

// Submit Work Progress Log
app.post("/api/diary-logs", (req, res) => {
  const { title, image } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newLog = {
    id: Date.now(),
    date: "امروز",
    title,
    author: "شما (کارفرمای ناظر)",
    image: image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400",
    status: "تایید شده"
  };

  diaryLogs.unshift(newLog);
  res.json({ success: true, log: newLog, diaryLogs });
});

// Endpoint for AI Design Feedback
app.post("/api/gemini/design-feedback", async (req, res) => {
  try {
    const { projectType, area, city, budget, style, description, image, mimeType } = req.body;

    if (!projectType || !area || !city) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const systemInstruction = `
      You are an expert Iranian Principal Architect and Construction Consultant.
      You understand the Iranian construction market, building codes (مقررات ملی ساختمان), popular design styles in cities like Tehran, Shiraz, Isfahan, Mashhad, and local material prices.
      Provide highly professional, inspiring, and concrete design feedback, spatial planning recommendations, style analysis, and potential zoning/regulatory points.
      If the user uploaded a photo of their space, analyze the photo in detail (structure, current lighting, layout, potential walls to remove, etc.) and provide specific, tailored recommendations.
      Your response MUST be in Persian (Farsi) with beautiful Markdown formatting.
      Break down the response into sections:
      1. تحلیل تصویر آپلود شده و وضعیت فعلی فضا (اگر تصویر وجود دارد - Detailed visual space analysis)
      2. تحلیل سبک و کانسپت طراحی پیشنهادی (Analysis of style & concept)
      3. سازماندهی فضایی و پلان پیشنهادی (Proposed spatial layout & plan ideas)
      4. مصالح و متریال‌های پیشنهادی (Suggested materials suitable for Iran)
      5. نکات نظارتی و ضوابط شهرداری (Iranian municipality codes/zoning tips)
      6. برآورد حدودی و پیشنهادهای بهینه‌سازی بودجه (Budget optimization ideas for the specified budget)
    `;

    const prompt = `
      مشخصات پروژه جهت تحلیل معمارانه:
      - نوع پروژه: ${projectType} (مثال: بازسازی، ساخت ویلا، طراحی داخلی مسکونی)
      - متراژ: ${area} متر مربع
      - شهر محل پروژه: ${city}
      - بودجه تقریبی اعلام شده: ${budget || "نامشخص"}
      - سبک مورد علاقه: ${style || "مدرن"}
      - توضیحات و نیازهای کارفرما: ${description || "بدون توضیحات اضافی"}
      ${image ? "- کاربر تصویری از فضای فعلی خود آپلود کرده است. لطفا با استناد به عکس راهکار دهید." : ""}

      لطفاً یک تحلیل جامع معمارانه و راهکارهای خلاقانه ارائه بده.
    `;

    let contents: any = prompt;
    if (image && mimeType) {
      contents = {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: image,
            },
          },
          {
            text: prompt,
          },
        ],
      };
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ feedback: response.text });
  } catch (error: any) {
    console.error("Gemini Design Feedback Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Endpoint for Smart Cost Estimate Validation
app.post("/api/gemini/cost-estimate", async (req, res) => {
  try {
    const { projectType, area, city, quality, details, buildingType, constructionYear } = req.body;

    if (!projectType || !area || !city || !quality) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const systemInstruction = `
      You are a senior professional estimator and quantity surveyor (مترور ارشد و کارشناس برآورد هزینه) specializing in the Iranian construction & renovation market (updated for recent Iranian Rial prices, local wages, and index coefficients).
      Generate a detailed cost breakdown and financial sanity check for the user's project parameters.
      Provide realistic estimations in Iranian Toman (تومان) with clear explanation of the cost per square meter (متری چند تومان) and phase-wise allocation.
      Your response MUST be in Persian (Farsi) with beautiful Markdown formatting, using tables where appropriate.
      Include the following sections:
      1. تحلیل وضعیت بازار، نوع ساختمان و هزینه هر متر مربع (Market analysis, building type & cost per sqm)
      2. تأثیر سن ساختمان (سال ساخت: ${constructionYear || "نامشخص"}) بر هزینه‌ها (برآورد تخریب، مقاوم‌سازی، نوسازی لوله‌کشی و سیم‌کشی بر اساس سال ساخت)
      3. جدول برآورد فازهای اجرایی (Phase-wise cost table: Skeletons, Joinery, Facilities, Finishes, Fees)
      4. عوامل موثر بر نوسان قیمت در شهر مورد نظر (Fluctuation factors in the specific city)
      5. توصیه‌های کاهش هزینه و مدیریت هوشمند پیمان (Cost saving & contracting strategies)
    `;

    const prompt = `
      برآورد مالی برای پروژه زیر:
      - نوع کاربری/پروژه: ${projectType}
      - نوع ساختمان (مسکونی، اداری، تجاری، ویلایی): ${buildingType || "مسکونی"}
      - سال ساخت ساختمان: ${constructionYear || "نامشخص"}
      - متراژ: ${area} متر مربع
      - شهر: ${city}
      - سطح کیفیت متریال و ساخت: ${quality} (اقتصادی، متوسط، لوکس، سوپر لوکس)
      - جزئیات اختیاری: ${details || "ذکر نشده"}

      یک برآورد ریالی/تومانی دقیق با جزئیات کامل و تفکیک فازهای کاری ارائه کن.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    res.json({ estimate: response.text });
  } catch (error: any) {
    console.error("Gemini Cost Estimate Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Setup Vite middleware or Static files serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
