import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import AddToCart from "@/components/AddToCart";
import { dict } from "@/lib/dictionary";
import { product, formatPrice } from "@/lib/products";
import { SHIPPING_CENTS } from "@/lib/site";

const devices = ["PS4", "PS5", "PC", "Android", "iOS", "macOS"];

export default async function Home({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  const price = formatPrice(product.price, lang);
  return (
    <>
      <section id="product" className="pdp">
        <Gallery alt={product.name[lang]} />
        <div className="info">
          <nav className="crumbs"><Link href={`/${lang}`}>{t.crumbHome}</Link> / <span>{product.name[lang]}</span></nav>
          <p className="eyebrow">{t.tag}</p>
          <h1>{product.name[lang]}</h1>
          <p className="priceline"><strong>{price}</strong><span>{t.tax} · {t.shipNote} {formatPrice(SHIPPING_CENTS / 100, lang)}</span></p>
          <p className="sub">{t.sub}</p>
          <ul className="brk">
            {t.feats.map(([h, d]) => <li key={h}><b>[{h}]</b><span>{d}</span></li>)}
          </ul>
          <AddToCart slug={product.slug} label={t.add} doneLabel={t.added} />
          <ul className="trust">
            {t.trust.map(([h, d]) => <li key={h}><b>{h}</b><span>{d}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section kit">
        <Reveal className="kitimg"><Image src="/img/kit.webp" width={862} height={1147} alt={product.name[lang]} /></Reveal>
        <Reveal delay={120}>
          <h2>{t.kitTitle}</h2>
          <ul className="kitlist">{t.kitItems.map(([h, d]) => <li key={h}><b>{h}</b><span>{d}</span></li>)}</ul>
        </Reveal>
      </section>

      <section id="about" className="section split">
        <Reveal><h2>{t.about}</h2><p className="long">{product.desc[lang]}</p></Reveal>
        <Reveal delay={120}>
          <h3 className="small">{t.compat}</h3>
          <ul className="chips">{devices.map((d) => <li key={d}>{d}</li>)}</ul>
        </Reveal>
      </section>
    </>
  );
}
