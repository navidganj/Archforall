import { Architect } from "../types";

export const mockArchitects: Architect[] = [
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
    specialties: ["طراحی نما مدرن و رومی", "طراحی لابی و مشاعات", "روف گاردن و فضای سبز"],
    bio: "طراح جوان و خلاق با تمرکز بر المان‌های چشمگیر بصری در نما و لابی ساختمان. استفاده از نرم‌افزارهای روز دنیا برای رندرهای سه‌بعدی واقع‌گرایانه قبل از ساخت.",
    consultationFee: 450000,
    projectsCount: 15,
    portfolio: [
      {
        title: "نمای مجتمع مسکونی مهرگان",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
        category: "طراحی نما"
      },
      {
        title: "روف‌گاردن ویلایی صدرا",
        image: "https://images.unsplash.com/photo-1502005229762-fc1b2381f0db?auto=format&fit=crop&q=80&w=800",
        category: "محوطه"
      }
    ],
    availableHours: ["یکشنبه ۱۶:۰۰", "سه شنبه ۱۶:۰۰"]
  }
];
