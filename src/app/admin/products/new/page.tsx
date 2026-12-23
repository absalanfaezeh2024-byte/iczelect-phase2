"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProductAction } from "@/app/actions/products";

export default function NewProductPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await createProductAction(formData);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    router.push("/admin/products");
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="text-slate-500 hover:text-sky-600 text-sm">← بازگشت به لیست</Link>
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">افزودن محصول جدید</h1>
      {error && <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">نام محصول <span className="text-red-500">*</span></label>
            <input type="text" name="name" required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="مثال: باتری لیتیوم یون ۱۸۶۵۰" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">دسته‌بندی</label>
              <select name="category" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="battery">باتری شارژی</option>
                <option value="charger">شارژر و آداپتور</option>
                <option value="parts">قطعات الکترونیکی</option>
                <option value="accessories">لوازم جانبی</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">قیمت (تومان) <span className="text-red-500">*</span></label>
              <input type="number" name="price" required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="185000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">موجودی <span className="text-red-500">*</span></label>
              <input type="number" name="stock" required defaultValue={0} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">توضیحات</label>
            <textarea name="description" rows={4} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="توضیحات کامل محصول..." />
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
            <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition disabled:opacity-60">
              {loading ? "در حال ذخیره..." : "ذخیره محصول"}
            </button>
            <Link href="/admin/products" className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition">انصراف</Link>
          </div>
        </div>
      </form>
    </div>
  );
}
