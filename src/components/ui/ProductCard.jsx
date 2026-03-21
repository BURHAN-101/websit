import { Link } from "react-router-dom";
import { ShoppingCart, Star, Heart, Zap } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { fmt, discount } from "../../utils/helpers";

const TAG_STYLES = {
  bestseller: "bg-orange-100 text-orange-700",
  deal:       "bg-red-100 text-red-700",
  new:        "bg-blue-100 text-blue-700",
};

export default function ProductCard({ product, layout = "grid" }) {
  const { addItem, isInCart } = useCart();
  const inCart  = isInCart(product.id);
  const savings = discount(product.originalPrice, product.price);

  if (layout === "list") {
    return (
      <div className="card flex gap-4 p-4 animate-fade-in">
        <Link to={`/product/${product.id}`} className="flex-shrink-0">
          <img src={product.images[0]} alt={product.name}
               className="w-32 h-32 object-cover rounded-lg" />
        </Link>
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <Link to={`/product/${product.id}`}>
              <h3 className="font-semibold text-gray-900 hover:text-brand-600 line-clamp-2 text-sm leading-snug">
                {product.name}
              </h3>
            </Link>
            {product.tags[0] && (
              <span className={`badge flex-shrink-0 ${TAG_STYLES[product.tags[0]]}`}>
                {product.tags[0]}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-0.5">{product.brand} · {product.category}</p>
          <StarRow rating={product.rating} count={product.reviewCount} className="mt-1" />
          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">{product.description}</p>
          <div className="mt-auto pt-3 flex items-center gap-3">
            <PriceBlock price={product.price} originalPrice={product.originalPrice} savings={savings} />
            <button
              onClick={() => addItem(product)}
              disabled={product.stock === 0}
              className={`btn-primary text-sm py-1.5 px-4 ${inCart ? "bg-green-500 hover:bg-green-600 text-white" : ""}`}
            >
              {inCart ? "✓ In Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card group relative flex flex-col animate-fade-in">
      {/* Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
        {product.tags.slice(0, 2).map(t => (
          <span key={t} className={`badge text-xs ${TAG_STYLES[t]}`}>{t}</span>
        ))}
        {savings > 0 && (
          <span className="badge bg-red-500 text-white text-xs">-{savings}%</span>
        )}
      </div>

      {/* Wishlist */}
      <button className="absolute top-2.5 right-2.5 z-10 p-1.5 bg-white rounded-full shadow-sm
                         opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500">
        <Heart size={15} />
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-gray-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-400 mb-0.5">{product.brand}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-gray-900 hover:text-brand-600
                         line-clamp-2 leading-snug transition-colors">
            {product.name}
          </h3>
        </Link>

        <StarRow rating={product.rating} count={product.reviewCount} className="mt-2" />

        {/* Stock warning */}
        {product.stock <= 10 && product.stock > 0 && (
          <p className="text-xs text-orange-600 mt-1.5 font-medium">
            Only {product.stock} left in stock!
          </p>
        )}

        <div className="mt-auto pt-3">
          <PriceBlock price={product.price} originalPrice={product.originalPrice} savings={savings} />

          <button
            onClick={() => addItem(product)}
            disabled={product.stock === 0}
            className={`mt-2.5 w-full text-sm py-2 rounded-lg font-semibold transition-all duration-200
                        flex items-center justify-center gap-1.5 active:scale-95
                        ${product.stock === 0
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : inCart
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : "btn-primary"}`}
          >
            {product.stock === 0 ? (
              "Out of Stock"
            ) : inCart ? (
              <>✓ In Cart</>
            ) : (
              <><ShoppingCart size={15} /> Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function StarRow({ rating, count, className = "" }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={12}
            className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500">{rating}</span>
      <span className="text-xs text-gray-400">({count.toLocaleString()})</span>
    </div>
  );
}

function PriceBlock({ price, originalPrice, savings }) {
  return (
    <div className="flex items-baseline gap-2 flex-wrap">
      <span className="text-lg font-bold text-gray-900">{fmt(price)}</span>
      {savings > 0 && (
        <span className="text-xs text-gray-400 line-through">{fmt(originalPrice)}</span>
      )}
    </div>
  );
}
