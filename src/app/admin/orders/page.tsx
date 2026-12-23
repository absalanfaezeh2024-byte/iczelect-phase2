import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const metadata = { title: "مدیریت سفارش‌ها | ICZ Elect" };

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: "در انتظار", color: "bg-amber-100 text-amber-700" },
  paid: { label: "پرداخت‌شده", color: "bg-blue-100 text-blue-700" },
  shipped: { label: "ارسال‌شده", color: "bg-sky-100 text-sky-700" },
  delivered: { label: "تحویل‌شده", color: "bg-green-100 text-green-700" },
  cancelled: { label: "لغو‌شده", color: "bg-red-100 text-red-700" },
};

async function updateOrderStatus(id: number, status: string) {
  "use server";
  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin/orders");
}

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">مدیریت سفارش‌ها</h1>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">شماره سفارش</th>
                <th className="text-right px-5 py-3 font-medium">مشتری</th>
                <th className="text-right px-5 py-3 font-medium">موبایل</th>
                <th className="text-right px-5 py-3 font-medium">مبلغ</th>
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">تاریخ</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-8 text-center text-slate-400">هنوز سفارشی ثبت نشده است</td></tr>
              ) : (
                orders.map((o) => {
                  const st = statusMap[o.status] || statusMap.pending;
                  return (
                    <tr key={o.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-mono font-medium text-slate-800">{o.orderNumber}</td>
                      <td className="px-5 py-3 text-slate-800">{o.customerName}</td>
                      <td className="px-5 py-3 text-slate-600" dir="ltr">{o.mobile}</td>
                      <td className="px-5 py-3 font-medium text-slate-800">{o.total.toLocaleString("fa-IR")} تومان</td>
                      <td className="px-5 py-3"><span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${st.color}`}>{st.label}</span></td>
                      <td className="px-5 py-3 text-slate-500">{new Date(o.createdAt).toLocaleDateString("fa-IR")}</td>
                      <td className="px-5 py-3">
                        {o.status === "pending" && (
                          <form action={updateOrderStatus.bind(null, o.id, "shipped")}>
                            <button type="submit" className="text-sky-600 hover:text-sky-700 text-xs font-medium">ارسال شد</button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
