import { Link } from "react-router-dom";
import { ArrowRight, Zap, Shield, Truck, RefreshCw } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ui/ProductCard";

const PERKS = [
  { icon: Truck,      label: "Free Shipping",    sub: "On orders over $50" },
  { icon: RefreshCw,  label: "Easy Returns",     sub: "30-day return policy" },
  { icon: Shield,     label: "Secure Checkout",  sub: "256-bit SSL encryption" },
  { icon: Zap,        label: "Fast Delivery",    sub: "2-day express available" },
];

export default function HomePage() {
  const { products, categories, getFeaturedProducts } = useProducts();
  const featured    = getFeaturedProducts();
  const newArrivals = products.filter(p => p.tags.includes("new")).slice(0, 4);
  const deals       = products.filter(p => p.tags.includes("deal")).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10"
             style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #ffa500 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ffa500 0%, transparent 40%)" }} />
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <span className="badge bg-brand-400/20 text-brand-400 mb-4">🔥 Summer Sale — Up to 40% Off</span>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mt-3">
              Everything You<br />
              <span className="text-brand-400">Need, Delivered.</span>
            </h1>
            <p className="mt-5 text-gray-300 text-lg max-w-lg leading-relaxed">
              Millions of products from top brands. Unbeatable prices, lightning-fast delivery, and
              world-class customer support.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/products" className="btn-primary flex items-center gap-2 text-base px-7 py-3">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/products?tags=deal" className="btn-ghost border-white/20 text-white hover:border-brand-400 text-base px-7 py-3">
                View Deals
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative product cards */}
        <div className="hidden xl:flex absolute right-12 top-1/2 -translate-y-1/2 gap-4 opacity-80">
          {products.slice(0, 3).map((p, i) => (
            <div key={p.id}
                 className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10 w-44"
                 style={{ transform: `translateY(${i % 2 === 1 ? "20px" : "0px"})` }}>
              <img src={p.images[0]} alt={p.name} className="w-full h-32 object-cover rounded-xl" />
              <p className="text-xs font-medium mt-2 text-white truncate">{p.name}</p>
              <p className="text-brand-400 text-sm font-bold">${p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Perks bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PERKS.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="p-2.5 bg-brand-50 rounded-xl text-brand-600 flex-shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-gray-900">Shop by Category</h2>
          <Link to="/products" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            All categories <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-white border border-gray-100
                         hover:border-brand-300 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-brand-300 transition-colors">
                <img src={cat.image} alt={cat.name}
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-semibold text-gray-700 group-hover:text-brand-600 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      {deals.length > 0 && (
        <section className="bg-gradient-to-r from-red-50 to-orange-50 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-gray-900">🔥 Deals of the Day</h2>
                <p className="text-sm text-gray-500 mt-0.5">Limited-time offers — don't miss out</p>
              </div>
              <Link to="/products?tags=deal" className="text-sm text-brand-600 font-medium flex items-center gap-1 hover:text-brand-700">
                All deals <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {deals.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Featured / Bestsellers */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-gray-900">Bestsellers</h2>
            <p className="text-sm text-gray-500 mt-0.5">Customer favourites, top rated</p>
          </div>
          <Link to="/products?tags=bestseller" className="text-sm text-brand-600 font-medium flex items-center gap-1 hover:text-brand-700">
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="bg-navy-900 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-white">New Arrivals</h2>
                <p className="text-sm text-gray-400 mt-0.5">Just landed — be the first</p>
              </div>
              <Link to="/products?tags=new" className="text-sm text-brand-400 font-medium flex items-center gap-1 hover:text-brand-300">
                See all new <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-brand-400 to-brand-500 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row
                        items-center justify-between gap-6 text-navy-900">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl">Get 10% Off Your First Order</h2>
            <p className="mt-2 text-navy-800">Sign up for our newsletter and receive an exclusive discount code.</p>
          </div>
          <Link to="/register" className="btn-secondary whitespace-nowrap px-8 py-3 text-base flex-shrink-0">
            Create Account →
          </Link>
        </div>
      </section>
    </div>
  );
}
