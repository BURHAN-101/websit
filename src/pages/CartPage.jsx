import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, Plus, Minus, ChevronRight, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { fmt } from "../utils/helpers";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, tax, total, clearCart, TAX_RATE } = useCart();
  const { isLoggedIn, user } = useAuth();
  const { addOrder } = useProducts();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [placed,  setPlaced]  = useState(false);
  const [coupon,  setCoupon]  = useState("");

  if (items.length === 0 && !placed) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <ShoppingBag size={64} className="mx-auto text-gray-200 mb-5" />
      <h2 className="font-display font-bold text-2xl text-gray-800">Your cart is empty</h2>
      <p className="text-gray-400 mt-2 mb-8">Looks like you haven't added anything yet.</p>
      <Link to="/products" className="btn-primary px-8 py-3 text-base">Start Shopping</Link>
    </div>
  );

  if (placed) return (
    <div className="max-w-md mx-auto px-4 py-24 text-center animate-fade-in">
      <div className="text-6xl mb-5">🎉</div>
      <h2 className="font-display font-bold text-2xl text-gray-800">Order Placed!</h2>
      <p className="text-gray-500 mt-2 mb-8">Thanks {user?.name?.split(" ")[0] ?? ""}! Your order is being processed.</p>
      <Link to="/products" className="btn-primary px-8 py-3 text-base">Continue Shopping</Link>
    </div>
  );

  const handleCheckout = async () => {
    if (!isLoggedIn) { navigate("/login?next=/cart"); return; }
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1200));
    addOrder({
      userId: user.id, userName: user.name,
      items: items.map(i => ({ productId: i.id, name: i.name, qty: i.qty, price: i.price })),
      total, tax, address: "123 Main St, New York, NY",
    });
    clearCart();
    setPlacing(false);
    setPlaced(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-display font-bold text-2xl text-gray-900 mb-6">
        Shopping Cart <span className="text-base font-body font-normal text-gray-400">({items.length} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="card flex gap-4 p-4">
              <Link to={`/product/${item.id}`} className="flex-shrink-0">
                <img src={item.images[0]} alt={item.name}
                     className="w-24 h-24 object-cover rounded-xl" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-semibold text-gray-800 hover:text-brand-600 transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-xs text-gray-400 mt-0.5">{item.brand}</p>
                <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                  {/* Qty controls */}
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}
                            className="p-2 hover:bg-gray-50 transition-colors text-gray-500">
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-sm font-semibold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}
                            className="p-2 hover:bg-gray-50 transition-colors text-gray-500">
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">{fmt(item.price * item.qty)}</span>
                    <button onClick={() => removeItem(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Continue shopping */}
          <Link to="/products"
                className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium pt-2">
            ← Continue Shopping
          </Link>
        </div>

        {/* Order summary */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Tag size={16} /> Promo Code
            </h3>
            <div className="flex gap-2">
              <input value={coupon} onChange={e => setCoupon(e.target.value)}
                     placeholder="Enter code..." className="input-field flex-1" />
              <button className="btn-ghost text-sm px-4">Apply</button>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3">
            <h3 className="font-semibold text-gray-800 text-lg">Order Summary</h3>

            <div className="space-y-2 text-sm">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-gray-600">
                  <span className="truncate max-w-[160px]">{item.name} ×{item.qty}</span>
                  <span className="font-medium flex-shrink-0">{fmt(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span><span>{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span><span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span><span>{fmt(tax)}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
              <span className="font-bold text-gray-900">Total</span>
              <span className="font-bold text-xl text-gray-900">{fmt(total)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={placing}
              className="w-full btn-primary py-3 text-base flex items-center justify-center gap-2 mt-1"
            >
              {placing ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"/>
                    <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                  Processing...
                </span>
              ) : (
                <>Proceed to Checkout <ChevronRight size={18} /></>
              )}
            </button>

            {!isLoggedIn && (
              <p className="text-xs text-gray-400 text-center">
                You'll need to{" "}
                <Link to="/login" className="text-brand-600 font-medium hover:underline">sign in</Link>
                {" "}to place an order.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
