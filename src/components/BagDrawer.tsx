"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { img } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";
import { IconClose, IconMinus, IconPlus } from "./Icons";

export function BagLines({ compact = false }: { compact?: boolean }) {
  const { bag, setQty, remove, closeBag } = useStore();
  const { lang, tr, pk } = useLang();
  return (
    <ul className={`lines${compact ? " is-compact" : ""}`}>
      {bag.map((l) => (
        <li key={l.key} className="line">
          <Link href={`/product/${l.slug}?colour=${encodeURIComponent(l.colour)}`} className="line-img" onClick={closeBag}>
            <Image src={img(l.photo)} alt={pk(l.name)} fill sizes="120px" />
          </Link>
          <div className="line-body">
            <div className="line-top">
              <Link href={`/product/${l.slug}`} className="line-name" onClick={closeBag}>
                {pk(l.name)}
              </Link>
              <button className="line-x" aria-label={`${tr("Видалити", "Usuń")} ${pk(l.name)}`} onClick={() => remove(l.key)}>
                <IconClose />
              </button>
            </div>
            <p className="line-opt">
              {pk(l.colourName)} · {l.size}
            </p>
            <div className="line-bottom">
              <div className="qty" role="group" aria-label={tr("Кількість", "Ilość")}>
                <button aria-label={tr("Менше", "Mniej")} onClick={() => setQty(l.key, l.qty - 1)}>
                  <IconMinus />
                </button>
                <span aria-live="polite">{l.qty}</span>
                <button aria-label={tr("Більше", "Więcej")} onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= 9}>
                  <IconPlus />
                </button>
              </div>
              <span className="line-price">{formatPrice(l.price * l.qty, lang)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BagDrawer() {
  const { bag, bagOpen, closeBag, count, total } = useStore();
  const { lang, tr } = useLang();

  useEffect(() => {
    if (!bagOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [bagOpen, closeBag]);

  return (
    <div className={`drawer${bagOpen ? " is-open" : ""}`} aria-hidden={!bagOpen} inert={!bagOpen}>
      <button className="drawer-scrim" aria-label={tr("Закрити кошик", "Zamknij koszyk")} onClick={closeBag} tabIndex={-1} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label={tr("Кошик", "Koszyk")}>
        <div className="drawer-head">
          <p className="eyebrow">
            {tr("Кошик", "Koszyk")}{" "}
            <span>{count > 0 && `· ${count} ${lang === "pl" ? plural(count, "rzecz", "rzeczy", "rzeczy", "pl") : plural(count, "річ", "речі", "речей")}`}</span>
          </p>
          <button className="ico" aria-label={tr("Закрити", "Zamknij")} onClick={closeBag}>
            <IconClose />
          </button>
        </div>
        {bag.length === 0 ? (
          <div className="drawer-empty">
            <p className="display-s">{tr("Кошик порожній", "Koszyk jest pusty")}</p>
            <p className="muted">{tr("Почніть з новинок — пуфери, костюми, сорочки в клітинку.", "Zacznij od nowości — puffery, komplety, koszule w kratę.")}</p>
            <Link href="/catalog?c=new" className="btn btn-pink" onClick={closeBag}>
              {tr("Дивитись новинки", "Zobacz nowości")}
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <BagLines />
            </div>
            <div className="drawer-foot">
              <div className="sum-row">
                <span>{tr("Разом", "Razem")}</span>
                <strong>{formatPrice(total, lang)}</strong>
              </div>
              <p className="muted small">
                {tr(
                  "Доставка InPost або GLS за тарифом перевізника. Реквізити для оплати надішлемо після підтвердження.",
                  "Dostawa InPost lub GLS według cennika przewoźnika. Dane do płatności wyślemy po potwierdzeniu.",
                )}
              </p>
              <Link href="/checkout" className="btn btn-pink btn-block" onClick={closeBag}>
                {tr("Оформити замовлення", "Złóż zamówienie")}
              </Link>
              <Link href="/cart" className="btn btn-line btn-block" onClick={closeBag}>
                {tr("Переглянути кошик", "Zobacz koszyk")}
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
