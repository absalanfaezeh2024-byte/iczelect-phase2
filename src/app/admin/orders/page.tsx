export const metadata = {
  title: "مدیریت سفارش‌ها | ICZ Elect",
};

const orders = [
  { id: "ORD-1042", customer: "علی محمدی", mobile: "۰۹۱۲۳۴۵۶۷۸۹", amount: "۷۹۰,۰۰۰", date: "۱۴۰۳/۱۰/۰۲", status: "پرداخت شده", statusColor: "bg-green-100 text-green-700" },
  { id: "ORD-1041", customer: "سارا احمدی", mobile: "۰۹۱۲۱۱۱۲۲۳۳", amount: "۲۱۵,۰۰۰", date: "۱۴۰۳/۱۰/۰۲", status: "در انتظار پرداخت", statusColor: "bg-yellow-100 text-yellow-700" },
  { id: "ORD-1040", customer: "رضا کریمی", mobile: "۰۹۳۵۶۶۶۷۷۸۸", amount: "۱,۲۵۰,۰۰۰", date: "۱۴۰۳/۱۰/۰۱", status: "ارسال شده", statusColor: "bg-blue-100 text-blue-700" },
  { id: "ORD-1039", customer: "مریم حسینی", mobile: "۰۹۱۹۸۸۸۹۹۰۰", amount: "۳۵۰,۰۰۰", date: "۱۴۰۳/۱۰/۰۱", status: "پرداخت شده", statusColor: "bg-green-100 text-green-700" },
  { id: "ORD-1038", customer: "حسین نوری", mobile: "۰۹۱۰۰۰۰۱۱۲۲", amount: "۹۵,۰۰۰", date: "۱۴۰۳/۰۹/۳۰", status: "لغو شده", statusColor: "bg-red-100 text-red-700" },
  { id: "ORD-1037", customer: "زهرا موسوی", mobile: "۰۹۳۳۴۴۴۵۵۶۶", amount: "۵۸۰,۰۰۰", date: "۱۴۰۳/۰۹/۳۰", status: "تحویل شده", statusColor: "bg-emerald-100 text-emerald-700" },
];

export default function AdminOrdersPage() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">مدیریت سفارش‌ها</h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="جستجوی شماره سفارش یا نام مشتری..."
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <select className="rounded-xl border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
          <option>همه وضعیت‌ها</option>
          <option>در انتظار پرداخت</option>
          <option>پرداخت شده</option>
          <option>ارسال شده</option>
          <option>تحویل شده</option>
          <option>لغو شده</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-5 py-3 font-medium">شماره سفارش</th>
                <th className="text-right px-5 py-3 font-medium">مشتری</th>
                <th className="text-right px-5 py-3 font-medium">موبایل</th>
                <th className="text-right px-5 py-3 font-medium">مبلغ</th>
                <th className="text-right px-5 py-3 font-medium">تاریخ</th>
                <th className="text-right px-5 py-3 font-medium">وضعیت</th>
                <th className="text-right px-5 py-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-slate-800">{order.id}</td>
                  <td className="px-5 py-3 text-slate-600">{order.customer}</td>
                  <td className="px-5 py-3 text-slate-600" dir="ltr">{order.mobile}</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{order.amount} تومان</td>
                  <td className="px-5 py-3 text-slate-600">{order.date}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <button className="text-sky-600 hover:text-sky-700 text-xs font-medium">جزئیات</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
