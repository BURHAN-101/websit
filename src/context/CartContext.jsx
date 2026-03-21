import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);
const TAX_RATE = 0.08; // 8%

const STORAGE_KEY = "nexus_cart";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };

    case "UPDATE_QTY": {
      if (action.payload.qty < 1) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
        ),
      };
    }
    case "CLEAR_CART":
      return { ...state, items: [] };

    case "LOAD_CART":
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) dispatch({ type: "LOAD_CART", payload: JSON.parse(stored) });
    } catch {}
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const addItem    = (product) => dispatch({ type: "ADD_ITEM", payload: product });
  const removeItem = (id)      => dispatch({ type: "REMOVE_ITEM", payload: id });
  const updateQty  = (id, qty) => dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  const clearCart  = ()        => dispatch({ type: "CLEAR_CART" });

  const itemCount  = state.items.reduce((acc, i) => acc + i.qty, 0);
  const subtotal   = state.items.reduce((acc, i) => acc + i.price * i.qty, 0);
  const tax        = subtotal * TAX_RATE;
  const total      = subtotal + tax;

  const isInCart   = (id) => state.items.some(i => i.id === id);
  const getQty     = (id) => state.items.find(i => i.id === id)?.qty ?? 0;

  return (
    <CartContext.Provider value={{
      items: state.items,
      itemCount, subtotal, tax, total, TAX_RATE,
      addItem, removeItem, updateQty, clearCart,
      isInCart, getQty,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
