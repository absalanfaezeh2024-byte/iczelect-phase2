"use client";

import { useState } from "react";

const initialCoupons = [
  { id: 1, code: "ICZ10", discount: "۱۰٪", type: "درصدی", maxUses: 100, used: 23, status: "فعال", expires: "۱۴۰۳/۱۲/۲۹" },
  { id: 2, code: "WELCOME50", discount: "۵۰,۰۰۰ تومان", type: "مبلغی", maxUses: 50, used: 12, status: "فعال", expires: "۱۴۰۳/۱۱/۱۵" },
  { id: 3, code: "SUMMER20", discount: "۲۰٪", type: "درصدی", maxUses: 200, used: 200, status: "منقضی", expires: "۱۴۰۳/۰۶/۳۱" },
];

export default function AdminCouponsPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">مدیریت کدهای تخفیف</h1>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition">
          <span className="text-lg leading-none">+</span>
          ساخت کد تخفیف
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h2 className="font-bold text-slate-800 mb-4">کد تخفیف جدید</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">کد</label>
              <input type="text" placeholder="مثلاً ICZ15" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">نوع</label>
              <select className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option>درصدی</option>
                <option>مبلغ ثابت</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">مقدار</label>
              <input type="number" placeholder="۱۰" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">حداکثر استفاده</label>
              <input type="number" placeholder="۱۰۰" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition">ذخیره</button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition">انصراف</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">کد</th>
                <th className="text-right px-5 py-3 font-medium">تخفیف</th>
                <th className="text-right px-5 py-3 font-medium">نوع</th>
                <th className="text-right px-5 py-3 font-medium">استفاده</th>
                <th className="text-right px-5 py-3 font-medium">انقضا</th>
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {initialCoupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-mono font-medium text-slate-800">{coupon.code}</td>
                  <td className="px-5 py-3 text-slate-800">{coupon.discount}</td>
                  <td className="px-5 py-3 text-slate-600">{coupon.type}</td>
                  <td className="px-5 py-3 text-slate-600">{coupon.used} / {coupon.maxUses}</td>
                  <td className="px-5 py-3 text-slate-600">{coupon.expires}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      coupon.status === "فعال" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>{coupon.status}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button className="text-sky-600 hover:text-sky-700 text-xs font-medium">ویرایش</button>
                      <button className="text-red-500 hover:text-red-600 text-xs font-medium">حذف</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
