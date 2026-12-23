export type Product = {
  id: number;
  name: string;
  slug: string;
  price: number;
  priceFormatted: string;
  category: string;
  categorySlug: string;
  stock: number;
  description: string;
  specs: { label: string; value: string }[];
  image?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "باتری لیتیوم یون ۱۸۶۵۰",
    slug: "lithium-ion-18650",
    price: 185000,
    priceFormatted: "۱۸۵,۰۰۰",
    category: "باتری شارژی",
    categorySlug: "battery",
    stock: 45,
    description: "باتری لیتیوم یون با ظرفیت بالا و عمر طولانی، مناسب برای پروژه‌های الکترونیکی و دستگاه‌های قابل شارژ.",
    specs: [
      { label: "ظرفیت", value: "۳۰۰۰ میلی‌آمپر ساعت" },
      { label: "ولتاژ", value: "۳.۷ ولت" },
      { label: "نوع", value: "لیتیوم یون" },
      { label: "قطر", value: "۱۸ میلی‌متر" },
    ],
  },
  {
    id: 2,
    name: "شارژر هوشمند چند پورت",
    slug: "smart-multi-port-charger",
    price: 420000,
    priceFormatted: "۴۲۰,۰۰۰",
    category: "شارژر و آداپتور",
    categorySlug: "charger",
    stock: 22,
    description: "شارژر هوشمند با قابلیت تشخیص خودکار دستگاه و محافظت در برابر اضافه‌بار و اتصال کوتاه.",
    specs: [
      { label: "تعداد پورت", value: "۴ پورت USB" },
      { label: "توان خروجی", value: "۶۰ وات" },
      { label: "فناوری", value: "QC 3.0 + PD" },
      { label: "ولتاژ ورودی", value: "۱۰۰-۲۴۰ ولت" },
    ],
  },
  {
    id: 3,
    name: "آداپتور ۱۲ ولت ۵ آمپر",
    slug: "adapter-12v-5a",
    price: 215000,
    priceFormatted: "۲۱۵,۰۰۰",
    category: "شارژر و آداپتور",
    categorySlug: "charger",
    stock: 38,
    description: "آداپتور سوئیچینگ با کیفیت بالا، مناسب برای دوربین‌ها، روترها و دستگاه‌های الکترونیکی.",
    specs: [
      { label: "ولتاژ خروجی", value: "۱۲ ولت" },
      { label: "جریان", value: "۵ آمپر" },
      { label: "توان", value: "۶۰ وات" },
      { label: "نوع کانکتور", value: "۵.۵×۲.۵ میلی‌متر" },
    ],
  },
  {
    id: 4,
    name: "ماژول رگولاتور ولتاژ LM2596",
    slug: "voltage-regulator-lm2596",
    price: 95000,
    priceFormatted: "۹۵,۰۰۰",
    category: "قطعات الکترونیکی",
    categorySlug: "parts",
    stock: 0,
    description: "ماژول کاهنده ولتاژ با راندمان بالا و قابلیت تنظیم دقیق خروجی.",
    specs: [
      { label: "ورودی", value: "۴ تا ۴۰ ولت" },
      { label: "خروجی", value: "۱.۲۵ تا ۳۵ ولت" },
      { label: "جریان حداکثر", value: "۳ آمپر" },
      { label: "راندمان", value: "تا ۹۲٪" },
    ],
  },
  {
    id: 5,
    name: "باتری سرب اسید ۱۲ ولت ۷ آمپر",
    slug: "lead-acid-12v-7ah",
    price: 680000,
    priceFormatted: "۶۸۰,۰۰۰",
    category: "باتری شارژی",
    categorySlug: "battery",
    stock: 15,
    description: "باتری سرب اسید مهر و موم شده، مناسب برای سیستم‌های امنیتی و یو پی اس.",
    specs: [
      { label: "ولتاژ", value: "۱۲ ولت" },
      { label: "ظرفیت", value: "۷ آمپر ساعت" },
      { label: "نوع", value: "سرب اسید AGM" },
      { label: "عمر مفید", value: "۳ تا ۵ سال" },
    ],
  },
  {
    id: 6,
    name: "برد آردوینو Uno R3",
    slug: "arduino-uno-r3",
    price: 350000,
    priceFormatted: "۳۵۰,۰۰۰",
    category: "قطعات الکترونیکی",
    categorySlug: "parts",
    stock: 28,
    description: "برد توسعه آردوینو اورجینال با میکروکنترلر ATmega328P.",
    specs: [
      { label: "میکروکنترلر", value: "ATmega328P" },
      { label: "ولتاژ کاری", value: "۵ ولت" },
      { label: "پین‌های دیجیتال", value: "۱۴ عدد" },
      { label: "پین‌های آنالوگ", value: "۶ عدد" },
    ],
  },
  {
    id: 7,
    name: "کابل USB به Type-C یک متری",
    slug: "usb-typec-cable-1m",
    price: 75000,
    priceFormatted: "۷۵,۰۰۰",
    category: "لوازم جانبی",
    categorySlug: "accessories",
    stock: 60,
    description: "کابل با کیفیت بالا با پشتیبانی از شارژ سریع و انتقال داده.",
    specs: [
      { label: "طول", value: "۱ متر" },
      { label: "پشتیبانی", value: "شارژ سریع تا ۳ آمپر" },
      { label: "جنس", value: "روکش بافته شده" },
      { label: "سازگاری", value: "تمام دستگاه‌های Type-C" },
    ],
  },
  {
    id: 8,
    name: "مولتی‌متر دیجیتال حرفه‌ای",
    slug: "digital-multimeter",
    price: 890000,
    priceFormatted: "۸۹۰,۰۰۰",
    category: "لوازم جانبی",
    categorySlug: "accessories",
    stock: 12,
    description: "مولتی‌متر دقیق با قابلیت اندازه‌گیری ولتاژ، جریان، مقاومت و تست پیوستگی.",
    specs: [
      { label: "دقت", value: "±۰.۵٪" },
      { label: "نمایشگر", value: "LCD با نور پس‌زمینه" },
      { label: "محدوده ولتاژ", value: "تا ۱۰۰۰ ولت" },
      { label: "ویژگی", value: "Auto Range" },
    ],
  },
];

export const categories = [
  { name: "همه محصولات", slug: "all" },
  { name: "باتری شارژی", slug: "battery" },
  { name: "شارژر و آداپتور", slug: "charger" },
  { name: "قطعات الکترونیکی", slug: "parts" },
  { name: "لوازم جانبی", slug: "accessories" },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  if (categorySlug === "all" || !categorySlug) return products;
  return products.filter((p) => p.categorySlug === categorySlug);
}
