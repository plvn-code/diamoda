"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, img } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { useLang } from "@/i18n/client";
import { LANGS } from "@/i18n/lang";
import { IconBag, IconChevron, IconClose, IconDirect, IconHeart, IconInstagram, IconSearch, IconTiktok } from "./Icons";
import { Monogram, Wordmark } from "./Brand";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, tr, pk, setLang } = useLang();
  const { count, openBag, wishlist, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const overHero = pathname === "/";

  const NOTES = [
    tr("Відправка в день оплати", "Wysyłka w dniu opłaty"),
    tr("Самовивіз у Вроцлаві", "Odbiór osobisty we Wrocławiu"),
    tr("Доставка по Польщі та Європі", "Dostawa w Polsce i Europie"),
    tr("Замовлення до 14:30 — у вас наступного дня", "Zamówienie do 14:30 — u Ciebie następnego dnia"),
  ];
  const NAV = [
    { href: "/catalog?c=new", label: tr("Новинки", "Nowości") },
    { href: "/catalog?c=outerwear", label: tr("Верхній одяг", "Okrycia") },
    { href: "/catalog?c=suits", label: tr("Костюми", "Komplety") },
    { href: "/catalog", label: tr("Каталог", "Katalog") },
  ];

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", menu);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const solid = !overHero || scrolled;

  return (
    <>
      <div className="note-bar" aria-label={tr("Оголошення", "Ogłoszenia")}>
        <div className="note-track">
          {[...NOTES, ...NOTES, ...NOTES].map((n, i) => (
            <span key={i} aria-hidden={i >= NOTES.length}>
              {n}
            </span>
          ))}
        </div>
      </div>

      <header className={`hdr${solid ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <div className="hdr-row">
          <div className="hdr-left">
            <button className="burger" aria-label={menu ? tr("Закрити меню", "Zamknij menu") : tr("Меню", "Menu")} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <span />
              <span />
            </button>
            <nav className="hdr-nav" aria-label={tr("Основне меню", "Menu główne")}>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" className="hdr-logo" aria-label="DIAMODA">
            <Monogram className="hdr-mono" />
            <Wordmark className="hdr-word" />
          </Link>

          <div className="hdr-right">
            <div className="langs hide-s" role="group" aria-label={tr("Мова", "Język")}>
              {LANGS.map((l) => (
                <button key={l} className={l === lang ? "is-on" : ""} aria-pressed={l === lang} onClick={() => setLang(l)}>
                  {l === "uk" ? "UA" : "PL"}
                </button>
              ))}
            </div>
            <button className="ico hide-s" aria-label={tr("Пошук", "Szukaj")} onClick={() => setMenu(true)}>
              <IconSearch />
            </button>
            <Link href="/wishlist" className="ico" aria-label={tr("Обране", "Ulubione")}>
              <IconHeart />
              {ready && wishlist.length > 0 && <i className="dot">{wishlist.length}</i>}
            </Link>
            <button className="ico" aria-label={`${tr("Кошик", "Koszyk")}: ${count}`} onClick={openBag}>
              <IconBag />
              {ready && count > 0 && <i className="dot">{count}</i>}
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <button className="menu-scrim" tabIndex={-1} aria-label={tr("Закрити меню", "Zamknij menu")} onClick={() => setMenu(false)} />
        <aside
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label={tr("Меню", "Menu")}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenu(false);
          }}
        >
          <div className="menu-top">
            <button className="ico" aria-label={tr("Закрити меню", "Zamknij menu")} onClick={() => setMenu(false)}>
              <IconClose />
            </button>
            <div className="langs" role="group" aria-label={tr("Мова", "Język")}>
              {LANGS.map((l) => (
                <button key={l} className={l === lang ? "is-on" : ""} aria-pressed={l === lang} onClick={() => setLang(l)}>
                  {l === "uk" ? "UA" : "PL"}
                </button>
              ))}
            </div>
          </div>

          <form
            className="menu-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/catalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
              setMenu(false);
            }}
          >
            <IconSearch />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr("Пошук: сорочка, костюм, пуфер…", "Szukaj: koszula, komplet, puffer…")} aria-label={tr("Пошук по каталогу", "Szukaj w katalogu")} />
          </form>

          <nav className="menu-links" aria-label={tr("Категорії", "Kategorie")}>
            <Link href="/catalog?c=new" className="menu-link is-accent">
              {tr("Новинки сезону", "Nowości sezonu")}
              <IconChevron />
            </Link>
            {CATEGORIES.map((c, i) => (
              <Link key={c.id} href={`/catalog?c=${c.id}`} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
                <span className="menu-thumb">
                  <Image src={img(c.cover)} alt="" fill sizes="56px" />
                </span>
                {pk(c.name)}
                <IconChevron />
              </Link>
            ))}
            <Link href="/catalog?c=bestsellers" className="menu-link">
              {tr("Бестселери", "Bestsellery")}
              <IconChevron />
            </Link>
          </nav>

          <div className="menu-sub">
            <Link href="/about">{tr("Про магазин", "O sklepie")}</Link>
            <Link href="/info/delivery">{tr("Доставка та оплата", "Dostawa i płatność")}</Link>
            <Link href="/info/exchange">{tr("Обмін", "Wymiana")}</Link>
            <Link href="/info/sizes">{tr("Розміри", "Rozmiary")}</Link>
            <Link href="/info/contacts">{tr("Контакти", "Kontakt")}</Link>
          </div>

          <div className="menu-social">
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-block">
              <IconDirect /> {tr("Написати в Direct", "Napisz w Direct")}
            </a>
            <div className="menu-icons">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <IconInstagram /> @{site.instagram}
              </a>
              <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <IconTiktok /> TikTok
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
