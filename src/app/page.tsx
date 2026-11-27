import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { ProductCard } from "@/components/ProductCard";
import { Marquee } from "@/components/Marquee";
import { IconArrow, IconBox, IconDirect, IconInstagram, IconPin, IconSwap } from "@/components/Icons";
import { Monogram } from "@/components/Brand";
import { CATEGORIES, PRODUCTS, bestsellers, edImg, getProduct, img, newIn, toCard, ugcImg } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { getTr } from "@/i18n/server";
import { REVIEWS } from "@/lib/reviews";

const PINK = ["velour-barbie", "warm-suit-waist", "corset-sleeves", "total-pink", "thumb-long", "plaid-shirt"];
const CHOCO = [
  { slug: "fur-collar-jacket", colour: "Шоколад" },
  { slug: "three-piece-skirt", colour: "Шоколад" },
  { slug: "jumpsuit-dress", colour: "Шоколад" },
  { slug: "knit-three-belt", colour: "Шоколад" },
];
const UGC = ["DgPmjnmIhyG", "DgPevj9IPqk", "DgGKKS3IbrI", "DgHymYwosn1", "DgCcmDaoYXi", "Dfm_fGLICqC", "DfnIyUeIQLD", "Dfh1aaUI0SD", "DfhIISIolH-", "DfIjDgloaz0", "DeumKHpIHwQ", "DeulVdjIvne", "Deujm5tI-Y9", "DernjnOI1jA", "Dej4kGqIQFX", "DgAkoAAIZZz"];

