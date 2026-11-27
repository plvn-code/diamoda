"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { img, postUrl, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";
import { IconArrow, IconCheck, IconClose, IconDirect, IconHeart, IconInstagram } from "@/components/Icons";

export function ProductView({ product: p, category, initialColour }: { product: Product; category: string; initialColour?: string }) {
  const { add, wishlist, toggleWish, ready } = useStore();
  const { lang, tr, pk } = useLang();
  const start = Math.max(0, p.colours.findIndex((c) => c.name[0] === initialColour));
  const [ci, setCi] = useState(start);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [warn, setWarn] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const colour = p.colours[ci];
  const photos = colour.photos;
  const wished = ready && wishlist.includes(p.slug);
  const name = pk(p.name);
  const onRequest = p.price === null;

  // keep the URL in sync with the colour (shareable links), without a navigation
  useEffect(() => {
    const url = new URL(window.location.href);
    if (ci === 0) url.searchParams.delete("colour");
    else url.searchParams.set("colour", colour.name[0]);
    window.history.replaceState(null, "", url);
    gallery.current?.scrollTo({ left: 0 });
    setSlide(0);
  }, [ci, colour.name]);

  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", zoom !== null);
    if (zoom === null) return;
    const el = zoomRef.current;
    if (el) el.scrollLeft = zoom * el.clientWidth;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  const onScroll = () => {
    const el = gallery.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const buy = () => {
    if (p.price === null) return;
    if (!size) {
      setWarn(true);
      document.getElementById("sizes")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add({ slug: p.slug, name: p.name, colour: colour.name[0], colourName: colour.name, size, photo: photos[0], price: p.price });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  const ask = (
    <a className="btn btn-pink btn-block" href={site.directUrl} target="_blank" rel="noopener noreferrer">
      <IconDirect /> {tr("Дізнатися ціну в Direct", "Zapytaj o cenę w Direct")}
    </a>
  );

  return (
    <div className="pdp">
      <div className="pdp-gallery">
        <div className="pdp-track" ref={gallery} onScroll={onScroll} aria-label={`${tr("Фото", "Zdjęcia")}: ${name}, ${pk(colour.name)}`}>
          {photos.map((id, i) => (
            <button key={`${colour.name[0]}-${id}`} className="pdp-shot" onClick={() => setZoom(i)} aria-label={`${tr("Збільшити фото", "Powiększ zdjęcie")} ${i + 1}`}>
              <Image src={img(id)} alt={i === 0 ? `${name}, ${pk(colour.name).toLowerCase()}` : ""} fill priority={i === 0} sizes="(max-width: 960px) 100vw, 30vw" quality={85} className="pdp-img" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="pdp-dots" aria-hidden>
            {photos.map((id, i) => (
              <i key={id} className={i === slide ? "is-on" : ""} />
            ))}
          </div>
        )}
        <span className="pdp-count" aria-hidden>
          {slide + 1} / {photos.length}
        </span>
      </div>

      <div className="pdp-info">
        <div className="pdp-sticky">
          <nav className="crumbs" aria-label={tr("Навігація", "Nawigacja")}>
            <Link href="/catalog">{tr("Каталог", "Katalog")}</Link>
            <span>/</span>
            <Link href={`/catalog?c=${p.category}`}>{category}</Link>
          </nav>
          {(p.isNew || p.bestseller) && <p className="pdp-badge">{p.isNew ? tr("Новинка", "Nowość") : "Bestseller"}</p>}
          <h1 className="pdp-name">{name}</h1>
          <p className={`pdp-price${onRequest ? " is-ask" : ""}`}>{formatPrice(p.price, lang)}</p>
          <p className="pdp-lead">{pk(p.lead)}</p>

          <div className="pdp-opt">
            <p className="pdp-label">
              {tr("Колір", "Kolor")} <span>{pk(colour.name)}</span>
            </p>
            <div className="pdp-colours" role="radiogroup" aria-label={tr("Колір", "Kolor")}>
              {p.colours.map((c, i) => (
                <button key={c.name[0]} role="radio" aria-checked={i === ci} aria-label={pk(c.name)} title={pk(c.name)} className={`pdp-colour${i === ci ? " is-on" : ""}`} onClick={() => setCi(i)}>
                  <Image src={img(c.photos[0])} alt="" fill sizes="64px" />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-opt" id="sizes">
            <p className="pdp-label">
              {tr("Розмір", "Rozmiar")} {warn && !size && <span className="warn">— {tr("оберіть розмір", "wybierz rozmiar")}</span>}
              <Link href="/info/sizes" className="pdp-guide">
                {tr("Як обрати розмір", "Jak dobrać rozmiar")}
              </Link>
            </p>
            <div className="pdp-sizes" role="radiogroup" aria-label={tr("Розмір", "Rozmiar")}>
              {p.sizes.map((s) => (
                <button key={s} role="radio" aria-checked={size === s} className={`size${size === s ? " is-on" : ""}`} onClick={() => (setSize(s), setWarn(false))}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-buy" ref={buyRef}>
            {onRequest ? (
              ask
            ) : (
              <button className={`btn btn-pink btn-block${added ? " is-done" : ""}`} onClick={buy}>
                {added ? (
                  <>
                    <IconCheck /> {tr("Додано в кошик", "Dodano do koszyka")}
                  </>
                ) : (
                  <>
                    {tr("Додати в кошик", "Dodaj do koszyka")} — <span className="nc">{formatPrice(p.price, lang)}</span>
                  </>
                )}
              </button>
            )}
            <button
              className={`btn btn-line btn-square${wished ? " is-on" : ""}`}
              aria-label={wished ? tr("Прибрати з обраного", "Usuń z ulubionych") : tr("Додати в обране", "Dodaj do ulubionych")}
              aria-pressed={wished}
              onClick={() => toggleWish(p.slug)}
            >
              <IconHeart filled={wished} />
            </button>
          </div>
          <a className="pdp-ask" href={site.directUrl} target="_blank" rel="noopener noreferrer">
            <IconDirect /> {tr("Питання щодо розміру чи наявності? Пишіть у Direct — підберемо.", "Pytania o rozmiar lub dostępność? Napisz w Direct — dobierzemy.")}
          </a>

          <div className="pdp-perks">
            <span>{tr("Відправка в день оплати", "Wysyłka w dniu opłaty")}</span>
            <span>InPost · GLS</span>
            <span>{tr("Обмін розміру", "Wymiana rozmiaru")}</span>
          </div>

          <div className="acc">
            <details open>
              <summary>{tr("Деталі", "Szczegóły")}</summary>
              <ul className="acc-list">
                {p.details.map((d) => (
                  <li key={d[0]}>{pk(d)}</li>
                ))}
                <li>
                  {tr("Колір", "Kolor")}: {pk(colour.name).toLowerCase()}
                </li>
              </ul>
              <a className="acc-link" href={postUrl(p.source)} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> {tr("Цей пост в Instagram", "Ten post na Instagramie")}
              </a>
            </details>
            <details>
              <summary>{tr("Оплата", "Płatność")}</summary>
              <p>
                {tr(
                  "Після оформлення ми напишемо вам, підтвердимо наявність і надішлемо реквізити для оплати. Відправляємо в день оплати.",
                  "Po złożeniu zamówienia napiszemy do Ciebie, potwierdzimy dostępność i wyślemy dane do płatności. Wysyłamy w dniu opłaty.",
                )}
              </p>
            </details>
            <details>
              <summary>{tr("Доставка", "Dostawa")}</summary>
              <p>
                {tr(
                  "Польща — InPost у пачкомат або курʼєром додому, 1–2 робочі дні. Європа — курʼєр GLS на адресу, до 5 робочих днів. Самовивіз у Вроцлаві.",
                  "Polska — InPost do paczkomatu lub kurierem, 1–2 dni robocze. Europa — kurier GLS pod adres, do 5 dni roboczych. Odbiór osobisty we Wrocławiu.",
                )}{" "}
                <Link href="/info/delivery">{tr("Детальніше", "Więcej")}</Link>
              </p>
            </details>
            <details>
              <summary>{tr("Обмін", "Wymiana")}</summary>
              <p>
                {tr(
                  "Не підійшов розмір — обміняємо, якщо річ не ношена, збережені упаковка та етикетка. Вартість доставки при обміні оплачує клієнт.",
                  "Rozmiar nie pasuje — wymienimy, jeśli rzecz nie była noszona, a opakowanie i metka są zachowane. Koszt wysyłki przy wymianie pokrywa klientka.",
                )}{" "}
                <Link href="/info/exchange">{tr("Детальніше", "Więcej")}</Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <div className="buybar-info">
          <span>{name}</span>
          <span>
            {formatPrice(p.price, lang)}
            {!onRequest && ` · ${size ?? tr("оберіть розмір", "wybierz rozmiar")}`}
          </span>
        </div>
        {onRequest ? (
          <a className="btn btn-pink" href={site.directUrl} target="_blank" rel="noopener noreferrer" tabIndex={showBar ? 0 : -1}>
            Direct
          </a>
        ) : (
          <button className="btn btn-pink" onClick={buy} tabIndex={showBar ? 0 : -1}>
            {added ? <IconCheck /> : tr("В кошик", "Do koszyka")}
          </button>
        )}
      </div>

      {zoom !== null && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label={tr("Перегляд фото", "Podgląd zdjęć")}>
          <button className="zoom-x ico" aria-label={tr("Закрити", "Zamknij")} onClick={() => setZoom(null)}>
            <IconClose />
          </button>
          <div className="zoom-track" ref={zoomRef}>
            {photos.map((id) => (
              <div key={id} className="zoom-item">
                <Image src={img(id)} alt="" fill sizes="100vw" quality={90} className="zoom-img" />
              </div>
            ))}
          </div>
          <p className="zoom-hint">
            {tr("Гортайте", "Przewiń")} <IconArrow />
          </p>
        </div>
      )}
    </div>
  );
}
