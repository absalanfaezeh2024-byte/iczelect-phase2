"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/admin", label: "داشبورد", icon: "📊" },
  { href: "/admin/products", label: "محصولات", icon: "📦" },
  { href: "/admin/orders", label: "سفارش‌ها", icon: "🛒" },
  { href: "/admin/customers", label: "مشتریان", icon: "👥" },
  { href: "/admin/reviews", label: "نظرات", icon: "💬" },
  { href: "/admin/coupons", label: "کدهای تخفیف", icon: "🏷️" },
  { href: "/admin/settings", label: "تنظیمات", icon: "⚙️" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col shrink-0">
      <div className="p-5 border-b border-slate-800">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-sm">
            ICZ
          </div>
          <div>
            <div className="font-bold text-white text-sm">ICZ Elect</div>
            <div className="text-xs text-slate-400">پنل مدیریت</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                isActive
                  ? "bg-sky-500/20 text-sky-400 font-medium"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          ← بازگشت به فروشگاه
        </Link>
      </div>
    </aside>
  );
}
