import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "ورود / ثبت‌نام | ICZ Elect",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <div className="text-center mb-8">
              <div className="w-14 h-14 mx-auto rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-xl mb-4">
                ICZ
              </div>
              <h1 className="text-2xl font-bold text-slate-800">ورود به حساب کاربری</h1>
              <p className="text-sm text-slate-500 mt-2">
                با شماره موبایل و رمز عبور وارد شوید
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  رمز عبور
                </label>
                <input
                  type="password"
                  placeholder="رمز عبور خود را وارد کنید"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-sky-500 focus:ring-sky-500" />
                  <span className="text-slate-600">مرا به خاطر بسپار</span>
                </label>
                <Link href="/forgot-password" className="text-sky-600 hover:underline">
                  فراموشی رمز؟
                </Link>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
              >
                ورود
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="text-sky-600 font-medium hover:underline">
                ثبت‌نام کنید
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
