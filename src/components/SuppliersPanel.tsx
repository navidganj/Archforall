import React, { useState } from "react";
import { 
  PlusCircle, Sparkles, AlertCircle, FileText, CheckCircle2,
  DollarSign, Clock, MapPin, Check, Search, Trash2, Heart, Info 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SuppliersPanelProps {
  lang: "fa" | "en";
  triggerNotification: (msg: string) => void;
}

export default function SuppliersPanel({ lang, triggerNotification }: SuppliersPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const supplierProducts = [
    { id: "p-1", name: "سنگ اسلب مرمریت دهبید کلاس A", brand: "دهبید استون", category: "stone", price: 3400000, image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=400", desc: "سنگ مرمریت فرآوری شده با ساب ایتالیایی، ابعاد اسلب ۱۸۰ در ۲۴۰ سانتیمتر، مناسب کف هال پذیرایی لوکس." },
    { id: "p-2", name: "شیرآلات توکار حمام برس‌خورده طلایی", brand: "KWC سوئیس (تحت لایسنس)", category: "plumbing", price: 7500000, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400", desc: "کاتریج سرامیکی مجزا، آبکاری رنگ ثابت طلایی مات پی‌وی‌دی مقاوم در برابر ضربه و جرم." },
    { id: "p-3", name: "پنجره آلومینیومی ترمال‌بریک لیفت‌ان‌اسلاید", brand: "آلوتک البرز", category: "windows", price: 12000000, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400", desc: "پنجره دوجداره با گاز آرگون، شیشه سان‌انرژی ضد اشعه آفتاب، مقطع اختصاصی آکپا با یراق‌آلات آلمانی جی‌یو." },
    { id: "p-4", name: "پنل آکوستیک چوب ترموود بلوط طبی", brand: "آرست دیزاین", category: "acoustics", price: 1800000, image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=400", desc: "پنل پیش‌ساخته عایق صدا، ترموود بلوط فنلاندی با شاسی نمدی دانسیته بالا، نصب آسان پشت تلویزیون." },
    { id: "p-5", name: "قفل هوشمند بیومتریک و تشخیص چهره", brand: "یال (Yale) اصل", category: "smarthome", price: 14500000, image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400", desc: "سنسور اثر انگشت خازنی، دوربین تشخیص چهره مادون قرمز، اتصال وای‌فای به اپلیکیشن و باتری اضطراری تایپ‌سی." },
    { id: "p-6", name: "داکت اسپلیت اینورتر ۳۶۰۰۰ فوق کم‌مصدا", brand: "گرین (Green)", category: "hvac", price: 42000000, image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=400", desc: "رده مصرف سوخت A++، کمپرسور روتاری اینورتر مقاوم در اقلیم گرمسیری، کارکرد بی‌صدا تا ۲۵ دسی‌بل." }
  ];

  // Cart State
  const [cart, setCart] = useState<{ product: any; qty: number }[]>([]);
  const [likedList, setLikedList] = useState<string[]>([]);

  const handleAddToCart = (product: any) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { product, qty: 1 }]);
    }
    triggerNotification(lang === "fa" ? `${product.name} به سبد استعلام اضافه شد.` : `${product.name} added to cart.`);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
    triggerNotification(lang === "fa" ? "آیتم از سبد استعلام حذف شد." : "Item removed from cart.");
  };

  const toggleLikeProduct = (id: string) => {
    if (likedList.includes(id)) {
      setLikedList(likedList.filter(item => item !== id));
    } else {
      setLikedList([...likedList, id]);
    }
  };

  const handleRequestQuote = (type: "bulk" | "credit") => {
    if (cart.length === 0) {
      triggerNotification(lang === "fa" ? "سبد استعلام شما خالی است." : "Your quote cart is empty.");
      return;
    }

    if (type === "bulk") {
      triggerNotification(lang === "fa" ? "درخواست تخفیف خرید عمده برای تامین‌کنندگان معمارینو ارسال شد. پیش‌فاکتور با تخفیف طی ۲ ساعت آماده می‌شود." : "Bulk contractor discount requested.");
    } else {
      triggerNotification(lang === "fa" ? "درخواست تامین اعتباری (ال‌سی داخلی معمارینو) برای بانک صادرات متناظر ارسال شد. ارزیابی اعتبار انجام می‌شود." : "Credit purchase application submitted.");
    }

    setCart([]);
  };

  const filteredProducts = supplierProducts.filter(p => {
    const matchesSearch = p.name.includes(searchQuery) || p.brand.includes(searchQuery);
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* Search and Category Filter Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-stone-50 dark:bg-stone-950 p-6 rounded-[2rem] border border-slate-150">
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            فروشگاه همکار زنجیره تامین متریال لوکس معمارینو
          </h2>
          <p className="text-[11px] text-slate-500 mt-0.5">خرید مستقیم مصالح ساختمانی با ضمانت تطابق فیزیکی و تخفیف ویژه پیمانکاری</p>
        </div>

        {/* Input search */}
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی مصالح، سرامیک، شیرآلات..."
            className="w-full border border-slate-200 dark:border-stone-800 rounded-xl p-2.5 bg-white text-xs font-bold text-slate-800 focus:outline-none"
          />
        </div>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: "all", label: "همه مصالح لوکس" },
          { id: "stone", label: "سنگ و مرمریت کف" },
          { id: "plumbing", label: "شیرآلات و تجهیزات توکار" },
          { id: "windows", label: "درب و پنجره‌های پانورامیک" },
          { id: "acoustics", label: "آکوستیک و ترموود" },
          { id: "smarthome", label: "هوشمندسازی و امنیتی" },
          { id: "hvac", label: "سیستم تهویه داکت اسپلیت" }
        ].map((cat) => (
          <button 
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
              selectedCategory === cat.id 
                ? "bg-slate-900 border-slate-900 text-white dark:bg-amber-500 dark:border-amber-500 dark:text-slate-950" 
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Products Grid (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((p) => (
            <div 
              key={p.id}
              className="bg-white dark:bg-stone-900 rounded-3xl border border-slate-200/80 dark:border-stone-800 overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform" />
                <button 
                  onClick={() => toggleLikeProduct(p.id)}
                  className="absolute top-3 left-3 p-1.5 rounded-full bg-white text-slate-400 hover:text-red-500 border border-slate-150"
                >
                  <Heart className={`h-4 w-4 ${likedList.includes(p.id) ? "fill-red-500 text-red-500" : ""}`} />
                </button>
                <span className="absolute bottom-3 right-3 bg-slate-900/95 text-white px-2 py-0.5 rounded text-[9px] font-bold">
                  برند: {p.brand}
                </span>
              </div>

              <div className="p-4 space-y-2 text-right">
                <strong className="text-xs font-black text-slate-800 dark:text-slate-100 block truncate">{p.name}</strong>
                <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2 min-h-[30px]">{p.desc}</p>
                
                <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                  <div>
                    <span className="text-[9px] text-slate-400 block">قیمت کارخانه:</span>
                    <strong className="text-xs font-black text-slate-800 dark:text-slate-100">{(p.price).toLocaleString("fa-IR")} تومان</strong>
                  </div>

                  <button 
                    onClick={() => handleAddToCart(p)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-orange-500 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 text-[10px] font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    + افزودن به استعلام قیمت
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quotes Shopping Cart (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-stone-900 p-5 rounded-3xl border border-slate-200/80 dark:border-stone-800 flex flex-col justify-between min-h-[350px]">
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-slate-100 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <FileText className="h-4.5 w-4.5 text-orange-500" />
              سبد استعلام پیش‌فاکتور مصالح
            </h3>

            {cart.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Info className="h-8 w-8 mx-auto mb-2 text-slate-350" />
                <p className="text-[10px] font-bold">سبد استعلام شما خالی است.</p>
                <p className="text-[9px] text-slate-400 max-w-xs mx-auto mt-0.5">محصولات مدنظر را اضافه کنید تا فاکتور تخفیف‌دار صادر شود.</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-xs text-right p-2 rounded-xl bg-slate-50 dark:bg-stone-950 border border-slate-150">
                    <div className="space-y-0.5 truncate max-w-[140px]">
                      <strong className="font-bold text-slate-800 dark:text-stone-200 block truncate">{item.product.name}</strong>
                      <span className="text-[9px] text-slate-400 block">{(item.product.price).toLocaleString("fa-IR")} تومان × {item.qty}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <strong className="font-mono text-[10px] text-orange-600">{(item.product.price * item.qty / 1000).toLocaleString("fa-IR")} ک.ت</strong>
                      <button 
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="p-1 rounded bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart checkout triggers */}
          {cart.length > 0 && (
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>مجموع ارزش پایه فاکتور:</span>
                <span className="font-mono">{(cartTotal).toLocaleString("fa-IR")} تومان</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-black">
                <button 
                  onClick={() => handleRequestQuote("bulk")}
                  className="py-2.5 bg-slate-900 hover:bg-orange-500 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 dark:hover:text-white rounded-lg text-center transition-colors cursor-pointer"
                >
                  استعلام قیمت و تخفیف عمده
                </button>
                <button 
                  onClick={() => handleRequestQuote("credit")}
                  className="py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-center transition-colors cursor-pointer"
                >
                  درخواست خرید اعتباری (LC)
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
