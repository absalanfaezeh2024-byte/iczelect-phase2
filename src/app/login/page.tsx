"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";
import { loginAction } from "@/app/actions/auth";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await loginAction(formData);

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
              <h1 className="text-2xl font-bold text-slate-800">ورود به حساب کاربری</h1>
              <p className="text-sm text-slate-500 mt-2">
                با شماره موبایل و رمز عبور وارد شوید
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  name="mobile"
                  required
                  placeholder="09123456789"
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
                  name="password"
                  required
                  placeholder="رمز عبور خود را وارد کنید"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition disabled:opacity-60"
              >
                {loading ? "در حال ورود..." : "ورود"}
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
