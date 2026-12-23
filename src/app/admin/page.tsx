import Link from "next/link";

const stats = [
  { label: "سفارش‌های امروز", value: "۱۲", change: "+۳", color: "bg-sky-500" },
  { label: "فروش امروز", value: "۴,۸۵۰,۰۰۰", change: "+۱۲٪", color: "bg-emerald-500" },
  { label: "محصولات موجود", value: "۱۴۸", change: "", color: "bg-violet-500" },
  { label: "مشتریان جدید", value: "۷", change: "+۲", color: "bg-amber-500" },
];

const recentOrders = [
  { id: "ORD-1042", customer: "علی محمدی", amount: "۷۹۰,۰۰۰", status: "پرداخت شده", statusColor: "bg-green-100 text-green-700" },
  { id: "ORD-1041", customer: "سارا احمدی", amount: "۲۱۵,۰۰۰", status: "در انتظار", statusColor: "bg-yellow-100 text-yellow-700" },
  { id: "ORD-1040", customer: "رضا کریمی", amount: "۱,۲۵۰,۰۰۰", status: "ارسال شده", statusColor: "bg-blue-100 text-blue-700" },
  { id: "ORD-1039", customer: "مریم حسینی", amount: "۳۵۰,۰۰۰", status: "پرداخت شده", statusColor: "bg-green-100 text-green-700" },
  { id: "ORD-1038", customer: "حسین نوری", amount: "۹۵,۰۰۰", status: "لغو شده", statusColor: "bg-red-100 text-red-700" },
];

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">داشبورد</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${stat.color} opacity-90`} />
            </div>
            {stat.change && (
              <p className="text-xs text-emerald-600 mt-3">{stat.change} نسبت به دیروز</p>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-800">آخرین سفارش‌ها</h2>
          <Link href="/admin/orders" className="text-sm text-sky-600 hover:underline">
            مشاهده همه
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-right px-6 py-3 font-medium">شماره سفارش</th>
                <th className="text-right px-6 py-3 font-medium">مشتری</th>
                <th className="text-right px-6 py-3 font-medium">مبلغ</th>
                <th className="text-right px-6 py-3 font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3 font-medium text-slate-800">{order.id}</td>
                  <td className="px-6 py-3 text-slate-600">{order.customer}</td>
                  <td className="px-6 py-3 text-slate-800">{order.amount} تومان</td>
                  <td className="px-6 py-3">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                      {order.status}
                    </span>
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
