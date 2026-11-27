import type { Metadata } from "next";
import Link from "next/link";
import { CatalogTools } from "./CatalogTools";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, COLOUR_FAMILIES, PRODUCTS, categoryName, query, toCard, type Query } from "@/lib/catalog";
import { plural } from "@/lib/format";
import { getTr } from "@/i18n/server";
import type { Lang, Tr } from "@/i18n/lang";
import { pick } from "@/i18n/lang";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

function titleFor(q: Query, lang: Lang, tr: Tr) {
  if (q.q) return `${tr("Пошук", "Szukaj")}: ${q.q}`;
  if (q.c === "new") return tr("Новинки", "Nowości");
  if (q.c === "bestsellers") return "Bestsellers";
  if (q.c) return categoryName(q.c, lang) || tr("Каталог", "Katalog");
  const fam = COLOUR_FAMILIES.find((f) => f.id === q.color);
  if (fam) return pick(fam.name, lang);
  return tr("Каталог", "Katalog");
}

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const { lang, tr } = await getTr();
  return { title: titleFor({ c: one(sp.c), q: one(sp.q), color: one(sp.color) }, lang, tr) };
}

export default async function CatalogPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, tr, pk } = await getTr();
  const q: Query = { c: one(sp.c), color: one(sp.color), sort: one(sp.sort), q: one(sp.q)?.slice(0, 60) };
  const list = query(q);
  const fam = COLOUR_FAMILIES.find((f) => f.id === q.color);
  // with a colour filter the card opens on the matching colour
  const card = (p: (typeof list)[number]) => toCard(p, fam ? p.colours.find((c) => fam.match.test(c.name[0]))?.name[0] : undefined);
  const chips = [
    { id: "", name: tr("Усе", "Wszystko") },
    { id: "new", name: tr("Новинки", "Nowości") },
    ...CATEGORIES.map((c) => ({ id: c.id, name: pk(c.name) })),
    { id: "bestsellers", name: "Bestsellers" },
  ];
  const href = (c: string) => {
    const p = new URLSearchParams();
    if (c) p.set("c", c);
    for (const k of ["color", "sort"] as const) if (q[k]) p.set(k, q[k]!);
    const s = p.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  };
  const word = lang === "pl" ? plural(list.length, "model", "modele", "modeli", "pl") : plural(list.length, "модель", "моделі", "моделей");

  return (
    <div className="catalog">
      <header className="cat-head wrap">
        <p className="eyebrow">
          DIAMODA · {list.length} {word}
        </p>
        <h1 className="display display-xl">{titleFor(q, lang, tr)}</h1>
      </header>

      <div className="cat-bar">
        <nav className="chips wrap" aria-label={tr("Категорії", "Kategorie")}>
          {chips.map((c) => {
            const on = (q.c ?? "") === c.id;
            return (
              <Link key={c.id || "all"} href={href(c.id)} className={`chip${on ? " is-on" : ""}`} aria-current={on ? "page" : undefined}>
                {c.name}
                {c.id === "" && <sup>{PRODUCTS.length}</sup>}
              </Link>
            );
          })}
        </nav>
        <CatalogTools q={q} />
      </div>

      <div className="wrap">
        {list.length === 0 ? (
          <div className="empty">
            <p className="display-s">{tr("Нічого не знайшли", "Nic nie znaleziono")}</p>
            <p className="muted">{tr("Спробуйте інший запит або скиньте фільтри.", "Spróbuj innego zapytania lub wyczyść filtry.")}</p>
            <Link href="/catalog" className="btn btn-pink">
              {tr("Весь каталог", "Cały katalog")}
            </Link>
          </div>
        ) : (
          <div className="grid cat-grid" data-grid>
            {list.map((p, i) => (
              <ProductCard key={p.slug} card={card(p)} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
