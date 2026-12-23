import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { products, categories } from "@/lib/products";

export const metadata = {
  title: "محصولات | ICZ Elect",
  description: "لیست کامل محصولات الکترونیکی ICZ Elect",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; q?: string }>;
}) {
  const params = await searchParams;
  const category = params.cat || "all";
  const query = params.q || "";

  let filtered = products;
  if (category !== "all") {
    filtered = filtered.filter((p) => p.categorySlug === category);
  }
  if (query) {
    filtered = filtered.filter(
      (p) => p.name.includes(query) || p.description.includes(query) || p.category.includes(query)
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-24">
              <h2 className="font-bold text-slate-800 mb-4">دسته‌بندی</h2>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={cat.slug === "all" ? "/products" : `/products?cat=${cat.slug}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition ${
                        category === cat.slug ? "bg-sky-50 text-sky-700 font-medium" : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">محصولات</h1>
                <p className="text-sm text-slate-500 mt-1">{filtered.length} کالا یافت شد</p>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="text-slate-500">محصولی یافت نشد.</p>
                <Link href="/products" className="inline-block mt-4 text-sky-600 hover:underline">مشاهده همه محصولات</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-sky-200 transition group">
                    <Link href={`/products/${product.id}`}>
                      <div className="aspect-square bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-sky-50 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </Link>
                    <div className="p-4">
                      <div className="text-xs text-sky-600 mb-1">{product.category}</div>
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-medium text-slate-800 group-hover:text-sky-600 transition line-clamp-2">{product.name}</h3>
                      </Link>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-lg font-bold text-sky-600">{product.priceFormatted} <span className="text-sm font-normal">تومان</span></span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${product.stock > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                          {product.stock > 0 ? "موجود" : "ناموجود"}
                        </span>
                      </div>
                      <div className="mt-4">
                        <AddToCartButton product={{ id: product.id, name: product.name, price: product.price, priceFormatted: product.priceFormatted }} stock={product.stock} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
