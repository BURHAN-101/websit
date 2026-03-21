import { createContext, useContext, useState, useCallback } from "react";
import dbData from "../data/db.json";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(dbData.products);
  const [orders,   setOrders]   = useState(dbData.orders);
  const [users]                 = useState(dbData.users);
  const [salesData]             = useState(dbData.salesData);
  const [categories]            = useState(dbData.categories);

  // ── Product CRUD ────────────────────────────────────────────────────
  const addProduct = useCallback((productData) => {
    const newProduct = {
      ...productData,
      id: `p${Date.now()}`,
      rating: 0,
      reviewCount: 0,
      tags: productData.tags || [],
      images: productData.images?.length ? productData.images : [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      ],
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const getProduct = useCallback((id) => {
    return products.find(p => p.id === id) || null;
  }, [products]);

  // ── Order helpers ───────────────────────────────────────────────────
  const addOrder = useCallback((orderData) => {
    const newOrder = {
      ...orderData,
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      status: "processing",
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((id, status) => {
    setOrders(prev =>
      prev.map(o => (o.id === id ? { ...o, status } : o))
    );
  }, []);

  // ── Derived / filter helpers ─────────────────────────────────────────
  const getProductsByCategory = useCallback((cat) =>
    products.filter(p => p.category.toLowerCase() === cat.toLowerCase()),
  [products]);

  const searchProducts = useCallback((query) => {
    const q = query.toLowerCase();
    return products.filter(
      p => p.name.toLowerCase().includes(q) ||
           p.brand.toLowerCase().includes(q) ||
           p.category.toLowerCase().includes(q)
    );
  }, [products]);

  const getFeaturedProducts = useCallback(() =>
    products.filter(p => p.tags.includes("bestseller") || p.tags.includes("deal")).slice(0, 8),
  [products]);

  return (
    <ProductContext.Provider value={{
      products, orders, users, salesData, categories,
      addProduct, updateProduct, deleteProduct, getProduct,
      addOrder, updateOrderStatus,
      getProductsByCategory, searchProducts, getFeaturedProducts,
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
}
