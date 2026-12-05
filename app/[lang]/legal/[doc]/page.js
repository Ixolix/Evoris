import Link from "next/link";
import { notFound } from "next/navigation";
import { dict } from "@/lib/dictionary";
import { getDoc, docSlugs } from "@/lib/legalDocs";
import { locales } from "@/lib/site";

export const generateStaticParams = () => locales.flatMap((lang) => docSlugs.map((doc) => ({ lang, doc })));

export default async function LegalPage({ params }) {
  const { lang, doc } = await params;
  const d = getDoc(doc);
  if (!d) notFound();
  const t = dict[lang];
  return (
    <article className="page legal">
      <Link href={`/${lang}`} className="back">← {t.back}</Link>
      <h1>{d.title}</h1>
      {lang === "en" && <p className="note">{t.legalNote}</p>}
      {d.sections.map(([h, ps]) => (
        <section key={h}><h2>{h}</h2>{ps.map((p, i) => <p key={i}>{p}</p>)}</section>
      ))}
    </article>
  );
}
