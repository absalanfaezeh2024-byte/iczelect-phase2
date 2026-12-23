import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const metadata = { title: "مدیریت نظرات | ICZ Elect" };

async function toggleReview(id: number, isVisible: boolean) {
  "use server";
  await prisma.review.update({ where: { id }, data: { isVisible: !isVisible } });
  revalidatePath("/admin/reviews");
}

async function deleteReview(id: number) {
  "use server";
  await prisma.review.delete({ where: { id } });
  revalidatePath("/admin/reviews");
}

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">مدیریت نظرات</h1>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">کاربر</th>
                <th className="text-right px-5 py-3 font-medium">امتیاز</th>
                <th className="text-right px-5 py-3 font-medium">نظر</th>
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">تاریخ</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reviews.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-400">نظری ثبت نشده است</td></tr>
              ) : (
                reviews.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-800">{r.userName}</td>
                    <td className="px-5 py-3 text-amber-500">{"★".repeat(r.rating)}</td>
                    <td className="px-5 py-3 text-slate-600 max-w-xs truncate">{r.comment}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${r.isVisible ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                        {r.isVisible ? "نمایش" : "مخفی"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-500">{new Date(r.createdAt).toLocaleDateString("fa-IR")}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <form action={toggleReview.bind(null, r.id, r.isVisible)}>
                          <button type="submit" className="text-sky-600 hover:text-sky-700 text-xs font-medium">{r.isVisible ? "مخفی" : "نمایش"}</button>
                        </form>
                        <form action={deleteReview.bind(null, r.id)}>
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
