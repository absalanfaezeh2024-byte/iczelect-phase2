"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { submitOrderAction } from "@/app/actions/orders";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const totalFormatted = totalPrice.toLocaleString("fa-IR");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) { setError("سبد خرید خالی است"); return; }
    setError("");
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await submitOrderAction({
      customerName: String(formData.get("name") || ""),
      mobile: String(formData.get("mobile") || ""),
      address: String(formData.get("address") || ""),
      city: String(formData.get("city") || ""),
      province: String(formData.get("province") || ""),
      postalCode: String(formData.get("postalCode") || ""),
      items: items.map((item) => ({ productId: item.id, quantity: item.quantity, price: item.price })),
    });
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    if (result.success && result.order) {
      clearCart();
      setSuccess(`سفارش شما با شماره ${result.order.orderNumber} ثبت شد.`);
      setTimeout(() => router.push("/"), 3000);
    }
  }

  if (items.length === 0 && !success) {
    return (
      <>
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-16 text-center">
          <p className="text-slate-500 mb-4">سبد خرید شما خالی است.</p>
          <Link href="/products" className="text-sky-600 hover:underline">بازگشت به محصولات</Link>
        </main>
        <Footer />
      </>
    );
  }

  if (success) {
    return (
      <>
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 max-w-md mx-auto">
            <div className="text-4xl mb-4">✓</div>
            <h1 className="text-xl font-bold text-green-800 mb-2">سفارش ثبت شد</h1>
            <p className="text-green-700">{success}</p>
            <p className="text-sm text-green-600 mt-4">در حال انتقال به صفحه اصلی...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-8">ثبت سفارش</h1>
        {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="font-bold text-slate-800 mb-4">۱. اطلاعات تماس</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">نام و نام خانوادگی *</label>
                    <input type="text" name="name" required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="نام کامل" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">شماره موبایل *</label>
                    <input type="tel" name="mobile" required className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="09123456789" dir="ltr" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="font-bold text-slate-800 mb-4">۲. آدرس تحویل</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">استان</label>
                    <select name="province" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                      <option value="">انتخاب استان</option>
                      <option>تهران</option>
                      <option>اصفهان</option>
                      <option>فارس</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">شهر</label>
                    <input type="text" name="city" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">آدرس کامل *</label>
                    <textarea name="address" required rows={3} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">کد پستی</label>
                    <input type="text" name="postalCode" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" dir="ltr" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="font-bold text-slate-800 mb-4">۳. روش پرداخت</h2>
                <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-sky-500 bg-sky-50 cursor-pointer">
                  <input type="radio" name="payment" defaultChecked className="text-sky-500 focus:ring-sky-500" />
                  <div>
                    <div className="font-medium text-slate-800">پرداخت آنلاین</div>
                    <div className="text-sm text-slate-500">پرداخت امن (به‌زودی)</div>
                  </div>
                </label>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
                <h2 className="font-bold text-slate-800 mb-4">خلاصه سفارش</h2>
                <div className="space-y-3 text-sm border-b border-slate-100 pb-4 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-slate-600">{item.name} × {item.quantity}</span>
                      <span>{(item.price * item.quantity).toLocaleString("fa-IR")}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-500">جمع جزء</span>
                  <span className="font-medium">{totalFormatted} تومان</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">ارسال</span>
                  <span className="font-medium text-green-600">رایگان</span>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="font-bold text-slate-800">قابل پرداخت</span>
                  <span className="text-xl font-bold text-sky-600">{totalFormatted} تومان</span>
                </div>
                <button type="submit" disabled={loading} className="mt-6 w-full py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition disabled:opacity-60">
                  {loading ? "در حال ثبت..." : "ثبت نهایی سفارش"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
