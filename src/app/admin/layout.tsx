import AdminSidebar from "@/components/AdminSidebar";

export const metadata = {
  title: "پنل مدیریت | ICZ Elect",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="text-sm text-slate-500">پنل مدیریت فروشگاه</div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">مدیر سیستم</span>
            <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center text-sm font-medium">
              ا
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
