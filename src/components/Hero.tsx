"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edImg } from "@/lib/catalog";
import { useLang } from "@/i18n/client";
import { Monogram } from "./Brand";

/** Three looks from the shop's posts. Desktop: a triptych per slide; phones: the first frame. */
const SLIDES = [
  { frames: ["DRIhovxCHlF_0", "DPCfeesiGqb_1", "DRcCyeYCKfa_1"], label: ["Шоколадний сезон", "Sezon czekolady"], href: "/catalog?color=brown" },
  { frames: ["DQerOzyCPK__1", "DVoKyCwjJrX_3", "DV6GmHdCKQE_1"], label: ["Pink mood", "Pink mood"], href: "/catalog?color=pink" },
  { frames: ["DSOEBImiCHF_0", "DQMqZp0CGBc_1", "DRNvlPziCuq_0"], label: ["Тепло і стильно", "Ciepło i stylowo"], href: "/catalog?c=outerwear" },
] as const;
const MS = 6500;

export function Hero() {
  const { tr, pk } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  return (
    <section className="hero" aria-label={tr("DIAMODA — новий сезон", "DIAMODA — nowy sezon")} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="hero-stage">
        {SLIDES.map((s, k) => (
          <div key={k} className={`hero-slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            {s.frames.map((f, n) => (
              <div key={f} className="hero-frame" style={{ "--n": n } as React.CSSProperties}>
                <Image src={edImg(f)} alt={n === 0 ? `DIAMODA — ${pk([...s.label])}` : ""} fill priority={k === 0 && n === 0} loading={k === 0 && n > 0 ? "eager" : undefined} sizes={n === 0 ? "(max-width: 760px) 100vw, 34vw" : "34vw"} quality={85} className="hero-img" />
              </div>
            ))}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <Monogram size={600} className="hero-mono" />
        <p className="hero-kicker">
          <span>Trendy ubrania na co dzień</span>
          <i />
          <span>{tr("Вроцлав · Польща · Європа", "Wrocław · Polska · Europa")}</span>
        </p>
        <h1 className="hero-mast" aria-label={tr("DIAMODA — жіночий одяг", "DIAMODA — odzież damska")}>
          {"DIAMODA".split("").map((ch, n) => (
            <span key={n} style={{ "--d": `${n * 70}ms` } as React.CSSProperties} aria-hidden>
              {ch}
            </span>
          ))}
        </h1>
        <div className="hero-bar">
          <Link href={SLIDES[i].href} className="hero-label">
            <span className="hero-count">
              {String(i + 1).padStart(2, "0")} — {String(SLIDES.length).padStart(2, "0")}
            </span>
            <span key={i} className="hero-label-t">
              {pk([...SLIDES[i].label])}
            </span>
          </Link>
          <div className="hero-ctas">
            <Link href="/catalog?c=new" className="btn btn-pink">
              {tr("Новинки", "Nowości")}
            </Link>
            <Link href="/catalog" className="btn btn-ghost">
              {tr("Каталог", "Katalog")}
            </Link>
          </div>
          <div className="hero-dots" role="tablist" aria-label={tr("Слайди", "Slajdy")}>
            {SLIDES.map((s, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={pk([...s.label])} className={k === i ? "is-on" : ""} onClick={() => setI(k)} style={{ "--ms": `${MS}ms` } as React.CSSProperties}>
                <i key={k === i ? `on-${i}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
