import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ثبت سفارش | ICZ Elect",
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-8">ثبت سفارش</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-800 mb-4">۱. اطلاعات تماس</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">نام و نام خانوادگی</label>
                  <input type="text" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="نام کامل" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">شماره موبایل</label>
                  <input type="tel" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-800 mb-4">۲. آدرس تحویل</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">استان</label>
                  <select className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <option>انتخاب استان</option>
                    <option>تهران</option>
                    <option>اصفهان</option>
                    <option>فارس</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">شهر</label>
                  <input type="text" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="شهر" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">آدرس کامل</label>
                  <textarea rows={3} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="خیابان، کوچه، پلاک، واحد" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">کد پستی</label>
                  <input type="text" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="۱۲۳۴۵۶۷۸۹۰" dir="ltr" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-800 mb-4">۳. روش پرداخت</h2>
              <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-sky-500 bg-sky-50 cursor-pointer">
                <input type="radio" name="payment" defaultChecked className="text-sky-500 focus:ring-sky-500" />
                <div>
                  <div className="font-medium text-slate-800">پرداخت آنلاین</div>
                  <div className="text-sm text-slate-500">پرداخت امن از طریق درگاه بانکی</div>
                </div>
              </label>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
              <h2 className="font-bold text-slate-800 mb-4">خلاصه سفارش</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">جمع جزء</span><span className="font-medium">۷۹۰,۰۰۰ تومان</span></div>
                <div className="flex justify-between"><span className="text-slate-500">هزینه ارسال</span><span className="font-medium text-green-600">رایگان</span></div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="font-bold text-slate-800">مبلغ قابل پرداخت</span>
                <span className="text-xl font-bold text-sky-600">۷۹۰,۰۰۰ تومان</span>
              </div>
              <button className="mt-6 w-full py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition">
                ثبت نهایی سفارش
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
