import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { products } from "@/lib/products";

const categories = [
  { name: "باتری شارژی", icon: "🔋", href: "/products?cat=battery" },
  { name: "شارژر و آداپتور", icon: "🔌", href: "/products?cat=charger" },
  { name: "قطعات الکترونیکی", icon: "⚙️", href: "/products?cat=parts" },
  { name: "لوازم جانبی", icon: "📦", href: "/products?cat=accessories" },
];

const featuredProducts = products.slice(0, 4);

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative bg-gradient-to-l from-sky-600 via-sky-500 to-cyan-500 text-white overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                فروشگاه تخصصی<br />قطعات و تجهیزات الکترونیک
              </h1>
              <p className="text-lg md:text-xl text-sky-100 mb-8">
                خرید آسان باتری، شارژر، آداپتور و قطعات الکترونیکی با تضمین کیفیت
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-sky-600 font-semibold hover:bg-sky-50 transition shadow-lg">
                  مشاهده محصولات
                </Link>
                <Link href="/products" className="inline-flex items-center px-6 py-3 rounded-xl border-2 border-white/40 text-white font-semibold hover:bg-white/10 transition">
                  جستجوی سریع
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">دسته‌بندی‌ها</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={cat.href} className="group bg-white rounded-2xl border border-slate-200 p-6 text-center hover:border-sky-300 hover:shadow-md transition">
                <div className="text-4xl mb-3">{cat.icon}</div>
                <div className="font-medium text-slate-700 group-hover:text-sky-600 transition">{cat.name}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">محصولات ویژه</h2>
            <Link href="/products" className="text-sky-600 hover:text-sky-700 text-sm font-medium">مشاهده همه ←</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition group">
                <Link href={`/products/${product.id}`}>
                  <div className="aspect-square bg-slate-100 flex items-center justify-center text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </Link>
                <div className="p-4">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-medium text-slate-800 mb-1 group-hover:text-sky-600 transition">{product.name}</h3>
                  </Link>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-sky-600">{product.priceFormatted} تومان</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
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
        </section>

        <section className="bg-white border-y border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">ضمانت اصالت کالا</h3>
                <p className="text-sm text-slate-500">تمام محصولات با ضمانت کیفیت عرضه می‌شوند</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">ارسال سریع</h3>
                <p className="text-sm text-slate-500">ارسال به سراسر کشور در کوتاه‌ترین زمان</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">پشتیبانی تخصصی</h3>
                <p className="text-sm text-slate-500">مشاوره فنی قبل و بعد از خرید</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
