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
  const [items, setItems] = useState(() =&gt; readLocal().items);

  useEffect(() =&gt; {
    writeLocal({ items });
  }, [items]);

  const add = (product, qty = 1) =&gt; {
    setItems((prev) =&gt; {
      const existing = prev.find((i) =&gt; i.id === product.id);
      if (existing) {
        return prev.map((i) =&gt; (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.images?.[0], qty }];
    });
  };

  const remove = (id) =&gt; setItems((prev) =&gt; prev.filter((i) =&gt; i.id !== id));
  const clear = () =&gt; setItems([]);
  const updateQty = (id, qty) =&gt; setItems((prev) =&gt; prev.map((i) =&gt; (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, 99)) } : i)));

  const totals = useMemo(() =&gt; {
    const count = items.reduce((a, b) =&gt; a + b.qty, 0);
    const subtotal = items.reduce((a, b) =&gt; a + b.price * b.qty, 0);
    return { count, subtotal };
  }, [items]);

  const value = useMemo(() =&gt; ({ items, add, remove, clear, updateQty, totals }), [items, totals]);

  return &lt;CartContext.Provider value={value}&gt;{children}&lt;/CartContext.Provider&gt;;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}