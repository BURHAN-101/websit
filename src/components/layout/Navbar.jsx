import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart, Search, User, Menu, X, ChevronDown,
  Package, LogOut, LayoutDashboard, Heart,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useProducts } from "../../context/ProductContext";

export default function Navbar() {
  const { itemCount } = useCart();
  const { user, isAdmin, isLoggedIn, logout } = useAuth();
  const { searchProducts } = useProducts();
  const navigate   = useNavigate();
  const location   = useLocation();

  const [menuOpen,   setMenuOpen]   = useState(false);
  const [userOpen,   setUserOpen]   = useState(false);
  const [query,      setQuery]      = useState("");
  const [results,    setResults]    = useState([]);
  const [showDrop,   setShowDrop]   = useState(false);
  const searchRef  = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!searchRef.current?.contains(e.target)) setShowDrop(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on navigate
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 1) {
      setResults(searchProducts(val).slice(0, 5));
      setShowDrop(true);
    } else {
      setShowDrop(false);
    }
  };

  const submitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setShowDrop(false);
      setQuery("");
    }
  };

  const navLinks = [
    { label: "All Products", to: "/products" },
    { label: "Electronics", to: "/products?category=electronics" },
    { label: "Fashion", to: "/products?category=fashion" },
    { label: "Kitchen", to: "/products?category=kitchen" },
    { label: "Books", to: "/products?category=books" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-brand-400 text-navy-900 font-display font-bold text-sm px-2 py-1 rounded">NX</div>
            <span className="font-display font-bold text-lg text-white hidden sm:block">Nexus</span>
          </Link>

          {/* Search bar */}
          <div ref={searchRef} className="flex-1 max-w-2xl relative">
            <form onSubmit={submitSearch} className="flex">
              <input
                value={query}
                onChange={handleSearch}
                placeholder="Search products, brands..."
                className="w-full px-4 py-2 text-sm text-gray-900 rounded-l-lg
                           focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
              <button
                type="submit"
                className="bg-brand-400 hover:bg-brand-500 text-navy-900 px-4 py-2 rounded-r-lg
                           transition-colors flex items-center"
              >
                <Search size={18} strokeWidth={2.5} />
              </button>
            </form>

            {/* Search suggestions */}
            {showDrop && results.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl
                              border border-gray-100 z-50 overflow-hidden animate-fade-in">
                {results.map(p => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    onClick={() => { setShowDrop(false); setQuery(""); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                  >
                    <img src={p.images[0]} alt={p.name}
                         className="w-10 h-10 object-cover rounded" />
                    <div>
                      <p className="text-sm text-gray-800 font-medium">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.category} · ${p.price}</p>
                    </div>
                  </Link>
                ))}
                <button
                  onClick={submitSearch}
                  className="w-full text-left px-4 py-2 text-sm text-brand-600
                             bg-brand-50 hover:bg-brand-100 transition-colors font-medium"
                >
                  See all results for "{query}" →
                </button>
              </div>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserOpen(v => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-navy-700
                           text-white text-sm transition-colors"
              >
                <User size={18} />
                <span className="hidden md:block">
                  {isLoggedIn ? user.name.split(" ")[0] : "Account"}
                </span>
                <ChevronDown size={14} className={`transition-transform ${userOpen ? "rotate-180" : ""}`} />
              </button>

              {userOpen && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl shadow-xl
                                border border-gray-100 z-50 py-1 animate-fade-in">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-2.5 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                      {isAdmin && (
                        <Link to="/admin" onClick={() => setUserOpen(false)}
                              className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                          <LayoutDashboard size={15} /> Admin Dashboard
                        </Link>
                      )}
                      <Link to="/orders" onClick={() => setUserOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        <Package size={15} /> My Orders
                      </Link>
                      <Link to="/wishlist" onClick={() => setUserOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        <Heart size={15} /> Wishlist
                      </Link>
                      <hr className="my-1" />
                      <button onClick={() => { logout(); setUserOpen(false); }}
                              className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                        <LogOut size={15} /> Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" onClick={() => setUserOpen(false)}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 font-medium">
                        Sign In
                      </Link>
                      <Link to="/register" onClick={() => setUserOpen(false)}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg
                                        hover:bg-navy-700 text-white transition-colors">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-400 text-navy-900 text-xs
                                 font-bold rounded-full min-w-[18px] h-[18px] flex items-center
                                 justify-center px-1 animate-fade-in">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
              <span className="hidden md:block text-sm">Cart</span>
            </Link>

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(v => !v)}
                    className="lg:hidden p-2 rounded-lg hover:bg-navy-700 text-white transition-colors">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav bar */}
      <div className="bg-navy-800 text-white hidden lg:block">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2.5 text-sm font-medium hover:bg-navy-700 transition-colors
                            ${location.pathname + location.search === link.to ? "bg-navy-700 text-brand-400" : "text-gray-300"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-800 border-t border-navy-700 animate-slide-up">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-navy-700 hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
