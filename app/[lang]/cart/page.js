import CartView from "@/components/CartView";
import { dict } from "@/lib/dictionary";

export default async function CartPage({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <section className="page">
      <h1>{t.cart}</h1>
      <CartView lang={lang} t={t} />
    </section>
  );
}
