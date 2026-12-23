import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "باتری لیتیوم یون ۱۸۶۵۰",
    slug: "lithium-ion-18650",
    price: 185000,
    category: "باتری شارژی",
    categorySlug: "battery",
    stock: 45,
    description: "باتری لیتیوم یون با ظرفیت بالا و عمر طولانی، مناسب برای پروژه‌های الکترونیکی و دستگاه‌های قابل شارژ.",
    specs: JSON.stringify([
      { label: "ظرفیت", value: "۳۰۰۰ میلی‌آمپر ساعت" },
      { label: "ولتاژ", value: "۳.۷ ولت" },
      { label: "نوع", value: "لیتیوم یون" },
      { label: "قطر", value: "۱۸ میلی‌متر" },
    ]),
  },
  {
    name: "شارژر هوشمند چند پورت",
    slug: "smart-multi-port-charger",
    price: 420000,
    category: "شارژر و آداپتور",
    categorySlug: "charger",
    stock: 22,
    description: "شارژر هوشمند با قابلیت تشخیص خودکار دستگاه و محافظت در برابر اضافه‌بار و اتصال کوتاه.",
    specs: JSON.stringify([
      { label: "تعداد پورت", value: "۴ پورت USB" },
      { label: "توان خروجی", value: "۶۰ وات" },
      { label: "فناوری", value: "QC 3.0 + PD" },
      { label: "ولتاژ ورودی", value: "۱۰۰-۲۴۰ ولت" },
    ]),
  },
  {
    name: "آداپتور ۱۲ ولت ۵ آمپر",
    slug: "adapter-12v-5a",
    price: 215000,
    category: "شارژر و آداپتور",
    categorySlug: "charger",
    stock: 38,
    description: "آداپتور سوئیچینگ با کیفیت بالا، مناسب برای دوربین‌ها، روترها و دستگاه‌های الکترونیکی.",
    specs: JSON.stringify([
      { label: "ولتاژ خروجی", value: "۱۲ ولت" },
      { label: "جریان", value: "۵ آمپر" },
      { label: "توان", value: "۶۰ وات" },
      { label: "نوع کانکتور", value: "۵.۵×۲.۵ میلی‌متر" },
    ]),
  },
  {
    name: "ماژول رگولاتور ولتاژ LM2596",
    slug: "voltage-regulator-lm2596",
    price: 95000,
    category: "قطعات الکترونیکی",
    categorySlug: "parts",
    stock: 0,
    description: "ماژول کاهنده ولتاژ با راندمان بالا و قابلیت تنظیم دقیق خروجی.",
    specs: JSON.stringify([
      { label: "ورودی", value: "۴ تا ۴۰ ولت" },
      { label: "خروجی", value: "۱.۲۵ تا ۳۵ ولت" },
      { label: "جریان حداکثر", value: "۳ آمپر" },
      { label: "راندمان", value: "تا ۹۲٪" },
    ]),
  },
  {
    name: "باتری سرب اسید ۱۲ ولت ۷ آمپر",
    slug: "lead-acid-12v-7ah",
    price: 680000,
    category: "باتری شارژی",
    categorySlug: "battery",
    stock: 15,
    description: "باتری سرب اسید مهر و موم شده، مناسب برای سیستم‌های امنیتی و یو پی اس.",
    specs: JSON.stringify([
      { label: "ولتاژ", value: "۱۲ ولت" },
      { label: "ظرفیت", value: "۷ آمپر ساعت" },
      { label: "نوع", value: "سرب اسید AGM" },
      { label: "عمر مفید", value: "۳ تا ۵ سال" },
    ]),
  },
  {
    name: "برد آردوینو Uno R3",
    slug: "arduino-uno-r3",
    price: 350000,
    category: "قطعات الکترونیکی",
    categorySlug: "parts",
    stock: 28,
    description: "برد توسعه آردوینو اورجینال با میکروکنترلر ATmega328P.",
    specs: JSON.stringify([
      { label: "میکروکنترلر", value: "ATmega328P" },
      { label: "ولتاژ کاری", value: "۵ ولت" },
      { label: "پین‌های دیجیتال", value: "۱۴ عدد" },
      { label: "پین‌های آنالوگ", value: "۶ عدد" },
    ]),
  },
  {
    name: "کابل USB به Type-C یک متری",
    slug: "usb-typec-cable-1m",
    price: 75000,
    category: "لوازم جانبی",
    categorySlug: "accessories",
    stock: 60,
    description: "کابل با کیفیت بالا با پشتیبانی از شارژ سریع و انتقال داده.",
    specs: JSON.stringify([
      { label: "طول", value: "۱ متر" },
      { label: "پشتیبانی", value: "شارژ سریع تا ۳ آمپر" },
      { label: "جنس", value: "روکش بافته شده" },
      { label: "سازگاری", value: "تمام دستگاه‌های Type-C" },
    ]),
  },
  {
    name: "مولتی‌متر دیجیتال حرفه‌ای",
    slug: "digital-multimeter",
    price: 890000,
    category: "لوازم جانبی",
    categorySlug: "accessories",
    stock: 12,
    description: "مولتی‌متر دقیق با قابلیت اندازه‌گیری ولتاژ، جریان، مقاومت و تست پیوستگی.",
    specs: JSON.stringify([
      { label: "دقت", value: "±۰.۵٪" },
      { label: "نمایشگر", value: "LCD با نور پس‌زمینه" },
      { label: "محدوده ولتاژ", value: "تا ۱۰۰۰ ولت" },
      { label: "ویژگی", value: "Auto Range" },
    ]),
  },
];

async function main() {
  console.log("Seeding database...");

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.coupon.deleteMany();

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  await prisma.coupon.createMany({
    data: [
      {
        code: "ICZ10",
        type: "percent",
        value: 10,
        maxUses: 100,
        usedCount: 23,
        isActive: true,
      },
      {
        code: "WELCOME50",
        type: "fixed",
        value: 50000,
        maxUses: 50,
        usedCount: 12,
        isActive: true,
      },
    ],
  });

  console.log("Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