export default async function Home() {
  const { lang, tr, pk } = await getTr();
  const fresh = newIn().map((p) => toCard(p));
  const best = bestsellers().map((p) => toCard(p));
  const pink = PINK.map((s) => toCard(getProduct(s)!, "Рожевий"));
  const suede = getProduct("suede-jacket")!;

  return (
    <>
      <Hero />

      <Marquee
        className="mq-pink"
        items={[
          tr("Відправка в день оплати", "Wysyłka w dniu opłaty"),
          "InPost · GLS",
          tr("Самовивіз у Вроцлаві", "Odbiór we Wrocławiu"),
          tr("Обмін, якщо не підійшов розмір", "Wymiana, gdy rozmiar nie pasuje"),
          tr("Живий огляд у сторіс", "Przymiarki na żywo w stories"),
        ]}
      />

      {/* ── categories (onebyone-style tiles) ── */}
      <section className="sec cats-sec" aria-labelledby="cat-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">01 — {tr("Категорії", "Kategorie")}</p>
            <h2 id="cat-h" className="display">
              {tr("Гардероб на кожен день", "Garderoba na co dzień")}
            </h2>
          </div>
          <Link href="/catalog" className="link-arrow">
            {tr("Весь каталог", "Cały katalog")} <IconArrow />
          </Link>
        </div>
        <div className="cats wrap">
          {CATEGORIES.map((c, i) => (
            <Link key={c.id} href={`/catalog?c=${c.id}`} className="cat" data-reveal style={{ "--i": i % 4 } as React.CSSProperties}>
              <Image src={img(c.cover)} alt={pk(c.name)} fill sizes="(max-width: 760px) 50vw, 25vw" className="cat-img" />
              <span className="cat-name">
                {pk(c.name)}
                <IconArrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── new in: big shot + 2×2 (onebyone «Holiday edit») ── */}
      <section className="sec" aria-labelledby="new-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">02 — {tr("Щойно в магазині", "Właśnie w sklepie")}</p>
            <h2 id="new-h" className="display">
              {tr("Новинки сезону", "Nowości sezonu")}
            </h2>
          </div>
          <Link href="/catalog?c=new" className="link-arrow">
            {tr("Усі новинки", "Wszystkie nowości")} <IconArrow />
          </Link>
        </div>
        <div className="edit wrap">
          <Link href="/product/parka-fur" className="edit-main" data-reveal>
            <div className="edit-media">
              <Image src={img("Df7inRWiIMt_0")} alt={tr("Парка з хутром", "Parka z futrem")} fill sizes="(max-width: 960px) 100vw, 50vw" quality={85} className="plx-img" />
            </div>
            <span className="edit-cap">
              <span>{tr("Парка з хутром", "Parka z futrem")}</span>
              <span>{tr("Ціна в Direct", "Cena w Direct")}</span>
            </span>
          </Link>
          <div className="edit-grid">
            {fresh.slice(1, 5).map((c) => (
              <ProductCard key={c.slug} card={c} sizes="(max-width: 960px) 50vw, 24vw" />
            ))}
          </div>
        </div>
      </section>

      {/* ── bestsellers ── */}
      <section className="sec" aria-labelledby="best-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">03 — {tr("Вибір покупниць", "Wybór klientek")}</p>
            <h2 id="best-h" className="display">
              Bestsellers
            </h2>
          </div>
          <Link href="/catalog?c=bestsellers" className="link-arrow">
            {tr("Дивитись усі", "Zobacz wszystkie")} <IconArrow />
          </Link>
        </div>
        <Rail cards={best} label="Bestsellers" />
      </section>

      {/* ── brand: black velvet + pink fur ── */}
      <section className="brand" aria-labelledby="brand-h">
        <div className="brand-glow" aria-hidden />
        <div className="wrap brand-in">
          <div className="brand-media" data-reveal>
            <Image src="/brand/velvet.webp" alt={tr("Логотип DIAMODA — рожева монограма DM на чорному оксамиті", "Logo DIAMODA — różowy monogram DM na czarnym aksamicie")} fill sizes="(max-width: 960px) 90vw, 40vw" quality={85} />
          </div>
          <div className="brand-copy" data-reveal>
            <p className="eyebrow">04 — DIAMODA</p>
            <h2 id="brand-h" className="display display-xl">
              {tr("Одяг, у якому", "Ubrania, w których")}
              <br />
              <em>{tr("тебе помітять", "zostaniesz zauważona")}</em>
            </h2>
            <p className="brand-text">
              {tr(
                "Ми — український магазин жіночого одягу у Вроцлаві. Кожну річ обираємо з любовʼю й турботою про ваш комфорт: сорочки в клітинку, костюми, пуфери та шкірянки, які виглядають дорого без зайвих зусиль. Щодня показуємо їх наживо в сторіс — щоб ви бачили посадку до замовлення.",
                "Jesteśmy ukraińskim sklepem z odzieżą damską we Wrocławiu. Każdą rzecz wybieramy z miłością i troską o Twój komfort: koszule w kratę, komplety, puffery i skórzane kurtki, które wyglądają drogo bez wysiłku. Codziennie pokazujemy je na żywo w stories — żebyś widziała krój przed zamówieniem.",
              )}
            </p>
            <dl className="facts">
              <div>
                <dt>14:30</dt>
                <dd>{tr("замовлення до — і завтра у вас", "zamów do tej godziny — jutro u Ciebie")}</dd>
              </div>
              <div>
                <dt>1–2</dt>
                <dd>{tr("робочі дні по Польщі", "dni robocze w Polsce")}</dd>
              </div>
              <div>
                <dt>{PRODUCTS.length}</dt>
                <dd>{tr("моделей у каталозі", "modeli w katalogu")}</dd>
              </div>
              <div>
                <dt>{site.followers}</dt>
                <dd>{tr("дівчат в Instagram", "dziewczyn na Instagramie")}</dd>
              </div>
            </dl>
            <Link href="/about" className="link-arrow">
              {tr("Про магазин", "O sklepie")} <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ── pink mood (light section) ── */}
      <section className="pinkmood is-light" aria-labelledby="pink-h">
        <div className="wrap pinkmood-head" data-reveal>
          <p className="eyebrow">05 — Total pink</p>
          <h2 id="pink-h" className="pinkmood-title">
            Pink <em>mood</em>
          </h2>
          <p className="pinkmood-text">
            {tr("Коли хочеться бути ніжною, але водночас стильною.", "Kiedy chcesz być delikatna, a jednocześnie stylowa.")}
          </p>
          <Link href="/catalog?color=pink" className="btn btn-dark">
            {tr("Усе рожеве", "Wszystko różowe")}
          </Link>
        </div>
        <Rail cards={pink} label="Pink mood" />
      </section>

      {/* ── chocolate editorial ── */}
      <section className="story" aria-labelledby="story-h">
        <div className="story-media" data-reveal>
          <Image src={edImg("DPCfeesiGqb_1")} alt={tr("Шоколадний костюм-трійка зі спідницею та кардиганом", "Czekoladowy komplet ze spódnicą i kardiganem")} fill sizes="(max-width: 960px) 100vw, 55vw" quality={85} className="plx-img" />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">06 — Chocolate edit</p>
          <h2 id="story-h" className="display display-xl">
            {tr("Усі відтінки", "Wszystkie odcienie")}
            <br />
            <em>{tr("шоколаду", "czekolady")}</em>
          </h2>
          <p className="story-text">
            {tr(
              "Найактуальніші кольори цього сезону — усі відтінки шоколаду та кави. Зібрали їх в одному образі: від куртки з хутром до сукні-комбінезона.",
              "Najmodniejsze kolory sezonu to wszystkie odcienie czekolady i kawy. Zebrałyśmy je w jednej stylizacji: od kurtki z futerkiem po sukienkę-kombinezon.",
            )}
          </p>
          <ul className="story-list">
            {CHOCO.map((x) => {
              const p = getProduct(x.slug)!;
              return (
                <li key={x.slug}>
                  <Link href={`/product/${p.slug}?colour=${encodeURIComponent(x.colour)}`}>
                    <span>{pk(p.name)}</span>
                    <span>{formatPrice(p.price, lang)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="story-inset">
            <Image src={edImg("DRcCyeYCKfa_1")} alt="" fill sizes="220px" />
          </div>
          <Link href="/catalog?color=brown" className="btn btn-pink">
            {tr("Дивитись шоколад", "Zobacz czekoladę")}
          </Link>
        </div>
      </section>

      {/* ── one hero product ── */}
      <section className="spot wrap" aria-labelledby="spot-h">
        <div className="spot-grid">
          {suede.colours.map((c, i) => (
            <Link key={c.name[0]} href={`/product/${suede.slug}?colour=${encodeURIComponent(c.name[0])}`} className="spot-item" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <Image src={img(c.photos[1] ?? c.photos[0])} alt={`${pk(suede.name)}, ${pk(c.name).toLowerCase()}`} fill sizes="(max-width: 760px) 80vw, 26vw" />
              <span>{pk(c.name)}</span>
            </Link>
          ))}
        </div>
        <div className="spot-copy" data-reveal>
          <p className="eyebrow">07 — {tr("Хіт продажів", "Hit sprzedaży")}</p>
          <h2 id="spot-h" className="display">
            {pk(suede.name)}
          </h2>
          <p className="muted">{pk(suede.lead)}</p>
          <p className="spot-price">{formatPrice(suede.price, lang)}</p>
          <Link href={`/product/${suede.slug}`} className="link-arrow">
            {tr("Обрати колір", "Wybierz kolor")} <IconArrow />
          </Link>
        </div>
      </section>

      {/* ── reviews ── */}
      <section className="reviews" aria-labelledby="rev-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">08 — {tr("Відгуки", "Opinie")}</p>
            <h2 id="rev-h" className="display">
              {tr("Ваші відгуки — в саме серденько", "Wasze opinie — prosto w serduszko")}
            </h2>
          </div>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
            {tr("Ще більше в Instagram", "Więcej na Instagramie")} <IconArrow />
          </a>
        </div>
        <div className="rev-track" aria-label={tr("Відгуки покупниць", "Opinie klientek")}>
          <div className="rev-belt">
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <figure key={i} className="rev" aria-hidden={i >= REVIEWS.length}>
                <span className="rev-q">“</span>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  <span>{pk(r.what)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── service ── */}
      <section className="service wrap" aria-labelledby="svc-h">
        <h2 id="svc-h" className="sr-only">
          {tr("Доставка та обмін", "Dostawa i wymiana")}
        </h2>
        <Link href="/info/delivery" className="svc" data-reveal>
          <IconBox />
          <p className="svc-t">{tr("Польща — InPost", "Polska — InPost")}</p>
          <p className="muted">{tr("Пачкомат або курʼєр додому, 1–2 робочі дні. Замовлення до 14:30 — у вас наступного дня.", "Paczkomat lub kurier do domu, 1–2 dni robocze. Zamówienie do 14:30 — u Ciebie następnego dnia.")}</p>
        </Link>
        <Link href="/info/delivery" className="svc" data-reveal>
          <IconDirect />
          <p className="svc-t">{tr("Європа — GLS", "Europa — GLS")}</p>
          <p className="muted">{tr("Курʼєр GLS прямо на адресу, орієнтовно до 5 робочих днів.", "Kurier GLS prosto pod adres, orientacyjnie do 5 dni roboczych.")}</p>
        </Link>
        <Link href="/info/exchange" className="svc" data-reveal>
          <IconSwap />
          <p className="svc-t">{tr("Не підійшов розмір?", "Rozmiar nie pasuje?")}</p>
          <p className="muted">{tr("Не проблема — діє система обміну. Рішення в день отримання посилки.", "Żaden problem — działa system wymiany. Decyzja w dniu otrzymania paczki.")}</p>
        </Link>
        <Link href="/info/contacts" className="svc" data-reveal>
          <IconPin />
          <p className="svc-t">{tr("Самовивіз у Вроцлаві", "Odbiór we Wrocławiu")}</p>
          <p className="muted">{tr("Домовтеся в Direct про зручний час — і забирайте без доставки.", "Umów się w Direct na dogodny termin i odbierz bez wysyłki.")}</p>
        </Link>
      </section>

      {/* ── DIAMODA girl: live try-ons from reels ── */}
      <section className="girls" aria-labelledby="girls-h">
        <div className="wrap sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <IconInstagram /> @{site.instagram}
            </p>
            <h2 id="girls-h" className="display">
              DIAMODA <em>girl</em>
            </h2>
          </div>
          <p className="girls-note muted">{tr("Живий огляд кожної речі — у наших reels і сторіс.", "Przymiarka każdej rzeczy na żywo — w naszych reelsach i stories.")}</p>
        </div>
        <div className="girls-track">
          <div className="girls-belt">
            {[...UGC, ...UGC].map((code, i) => (
              <a key={i} href={`https://www.instagram.com/reel/${code}/`} target="_blank" rel="noopener noreferrer" className="girl" aria-hidden={i >= UGC.length} tabIndex={i >= UGC.length ? -1 : undefined} aria-label={tr("Дивитись reels в Instagram", "Zobacz reels na Instagramie")}>
                <Image src={ugcImg(code)} alt="" fill sizes="(max-width: 760px) 42vw, 15vw" />
                <span className="girl-play" aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <div className="girls-cta wrap">
          <Monogram className="girls-mono" />
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <IconInstagram /> {tr("Підписатися", "Obserwuj")}
          </a>
        </div>
      </section>
    </>
  );
}
