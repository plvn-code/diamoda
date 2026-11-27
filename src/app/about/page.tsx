import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Monogram } from "@/components/Brand";
import { IconArrow, IconDirect } from "@/components/Icons";
import { edImg } from "@/lib/catalog";
import { site } from "@/lib/site";
import { getTr } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Про магазин", "O sklepie") };
}

const MOSAIC = ["DQpfZD0CIxW_0", "DPCiDNYCLzZ_1", "DVB2hkVCKh4_0", "DQcCKv1CHe9_0", "DPByB-ziPAV_2", "DO1bd42iKig_1"];

export default async function AboutPage() {
  const { tr } = await getTr();
  return (
    <div className="about">
      <section className="about-hero">
        <Image src="/brand/velvet.webp" alt="" fill priority sizes="100vw" quality={85} className="about-velvet" />
        <div className="about-hero-copy">
          <p className="eyebrow">{tr("Про магазин", "O sklepie")}</p>
          <h1 className="about-mast">DIAMODA</h1>
          <p className="about-sub">Trendy ubrania na co dzień 🇵🇱🇺🇦</p>
        </div>
      </section>

      <section className="wrap about-letter" data-reveal>
        <p className="eyebrow">{tr("Лист від команди", "List od zespołu")}</p>
        <p className="letter-hi">{tr("Привіт, наш майбутній покупець!", "Cześć, nasza przyszła klientko!")}</p>
        <div className="letter-body">
          <p>{tr("Ми раді вітати тебе у нашому інтернет-магазині DIAMODA.", "Cieszymy się, że jesteś w naszym sklepie internetowym DIAMODA.")}</p>
          <p>
            {tr(
              "Для нас важливо не просто продавати одяг — ми хочемо створювати для тебе комфорт, стиль і натхнення у кожному образі.",
              "Nie chodzi nam tylko o sprzedaż ubrań — chcemy dawać Ci komfort, styl i inspirację w każdej stylizacji.",
            )}
          </p>
          <p>
            {tr(
              "Тут ти знайдеш сучасний, зручний та якісний одяг для будь-якого настрою та випадку. Кожен наш товар ми обираємо з любовʼю та турботою про ваш комфорт.",
              "Znajdziesz tu nowoczesne, wygodne i dobrej jakości ubrania na każdy nastrój i okazję. Każdą rzecz wybieramy z miłością i troską o Twój komfort.",
            )}
          </p>
          <p>
            {tr(
              "Кожен твій лайк, коментар та відгук допомагає нам ставати кращими. Дякуємо, що ти з нами — разом ми створимо щось неймовірне!",
              "Każdy Twój like, komentarz i opinia pomaga nam być lepszymi. Dziękujemy, że jesteś z nami — razem stworzymy coś niesamowitego!",
            )}
          </p>
        </div>
        <p className="letter-sign">
          {tr("З любовʼю, команда", "Z miłością, zespół")} <Monogram className="letter-mono" />
        </p>
      </section>

      <section className="mosaic wrap" aria-label={tr("Образи DIAMODA", "Stylizacje DIAMODA")}>
        {MOSAIC.map((id, i) => (
          <div key={id} className="mosaic-item" data-reveal style={{ "--i": i } as React.CSSProperties}>
            <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="plx-img" />
          </div>
        ))}
      </section>

      <section className="wrap values">
        {[
          [tr("Живий огляд", "Przymiarki na żywo"), tr("Кожну річ показуємо в сторіс і reels — ви бачите посадку, тканину й колір до замовлення.", "Każdą rzecz pokazujemy w stories i reelsach — widzisz krój, materiał i kolor przed zamówieniem.")],
          [tr("Швидко", "Szybko"), tr("Відправка в день оплати. По Польщі — 1–2 робочі дні, по Європі — до 5.", "Wysyłka w dniu opłaty. W Polsce — 1–2 dni robocze, w Europie — do 5.")],
          [tr("Без ризику", "Bez ryzyka"), tr("Не підійшов розмір — обміняємо. Сумніваєтесь — підберемо розмір у Direct.", "Rozmiar nie pasuje — wymienimy. Masz wątpliwości — dobierzemy rozmiar w Direct.")],
        ].map(([h, p], i) => (
          <div key={h} className="value" data-reveal>
            <span className="value-n">0{i + 1}</span>
            <p className="value-t">{h}</p>
            <p className="muted">{p}</p>
          </div>
        ))}
      </section>

      <section className="wrap about-cta" data-reveal>
        <h2 className="display">{tr("Обирай стиль і тренд разом із DIAMODA", "Wybieraj styl i trendy razem z DIAMODA")}</h2>
        <div className="info-ctas">
          <Link href="/catalog" className="btn btn-pink">
            {tr("До каталогу", "Do katalogu")} <IconArrow />
          </Link>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconDirect /> Direct
          </a>
        </div>
      </section>
    </div>
  );
}
