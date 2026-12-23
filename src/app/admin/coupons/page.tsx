"use client";

import { useState, useEffect } from "react";
import { createCouponAction, deleteCouponAction } from "@/app/actions/coupons";

type Coupon = {
  id: number;
  code: string;
  type: string;
  value: number;
  maxUses: number;
  usedCount: number;
  isActive: boolean;
};

export default function AdminCouponsPage() {
  const [showForm, setShowForm] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadCoupons() {
    try {
      const res = await fetch("/api/coupons");
      if (res.ok) setCoupons(await res.json());
    } catch {}
  }

  useEffect(() => { loadCoupons(); }, []);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await createCouponAction(new FormData(e.currentTarget));
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    setShowForm(false);
    loadCoupons();
  }

  async function handleDelete(id: number) {
    if (!confirm("آیا مطمئن هستید؟")) return;
    await deleteCouponAction(id);
    loadCoupons();
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">مدیریت کدهای تخفیف</h1>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition">
          <span className="text-lg leading-none">+</span>
          ساخت کد تخفیف
        </button>
      </div>

      {error && <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">{error}</div>}

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h2 className="font-bold text-slate-800 mb-4">کد تخفیف جدید</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">کد</label>
              <input type="text" name="code" required placeholder="مثلاً ICZ15" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">نوع</label>
              <select name="type" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="percent">درصدی</option>
                <option value="fixed">مبلغ ثابت</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">مقدار</label>
              <input type="number" name="value" required placeholder="۱۰" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">حداکثر استفاده</label>
              <input type="number" name="maxUses" defaultValue={100} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" disabled={loading} className="px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition disabled:opacity-60">{loading ? "ذخیره..." : "ذخیره"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition">انصراف</button>
          </div>
        </form>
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
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coupons.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-400">کد تخفیفی وجود ندارد</td></tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-mono font-medium text-slate-800">{coupon.code}</td>
                    <td className="px-5 py-3 text-slate-800">{coupon.type === "percent" ? `${coupon.value}٪` : `${coupon.value.toLocaleString("fa-IR")} تومان`}</td>
                    <td className="px-5 py-3 text-slate-600">{coupon.type === "percent" ? "درصدی" : "مبلغی"}</td>
                    <td className="px-5 py-3 text-slate-600">{coupon.usedCount} / {coupon.maxUses}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${coupon.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {coupon.isActive ? "فعال" : "غیرفعال"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button onClick={() => handleDelete(coupon.id)} className="text-red-500 hover:text-red-600 text-xs font-medium">حذف</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
