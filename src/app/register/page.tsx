"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";
import { registerAction } from "@/app/actions/auth";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const password = String(formData.get("password") || "");
    const confirm = String(formData.get("confirm") || "");

    if (password !== confirm) {
      setError("رمز عبور و تکرار آن یکسان نیست");
      setLoading(false);
      return;
    }

    const result = await registerAction(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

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
              <h1 className="text-2xl font-bold text-slate-800">ثبت‌نام</h1>
              <p className="text-sm text-slate-500 mt-2">حساب کاربری جدید بسازید</p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm text-center">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">نام</label>
                <input type="text" name="name" placeholder="نام و نام خانوادگی" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">شماره موبایل <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" required placeholder="09123456789" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" dir="ltr" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">رمز عبور <span className="text-red-500">*</span></label>
                <input type="password" name="password" required minLength={6} placeholder="حداقل ۶ کاراکتر" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">تکرار رمز عبور <span className="text-red-500">*</span></label>
                <input type="password" name="confirm" required minLength={6} placeholder="تکرار رمز عبور" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition disabled:opacity-60">
                {loading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link href="/login" className="text-sky-600 font-medium hover:underline">وارد شوید</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
