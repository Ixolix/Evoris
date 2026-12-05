import Link from "next/link";
import { Sora, Figtree } from "next/font/google";
import "../globals.css";
import CartProvider from "@/components/CartProvider";
import Logo from "@/components/Logo";
import Header from "@/components/Header";
import { dict } from "@/lib/dictionary";
import { docSlugs } from "@/lib/legalDocs";
import { legal } from "@/lib/legal";
import { SITE_NAME, locales } from "@/lib/site";

const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: `${SITE_NAME} — JYX U70`, description: dict[lang].sub };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript><style>{".rv{opacity:1!important;transform:none!important}"}</style></noscript>
        <div className="announce"><span>{t.promo}</span><span className="alinks"><a href={`mailto:${legal.email}`}>{t.contact}</a><Link href={`/${lang}/legal/retours`}>{t.links.retours}</Link></span></div>
        <CartProvider>
          <Header lang={lang} />
          <main>{children}</main>
        </CartProvider>
        <footer className="footer">
          <div className="fcols">
            <div><span className="fbrand"><Logo size={26} /> <b>{SITE_NAME}</b></span><p>{t.blurb}</p></div>
            <div><h4>{t.colService}</h4><p>{legal.email}</p><Link href={`/${lang}/legal/retours`}>{t.links.retours}</Link></div>
            <div><h4>{t.colLegal}</h4>{["mentions-legales", "cgv", "confidentialite"].map((s) => <Link key={s} href={`/${lang}/legal/${s}`}>{t.links[s]}</Link>)}</div>
            <div><h4>{t.colPay}</h4><p>{t.payText}</p></div>
          </div>
          <p className="copy">© {new Date().getFullYear()} {SITE_NAME} — {legal.legalName}</p>
        </footer>
      </body>
    </html>
  );
}
