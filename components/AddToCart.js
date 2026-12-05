"use client";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug, label, doneLabel }) {
  const { add } = useCart();
  const [n, setN] = useState(1);
  const [done, setDone] = useState(false);
  return (
    <div className="buyrow">
      <div className="stepper">
        <button aria-label="−" onClick={() => setN(Math.max(1, n - 1))}>−</button>
        <span>{n}</span>
        <button aria-label="+" onClick={() => setN(Math.min(10, n + 1))}>+</button>
      </div>
      <button className="btn wide" onClick={() => { add(slug, n); setDone(true); setTimeout(() => setDone(false), 1500); }}>
        {done ? doneLabel : label}
      </button>
    </div>
  );
}
