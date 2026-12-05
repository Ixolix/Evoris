import Link from "next/link";
import ClearCart from "@/components/ClearCart";
import { dict } from "@/lib/dictionary";

export default async function Success({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <section className="page">
      <ClearCart />
      <h1>{t.thanksTitle}</h1>
      <p>{t.thanksText}</p>
      <Link href={`/${lang}`} className="btn">{t.continue}</Link>
    </section>
  );
}
