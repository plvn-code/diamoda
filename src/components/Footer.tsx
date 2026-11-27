import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { site } from "@/lib/site";
import { getTr } from "@/i18n/server";
import { IconDirect, IconInstagram, IconPin, IconTiktok } from "./Icons";
import { Monogram } from "./Brand";

export async function Footer() {
  const { tr, pk } = await getTr();
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-cta">
          <div>
            <p className="eyebrow">{tr("Живий огляд щодня", "Codzienne przymiarki na żywo")}</p>
            <p className="ftr-cta-title">{tr("Не знаєш, який розмір? Напиши нам — підберемо.", "Nie wiesz, jaki rozmiar? Napisz — dobierzemy.")}</p>
          </div>
          <a className="btn btn-pink" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> {tr("Написати в Direct", "Napisz w Direct")}
          </a>
        </div>

        <div className="ftr-grid">
          <div className="ftr-brand">
            <Monogram className="ftr-mono" />
            <p>
              {tr("Трендовий жіночий одяг на кожен день.", "Modne ubrania damskie na co dzień.")}
              <br />
              {tr("Магазин у Вроцлаві · доставка по Польщі та Європі.", "Sklep we Wrocławiu · wysyłka w Polsce i Europie.")}
            </p>
          </div>
          <nav className="ftr-col" aria-label={tr("Каталог", "Katalog")}>
            <p className="eyebrow">{tr("Каталог", "Katalog")}</p>
            <Link href="/catalog?c=new">{tr("Новинки", "Nowości")}</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/catalog?c=${c.id}`}>
                {pk(c.name)}
              </Link>
            ))}
          </nav>
          <nav className="ftr-col" aria-label={tr("Покупцям", "Dla klientek")}>
            <p className="eyebrow">{tr("Покупцям", "Dla klientek")}</p>
            <Link href="/info/how-to-order">{tr("Як замовити", "Jak zamówić")}</Link>
            <Link href="/info/delivery">{tr("Доставка та оплата", "Dostawa i płatność")}</Link>
            <Link href="/info/exchange">{tr("Обмін", "Wymiana")}</Link>
            <Link href="/info/sizes">{tr("Розміри", "Rozmiary")}</Link>
            <Link href="/about">{tr("Про магазин", "O sklepie")}</Link>
            <Link href="/info/contacts">{tr("Контакти", "Kontakt")}</Link>
          </nav>
          <div className="ftr-col">
            <p className="eyebrow">{tr("На звʼязку", "Kontakt")}</p>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> @{site.instagram}
            </a>
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer">
              <IconTiktok /> TikTok
            </a>
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer">
              <IconDirect /> Direct
            </a>
            <span>
              <IconPin /> {tr("Самовивіз — Вроцлав", "Odbiór — Wrocław")}
            </span>
          </div>
        </div>
      </div>

      <div className="ftr-mast" aria-hidden>
        <span>DIAMODA</span>
      </div>

      <div className="wrap ftr-legal">
        <span>© {new Date().getFullYear()} DIAMODA</span>
        <span>{tr("Одяг для дівчат, які люблять виділятися", "Ubrania dla dziewczyn, które lubią się wyróżniać")}</span>
      </div>
    </footer>
  );
}
