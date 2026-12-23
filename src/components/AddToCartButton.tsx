"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";

type Props = {
  product: {
    id: number;
    name: string;
    price: number;
    priceFormatted: string;
  };
  stock?: number;
  className?: string;
  children?: React.ReactNode;
};

export default function AddToCartButton({ product, stock = 1, className = "", children }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (stock <= 0) return;

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      priceFormatted: product.priceFormatted,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const disabled = stock <= 0;

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        w-full py-2.5 rounded-xl text-sm font-medium transition
        disabled:opacity-50 disabled:cursor-not-allowed
        ${added
          ? "bg-emerald-500 text-white"
          : "bg-sky-500 text-white hover:bg-sky-600"
        }
        ${className}
      `}
    >
      {disabled
        ? "ناموجود"
        : added
        ? "✓ اضافه شد"
        : children || "افزودن به سبد"}
    </button>
  );
}
