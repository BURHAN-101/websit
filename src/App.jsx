import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider }    from "./context/AuthContext";
import { CartProvider }    from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";

// Layouts
import StoreLayout  from "./components/layout/StoreLayout";
import AdminLayout  from "./components/layout/AdminLayout";

// Store pages
import HomePage          from "./pages/HomePage";
import ProductListPage   from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage          from "./pages/CartPage";
import LoginPage         from "./pages/LoginPage";
import RegisterPage      from "./pages/RegisterPage";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts  from "./pages/admin/AdminProducts";
import AdminOrders    from "./pages/admin/AdminOrders";
import AdminUsers     from "./pages/admin/AdminUsers";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="text-7xl font-display font-bold text-gray-100">404</p>
      <h2 className="font-display font-bold text-2xl text-gray-800 mt-3">Page not found</h2>
      <p className="text-gray-400 mt-2 mb-6">The page you're looking for doesn't exist.</p>
      <a href="/" className="btn-primary px-8">Go Home</a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/websit/">
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <Routes>
              {/* ── Store ─────────────────────────────────────────── */}
              <Route element={<StoreLayout />}>
                <Route path="/"           element={<HomePage />} />
                <Route path="/products"   element={<ProductListPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart"       element={<CartPage />} />
                <Route path="/login"      element={<LoginPage />} />
                <Route path="/register"   element={<RegisterPage />} />
                <Route path="*"           element={<NotFound />} />
              </Route>

              {/* ── Admin ─────────────────────────────────────────── */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index                element={<AdminDashboard />} />
                <Route path="products"      element={<AdminProducts />} />
                <Route path="orders"        element={<AdminOrders />} />
                <Route path="users"         element={<AdminUsers />} />
                <Route path="analytics"     element={<AdminAnalytics />} />
              </Route>
            </Routes>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
