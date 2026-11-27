"use client";

import Link from "next/link";
import { BagLines } from "@/components/BagDrawer";
import { formatPrice, plural } from "@/lib/format";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";

export function CartView() {
  const { bag, total, count, ready } = useStore();
  const { lang, tr } = useLang();
  const word = lang === "pl" ? plural(count, "rzecz", "rzeczy", "rzeczy", "pl") : plural(count, "річ", "речі", "речей");
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{ready && count > 0 ? `${count} ${word}` : "DIAMODA"}</p>
        <h1 className="display display-xl">{tr("Кошик", "Koszyk")}</h1>
      </header>
      {ready && bag.length === 0 ? (
        <div className="empty">
          <p className="display-s">{tr("Тут поки порожньо", "Na razie pusto")}</p>
          <p className="muted">{tr("Зазирніть у новинки сезону.", "Zajrzyj do nowości sezonu.")}</p>
          <Link href="/catalog?c=new" className="btn btn-pink">
            {tr("Новинки", "Nowości")}
          </Link>
        </div>
      ) : (
        <div className="cart">
          <BagLines />
          <aside className="cart-side">
            <div className="sum-row is-total">
              <span>{tr("Разом", "Razem")}</span>
              <strong>{formatPrice(total, lang)}</strong>
            </div>
            <p className="muted small">
              {tr("Доставка InPost або GLS за тарифом перевізника. Реквізити для оплати надішлемо після підтвердження.", "Dostawa InPost lub GLS według cennika przewoźnika. Dane do płatności wyślemy po potwierdzeniu.")}
            </p>
            <Link href="/checkout" className="btn btn-pink btn-block">
              {tr("Оформити замовлення", "Złóż zamówienie")}
            </Link>
            <Link href="/catalog" className="btn btn-line btn-block">
              {tr("Продовжити покупки", "Kontynuuj zakupy")}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
