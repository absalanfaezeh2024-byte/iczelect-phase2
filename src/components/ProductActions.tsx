"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";

export default function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (product.stock <= 0) return;

    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        priceFormatted: product.priceFormatted,
      },
      quantity
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-3 text-slate-600 hover:bg-slate-50"
          >
            −
          </button>
          <span className="px-4 py-3 font-medium min-w-[3rem] text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            className="px-4 py-3 text-slate-600 hover:bg-slate-50"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          className={`flex-1 py-3 px-6 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed ${
            added
              ? "bg-emerald-500 text-white"
              : "bg-sky-500 text-white hover:bg-sky-600"
          }`}
        >
          {product.stock === 0
            ? "ناموجود"
            : added
            ? "✓ به سبد اضافه شد"
            : "افزودن به سبد خرید"}
        </button>
      </div>

      <button className="mt-3 w-full py-3 rounded-xl border-2 border-sky-500 text-sky-600 font-semibold hover:bg-sky-50 transition">
        خرید سریع
      </button>
    </div>
  );
}
