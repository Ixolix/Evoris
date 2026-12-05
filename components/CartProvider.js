"use client";
import { getProduct } from "@/lib/products";
import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem("cart"); const v = JSON.parse(s || "[]"); if (Array.isArray(v)) setItems(v.filter((i) => getProduct(i.slug) && i.qty > 0)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("cart", JSON.stringify(items)); } catch {}
  }, [items, ready]);
  const add = (slug, n = 1) => setItems((c) => c.some((i) => i.slug === slug)
    ? c.map((i) => (i.slug === slug ? { ...i, qty: Math.min(i.qty + n, 10) } : i))
    : [...c, { slug, qty: n }]);
  const setQty = (slug, qty) => setItems((c) => qty < 1
    ? c.filter((i) => i.slug !== slug)
    : c.map((i) => (i.slug === slug ? { ...i, qty: Math.min(qty, 10) } : i)));
  const clear = () => setItems([]);
  const count = items.filter((i) => getProduct(i.slug)).reduce((n, i) => n + i.qty, 0);
  return <Ctx.Provider value={{ items, add, setQty, clear, count }}>{children}</Ctx.Provider>;
}
