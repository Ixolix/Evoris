"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { getProduct, formatPrice } from "@/lib/products";
import { SHIPPING_CENTS } from "@/lib/site";

export default function CartView({ lang, t }) {
  const { items, setQty } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [ok, setOk] = useState(false);
  const rows = items.map((i) => ({ ...i, p: getProduct(i.slug) })).filter((r) => r.p);
  if (!rows.length) return <p>{t.cartEmpty}</p>;
  const sub = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
  const ship = SHIPPING_CENTS / 100;

  async function pay() {
    setBusy(true); setError(false);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, items: rows.map(({ slug, qty }) => ({ slug, qty })) }),
      });
      const data = await res.json();
      if (!data.url) throw new Error();
      window.location.href = data.url;
    } catch { setError(true); setBusy(false); }
  }

  return (
    <div className="cart">
      <ul className="lines">
        {rows.map((r) => (
          <li key={r.slug}>
            <span className="name">{r.p.name[lang]}</span>
            <span className="qty">
              <button aria-label="−" onClick={() => setQty(r.slug, r.qty - 1)}>−</button>
              {r.qty}
              <button aria-label="+" onClick={() => setQty(r.slug, r.qty + 1)}>+</button>
            </span>
            <span>{formatPrice(r.p.price * r.qty, lang)}</span>
            <button className="link" onClick={() => setQty(r.slug, 0)}>{t.remove}</button>
          </li>
        ))}
      </ul>
      <dl className="sums">
        <dt>{t.subtotal}</dt><dd>{formatPrice(sub, lang)}</dd>
        <dt>{t.shipping}</dt><dd>{formatPrice(ship, lang)}</dd>
        <dt><strong>{t.total}</strong></dt><dd><strong>{formatPrice(sub + ship, lang)}</strong></dd>
      </dl>
      <label className="accept"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} /> <span>{t.accept} <Link href={`/${lang}/legal/cgv`} target="_blank">{t.cgv}</Link></span></label>
      <button className="btn" disabled={busy || !ok} onClick={pay}>{busy ? t.redirecting : t.checkout}</button>
      {error && <p role="alert" className="err">{t.error}</p>}
    </div>
  );
}
