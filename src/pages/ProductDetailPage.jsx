import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight,
  Star, Check, Truck, RefreshCw, Shield, Plus, Minus,
} from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { fmt, discount } from "../utils/helpers";
import ProductCard from "../components/ui/ProductCard";
import { StarRow } from "../components/ui/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { getProduct, products } = useProducts();
  const { addItem, isInCart, getQty, updateQty } = useCart();
  const navigate = useNavigate();

  const product = getProduct(id);
  const [imgIdx,  setImgIdx]  = useState(0);
  const [qty,     setQty]     = useState(1);
  const [addedMsg, setAddedMsg] = useState(false);

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-4xl mb-4">😕</p>
      <h2 className="font-display font-bold text-2xl text-gray-800 mb-2">Product not found</h2>
      <Link to="/products" className="btn-primary mt-4 inline-flex">Back to Products</Link>
    </div>
  );

  const savings   = discount(product.originalPrice, product.price);
  const inCart    = isInCart(product.id);
  const cartQty   = getQty(product.id);

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem({ ...product, qty });
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-7">
        <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-brand-600 transition-colors">Products</Link>
        <ChevronRight size={14} />
        <Link to={`/products?category=${product.category.toLowerCase()}`}
              className="hover:text-brand-600 transition-colors">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-600 truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative bg-gray-50 rounded-2xl overflow-hidden aspect-square">
            <img
              src={product.images[imgIdx]}
              alt={product.name}
              className="w-full h-full object-cover animate-fade-in"
              key={imgIdx}
            />
            {/* Nav arrows */}
            {product.images.length > 1 && (
              <>
                <button onClick={() => setImgIdx(i => (i - 1 + product.images.length) % product.images.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md
                                   rounded-full p-2 transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={() => setImgIdx(i => (i + 1) % product.images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md
                                   rounded-full p-2 transition-colors">
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all
                                    ${imgIdx === i ? "border-brand-400 shadow-sm" : "border-gray-200 hover:border-gray-300"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{product.brand}</span>
              {product.tags.map(t => (
                <span key={t} className={`badge text-xs capitalize
                  ${t === "new" ? "bg-blue-100 text-blue-700" :
                    t === "deal" ? "bg-red-100 text-red-700" :
                    "bg-orange-100 text-orange-700"}`}>
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-gray-900 leading-tight">
              {product.name}
            </h1>
          </div>

          <StarRow rating={product.rating} count={product.reviewCount} />

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">{fmt(product.price)}</span>
            {savings > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{fmt(product.originalPrice)}</span>
                <span className="badge bg-red-100 text-red-600 text-sm">Save {savings}%</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Key Features</h3>
            <ul className="space-y-1.5">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check size={15} className="text-green-500 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            {product.stock > 0 ? (
              <>
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-green-600 font-medium">
                  {product.stock <= 10 ? `Only ${product.stock} left!` : "In Stock"}
                </span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm text-red-600 font-medium">Out of Stock</span>
              </>
            )}
          </div>

          {/* Qty + Add to Cart */}
          {!inCart ? (
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                        className="p-3 hover:bg-gray-50 transition-colors text-gray-600">
                  <Minus size={16} />
                </button>
                <span className="px-5 text-sm font-semibold text-gray-800">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                        className="p-3 hover:bg-gray-50 transition-colors text-gray-600">
                  <Plus size={16} />
                </button>
              </div>
              <button onClick={handleAdd} disabled={product.stock === 0}
                      className={`flex-1 btn-primary text-base py-3 flex items-center justify-center gap-2
                                  ${addedMsg ? "bg-green-500 hover:bg-green-600 text-white" : ""}`}>
                {addedMsg ? <><Check size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
              </button>
              <button onClick={() => navigate("/cart")}
                      className="btn-secondary text-base py-3 px-5">Buy Now</button>
            </div>
          ) : (
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center border border-green-200 bg-green-50 rounded-xl overflow-hidden">
                <button onClick={() => updateQty(product.id, cartQty - 1)}
                        className="p-3 hover:bg-green-100 transition-colors text-green-700">
                  <Minus size={16} />
                </button>
                <span className="px-5 text-sm font-semibold text-green-700">{cartQty} in cart</span>
                <button onClick={() => updateQty(product.id, cartQty + 1)}
                        className="p-3 hover:bg-green-100 transition-colors text-green-700">
                  <Plus size={16} />
                </button>
              </div>
              <button onClick={() => navigate("/cart")} className="flex-1 btn-secondary py-3 text-base">
                Go to Cart →
              </button>
            </div>
          )}

          {/* Wishlist + Share */}
          <div className="flex items-center gap-2">
            <button className="btn-ghost flex items-center gap-2 text-sm">
              <Heart size={15} /> Add to Wishlist
            </button>
            <button className="btn-ghost flex items-center gap-2 text-sm">
              <Share2 size={15} /> Share
            </button>
          </div>

          {/* Delivery perks */}
          <div className="border border-gray-100 rounded-xl divide-y divide-gray-100">
            {[
              { icon: Truck,      text: "Free delivery on orders over $50" },
              { icon: RefreshCw,  text: "30-day hassle-free returns" },
              { icon: Shield,     text: "2-year manufacturer warranty" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 px-4 py-3">
                <Icon size={16} className="text-brand-500 flex-shrink-0" />
                <span className="text-sm text-gray-600">{text}</span>
              </div>
            ))}
          </div>

          {/* SKU */}
          <p className="text-xs text-gray-400">SKU: {product.sku}</p>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
