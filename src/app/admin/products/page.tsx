import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteProductAction } from "@/app/actions/products";

export const metadata = { title: "مدیریت محصولات | ICZ Elect" };

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { id: "desc" } });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">مدیریت محصولات</h1>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-600 transition">
          <span className="text-lg leading-none">+</span>
          افزودن محصول جدید
        </Link>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">محصول</th>
                <th className="text-right px-5 py-3 font-medium">دسته‌بندی</th>
                <th className="text-right px-5 py-3 font-medium">قیمت</th>
                <th className="text-right px-5 py-3 font-medium">موجودی</th>
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-400">محصولی وجود ندارد. <Link href="/admin/products/new" className="text-sky-600 hover:underline">افزودن محصول</Link></td></tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3"><span className="font-medium text-slate-800">{product.name}</span></td>
                    <td className="px-5 py-3 text-slate-600">{product.category}</td>
                    <td className="px-5 py-3 font-medium text-slate-800">{product.price.toLocaleString("fa-IR")} تومان</td>
                    <td className="px-5 py-3 text-slate-600">{product.stock}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {product.stock > 0 ? "موجود" : "ناموجود"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/products/${product.id}`} className="text-sky-600 hover:text-sky-700 text-xs font-medium">ویرایش</Link>
                        <form action={async () => { "use server"; await deleteProductAction(product.id); }}>
                          <button type="submit" className="text-red-500 hover:text-red-600 text-xs font-medium">حذف</button>
                        </form>
                      </div>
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
