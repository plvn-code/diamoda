"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { img, type Card } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";
import { IconHeart } from "./Icons";

export function ProductCard({ card, priority = false, sizes = "(max-width: 760px) 50vw, 25vw" }: { card: Card; priority?: boolean; sizes?: string }) {
  const { wishlist, toggleWish, ready } = useStore();
  const { lang, tr, pk } = useLang();
  const [ci, setCi] = useState(0);
  const col = card.colours[ci];
  const main = ci === 0 ? card.photos[0] : col.photo;
  const second = ci === 0 ? card.photos[1] : col.second;
  const href = `/product/${card.slug}${ci ? `?colour=${encodeURIComponent(col.name[0])}` : ""}`;
  const wished = ready && wishlist.includes(card.slug);
  const name = pk(card.name);

  return (
    <article className="card">
      <Link href={href} className="card-media" aria-label={name}>
        <Image key={main} src={img(main)} alt={name} fill sizes={sizes} priority={priority} className="card-img" />
        {second && <Image key={second} src={img(second)} alt="" fill sizes={sizes} className="card-img card-img-2" aria-hidden />}
        {card.badge && <span className={`card-badge is-${card.badge}`}>{card.badge === "new" ? "New" : "Bestseller"}</span>}
        <span className="card-sizes" aria-hidden>
          {card.sizes.map((s) => (
            <i key={s}>{s}</i>
          ))}
        </span>
      </Link>
      <button
        className={`card-wish${wished ? " is-on" : ""}`}
        aria-label={wished ? tr("Прибрати з обраного", "Usuń z ulubionych") : tr("Додати в обране", "Dodaj do ulubionych")}
        aria-pressed={wished}
        onClick={() => toggleWish(card.slug)}
      >
        <IconHeart filled={wished} />
      </button>
      <div className="card-body">
        <Link href={href} className="card-name">
          {name}
        </Link>
        <p className="card-sz">{card.sizes.join(" · ")}</p>
        <div className="card-meta">
          <span className={`card-price${card.price === null ? " is-ask" : ""}`}>{formatPrice(card.price, lang)}</span>
          {card.colours.length > 1 && (
            <span className="card-swatches" role="group" aria-label={tr("Кольори", "Kolory")}>
              {card.colours.slice(0, 5).map((c, i) => (
                <button
                  key={c.name[0]}
                  className={`sw${i === ci ? " is-on" : ""}`}
                  style={{ "--sw": c.hex } as React.CSSProperties}
                  aria-label={pk(c.name)}
                  title={pk(c.name)}
                  onClick={() => setCi(i)}
                />
              ))}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
