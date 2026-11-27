import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "./ProductView";
import { Rail } from "@/components/Rail";
import { PRODUCTS, categoryName, getProduct, img, related, toCard } from "@/lib/catalog";
import { getTr } from "@/i18n/server";

type Params = Promise<{ slug: string }>;
type SP = Promise<Record<string, string | string[] | undefined>>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const { pk } = await getTr();
  return {
    title: pk(p.name),
    description: `${pk(p.lead)} ${p.details.map(pk).join(". ")}.`,
    openGraph: { title: `${pk(p.name)} — DIAMODA`, images: [img(p.colours[0].photos[0])] },
  };
}

export default async function ProductPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const { lang, tr } = await getTr();
  const sp = await searchParams;
  const colour = typeof sp.colour === "string" ? sp.colour : undefined;
  const rel = related(p).map((x) => toCard(x));

  return (
    <>
      <ProductView key={p.slug} product={p} category={categoryName(p.category, lang)} initialColour={colour} />
      <section className="sec" aria-labelledby="rel-h">
        <div className="wrap sec-head">
          <div>
            <p className="eyebrow">{tr("Доповніть образ", "Uzupełnij stylizację")}</p>
            <h2 id="rel-h" className="display">
              {tr("Вам також сподобається", "Może Ci się spodobać")}
            </h2>
          </div>
        </div>
        <Rail cards={rel} label={tr("Схожі товари", "Podobne produkty")} />
      </section>
    </>
  );
}
