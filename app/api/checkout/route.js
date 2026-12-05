import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { SHIPPING_CENTS, SHIP_COUNTRIES } from "@/lib/site";

export async function POST(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "STRIPE_SECRET_KEY missing" }, { status: 500 });
  const { items, lang } = await req.json();
  const l = lang === "en" ? "en" : "fr";
  const lines = (Array.isArray(items) ? items : [])
    .map((i) => ({ p: getProduct(i.slug), qty: Math.min(Math.max(parseInt(i.qty, 10) || 0, 0), 10) }))
    .filter((r) => r.p && r.qty > 0);
  if (!lines.length) return NextResponse.json({ error: "empty" }, { status: 400 });

  const origin = process.env.SITE_URL || req.nextUrl.origin;
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("locale", l);
  f.set("success_url", `${origin}/${l}/success`);
  f.set("cancel_url", `${origin}/${l}/cart`);
  f.set("phone_number_collection[enabled]", "true");
  f.set("custom_text[submit][message]", (l === "fr" ? "En payant, vous acceptez les conditions générales de vente : " : "By paying, you accept the terms of sale: ") + `${origin}/${l}/legal/cgv`);
  SHIP_COUNTRIES.forEach((c, i) => f.set(`shipping_address_collection[allowed_countries][${i}]`, c));
  f.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  f.set("shipping_options[0][shipping_rate_data][display_name]", l === "fr" ? "Livraison" : "Shipping");
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(SHIPPING_CENTS));
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");
  lines.forEach(({ p, qty }, i) => {
    f.set(`line_items[${i}][quantity]`, String(qty));
    f.set(`line_items[${i}][price_data][currency]`, "eur");
    f.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(p.price * 100)));
    f.set(`line_items[${i}][price_data][product_data][name]`, p.name[l]);
    f.set(`line_items[${i}][price_data][product_data][metadata][slug]`, p.slug);
    f.set(`line_items[${i}][price_data][product_data][metadata][supplier_url]`, p.supplierUrl);
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f,
  });
  const data = await res.json();
  if (!res.ok) return NextResponse.json({ error: data.error?.message }, { status: 502 });
  return NextResponse.json({ url: data.url });
}
