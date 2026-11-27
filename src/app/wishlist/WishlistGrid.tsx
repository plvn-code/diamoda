"use client";

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import type { Card } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";

export function WishlistGrid({ cards }: { cards: Card[] }) {
  const { wishlist, ready } = useStore();
  const { tr } = useLang();
  if (!ready) return null;
  const list = cards.filter((c) => wishlist.includes(c.slug));
  if (list.length === 0)
    return (
      <div className="empty">
        <p className="display-s">{tr("Список обраного порожній", "Lista ulubionych jest pusta")}</p>
        <p className="muted">{tr("Натисніть ♡ на картці товару, щоб зберегти його тут.", "Kliknij ♡ na karcie produktu, aby go tu zapisać.")}</p>
        <Link href="/catalog" className="btn btn-pink">
          {tr("До каталогу", "Do katalogu")}
        </Link>
      </div>
    );
  return (
    <div className="grid">
      {list.map((c) => (
        <ProductCard key={c.slug} card={c} />
      ))}
    </div>
  );
}
