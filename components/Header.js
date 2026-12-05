import Link from "next/link";
import Logo from "./Logo";
import CartLink from "./CartLink";
import { SITE_NAME } from "@/lib/site";
import { dict } from "@/lib/dictionary";

export default function Header({ lang }) {
  const other = lang === "fr" ? "en" : "fr";
  const t = dict[lang];
  return (
    <header className="header">
      <Link href={`/${lang}`} className="logo"><Logo size={30} /><span>{SITE_NAME}</span></Link>
      <nav className="menu">
        <Link href={`/${lang}#product`}>{t.nav.product}</Link>
        <Link href={`/${lang}#about`}>{t.nav.about}</Link>
      </nav>
      <nav className="nav">
        <Link href={`/${other}`} hrefLang={other} className="lang">{t.language}</Link>
        <CartLink lang={lang} label={t.cart} />
      </nav>
    </header>
  );
}
