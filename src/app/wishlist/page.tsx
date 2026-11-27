import type { Metadata } from "next";
import { WishlistGrid } from "./WishlistGrid";
import { PRODUCTS, toCard } from "@/lib/catalog";
import { getTr } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Обране", "Ulubione") };
}

export default async function WishlistPage() {
  const { tr } = await getTr();
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">DIAMODA</p>
        <h1 className="display display-xl">{tr("Обране", "Ulubione")}</h1>
      </header>
      <WishlistGrid cards={PRODUCTS.map((p) => toCard(p))} />
    </div>
  );
}
