import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INFO } from "@/lib/info";
import { site } from "@/lib/site";
import { getTr } from "@/i18n/server";
import { IconDirect, IconInstagram, IconTiktok } from "@/components/Icons";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return Object.keys(INFO).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const page = INFO[(await params).slug];
  const { pk } = await getTr();
  return page ? { title: pk(page.title), description: pk(page.lead) } : {};
}

export default async function InfoPage({ params }: { params: Params }) {
  const slug = (await params).slug;
  const page = INFO[slug];
  if (!page) notFound();
  const { tr, pk } = await getTr();

  return (
    <div className="wrap page info">
      <nav className="info-nav" aria-label={tr("Покупцям", "Dla klientek")}>
        {Object.entries(INFO).map(([s, p]) => (
          <Link key={s} href={`/info/${s}`} className={s === slug ? "is-on" : ""} aria-current={s === slug ? "page" : undefined}>
            {pk(p.title)}
          </Link>
        ))}
      </nav>
      <article className="info-body">
        <header className="page-head">
          <p className="eyebrow">{tr("Покупцям", "Dla klientek")}</p>
          <h1 className="display display-xl">{pk(page.title)}</h1>
          <p className="info-lead">{pk(page.lead)}</p>
        </header>
        {page.blocks.map((b) => (
          <section key={b.h[0]} className="info-block" data-reveal>
            <h2>{pk(b.h)}</h2>
            {b.p.length > 2 ? (
              <ul>
                {b.p.map((t) => (
                  <li key={t[0]}>{pk(t)}</li>
                ))}
              </ul>
            ) : (
              b.p.map((t) => <p key={t[0]}>{pk(t)}</p>)
            )}
          </section>
        ))}
        {page.table && (
          <section className="info-block">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    {page.table.head.map((h) => (
                      <th key={h[0]}>{pk(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (i === 0 ? <th key={i}>{c}</th> : <td key={i}>{c}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted small">{pk(page.table.note)}</p>
          </section>
        )}
        <div className="info-ctas">
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
            <IconDirect /> {tr("Написати в Direct", "Napisz w Direct")}
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconInstagram /> Instagram
          </a>
          {slug === "contacts" && (
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <IconTiktok /> TikTok
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
