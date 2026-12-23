import { prisma } from "@/lib/prisma";

export const metadata = { title: "لیست مشتریان | ICZ Elect" };

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">لیست مشتریان</h1>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">نام</th>
                <th className="text-right px-5 py-3 font-medium">موبایل</th>
                <th className="text-right px-5 py-3 font-medium">تعداد سفارش</th>
                <th className="text-right px-5 py-3 font-medium">تاریخ عضویت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-400">هنوز مشتری ثبت‌نام نکرده است</td></tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-800">{c.name || "—"}</td>
                    <td className="px-5 py-3 text-slate-600" dir="ltr">{c.mobile}</td>
                    <td className="px-5 py-3 text-slate-600">{c._count.orders}</td>
                    <td className="px-5 py-3 text-slate-500">{new Date(c.createdAt).toLocaleDateString("fa-IR")}</td>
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
