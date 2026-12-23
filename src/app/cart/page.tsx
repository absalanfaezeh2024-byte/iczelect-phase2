"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();
  const totalFormatted = totalPrice.toLocaleString("fa-IR");

  return (
    <>
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-8">سبد خرید</h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-500 mb-4">سبد خرید شما خالی است.</p>
            <Link href="/products" className="inline-flex px-6 py-3 rounded-xl bg-sky-500 text-white font-medium hover:bg-sky-600 transition">
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-800 truncate">{item.name}</h3>
                    <p className="text-sky-600 font-semibold mt-1">{item.priceFormatted} تومان</p>
                  </div>
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 text-slate-600 hover:bg-slate-50">−</button>
                    <span className="px-3 py-1.5 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 text-slate-600 hover:bg-slate-50">+</button>
                  </div>
                  <div className="text-left font-semibold text-slate-800 w-28">
                    {(item.price * item.quantity).toLocaleString("fa-IR")} تومان
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
                <h2 className="font-bold text-slate-800 mb-4">خلاصه سفارش</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">جمع جزء</span>
                    <span className="font-medium">{totalFormatted} تومان</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">هزینه ارسال</span>
                    <span className="font-medium text-green-600">رایگان</span>
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <label className="text-sm text-slate-600 mb-2 block">کد تخفیف</label>
                  <div className="flex gap-2">
                    <input type="text" placeholder="کد را وارد کنید" className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
                    <button className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition">اعمال</button>
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-slate-100 flex justify-between items-center">
                  <span className="font-bold text-slate-800">مبلغ قابل پرداخت</span>
                  <span className="text-xl font-bold text-sky-600">{totalFormatted} تومان</span>
                </div>
                <Link href="/checkout" className="mt-6 block w-full text-center py-3.5 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition">
                  ادامه و ثبت سفارش
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
