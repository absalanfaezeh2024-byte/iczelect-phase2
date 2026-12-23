import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import ProductActions from "@/components/ProductActions";
import { getProductById, products } from "@/lib/products";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  return (
    <>
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-slate-500 mb-6">
          <Link href="/" className="hover:text-sky-600">خانه</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-sky-600">محصولات</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="aspect-square bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>

          <div>
            <div className="text-sm text-sky-600 mb-2">{product.category}</div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-sky-600">{product.priceFormatted} <span className="text-lg font-normal">تومان</span></span>
              <span className={`text-sm px-3 py-1 rounded-full ${product.stock > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                {product.stock > 0 ? `موجود (${product.stock} عدد)` : "ناموجود"}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-slate-800 mb-3">مشخصات فنی</h3>
              <dl className="space-y-2">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between text-sm">
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="text-slate-800 font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ProductActions product={product} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
