import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold">
                ICZ
              </div>
              <span className="font-bold text-white text-lg">ICZ Elect</span>
            </div>
            <p className="text-sm leading-relaxed">
              فروشگاه تخصصی قطعات و تجهیزات الکترونیک. خرید آسان و مطمئن.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-sky-400 transition">محصولات</Link></li>
              <li><Link href="/categories" className="hover:text-sky-400 transition">دسته‌بندی‌ها</Link></li>
              <li><Link href="/about" className="hover:text-sky-400 transition">درباره ما</Link></li>
              <li><Link href="/contact" className="hover:text-sky-400 transition">تماس با ما</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">خدمات</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shipping" className="hover:text-sky-400 transition">ارسال و تحویل</Link></li>
              <li><Link href="/return" className="hover:text-sky-400 transition">شرایط بازگشت</Link></li>
              <li><Link href="/faq" className="hover:text-sky-400 transition">سوالات متداول</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">تماس</h3>
            <ul className="space-y-2 text-sm">
              <li>پشتیبانی: ۰۲۱-XXXXXXXX</li>
              <li>ایمیل: info@iczelect.ir</li>
              <li>ساعات کاری: ۹ صبح تا ۶ عصر</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} ICZ Elect. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
