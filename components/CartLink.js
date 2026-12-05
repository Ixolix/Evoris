"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartLink({ lang, label }) {
  const { count } = useCart();
  return <Link href={`/${lang}/cart`} className="lang">{label}{count > 0 ? ` (${count})` : ""}</Link>;
}
