import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

function readLocal() {
  try {
    const raw = localStorage.getItem("cart_v1");
    return raw ? JSON.parse(raw) : { items: [] };
  } catch (e) {
    return { items: [] };
  }
}

function writeLocal(state) {
  try {
    localStorage.setItem("cart_v1", JSON.stringify(state));
  } catch (e) {}
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readLocal().items);

  useEffect(() => {
    writeLocal({ items });
  }, [items]);

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.images?.[0], qty }];
    });
  };

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);
  const updateQty = (id, qty) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, 99)) } : i)));

  const totals = useMemo(() => {
    const count = items.reduce((a, b) => a + b.qty, 0);
    const subtotal = items.reduce((a, b) => a + b.price * b.qty, 0);
    return { count, subtotal };
  }, [items]);

  const value = useMemo(() => ({ items, add, remove, clear, updateQty, totals }), [items, totals]);

  return &lt;CartContext.Provider value={value}>{children}&lt;/CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}