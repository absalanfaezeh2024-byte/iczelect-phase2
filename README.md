# ICZ Elect — فروشگاه تخصصی قطعات الکترونیک

وب‌سایت فروشگاهی و پنل مدیریت برای **ICZ Elect** (دامنه: iczelect.ir)

## تکنولوژی‌ها

- **Next.js 15/16** (App Router) + TypeScript
- **Tailwind CSS**
- **Prisma** + SQLite (قابل تغییر به PostgreSQL)
- Context API برای سبد خرید

## راه‌اندازی محلی

```bash
# نصب وابستگی‌ها
npm install

# ساخت دیتابیس و seed داده‌های نمونه
npx prisma db push
npx tsx prisma/seed.ts
# یا به صورت یکجا:
npm run db:setup

# اجرای سرور توسعه
npm run dev
```

سایت روی `http://localhost:3000` در دسترس خواهد بود.

پنل مدیریت: `http://localhost:3000/admin`

## تغییر به PostgreSQL (برای سرور اصلی)

در `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

و در `.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
```

سپس:

```bash
npx prisma db push
npx tsx prisma/seed.ts
```

## فازهای بعدی

- فاز ۲: انبارداری هوشمند
- فاز ۳: سیستم پیگیری تعمیرات آنلاین
- فاز ۴: اپلیکیشن اندروید

## لایسنس

اختصاصی برای ICZ Elect
