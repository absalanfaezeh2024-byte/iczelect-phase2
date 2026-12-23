"use client";

import Link from "next/link";
import { useState } from "react";

export default function NewProductPage() {
  const [form, setForm] = useState({ name: "", category: "battery", price: "", stock: "", description: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("محصول با موفقیت اضافه شد (نسخه دمو)");
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="text-slate-500 hover:text-sky-600 text-sm">← بازگشت به لیست</Link>
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">افزودن محصول جدید</h1>
      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">نام محصول <span className="text-red-500">*</span></label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="مثال: باتری لیتیوم یون ۱۸۶۵۰" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">دسته‌بندی</label>
              <select name="category" value={form.category} onChange={handleChange} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="battery">باتری شارژی</option>
                <option value="charger">شارژر و آداپتور</option>
                <option value="parts">قطعات الکترونیکی</option>
                <option value="accessories">لوازم جانبی</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">قیمت (تومان) <span className="text-red-500">*</span></label>
              <input type="number" name="price" value={form.price} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="185000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">موجودی <span className="text-red-500">*</span></label>
              <input type="number" name="stock" value={form.stock} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="45" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">توضیحات</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="توضیحات کامل محصول..." />
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition">ذخیره محصول</button>
            <Link href="/admin/products" className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition">انصراف</Link>
          </div>
        </div>
      </form>
    </div>
  );
}
