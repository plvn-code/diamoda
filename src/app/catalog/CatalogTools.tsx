"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { COLOUR_FAMILIES, type Query } from "@/lib/catalog";
import { useLang } from "@/i18n/client";
import { IconClose } from "@/components/Icons";

export function CatalogTools({ q }: { q: Query }) {
  const { tr, pk } = useLang();
  const SORTS = [
    { id: "", name: tr("Рекомендовані", "Polecane") },
    { id: "new", name: tr("Спершу новинки", "Najpierw nowości") },
    { id: "price-asc", name: tr("Ціна: від нижчої", "Cena: rosnąco") },
    { id: "price-desc", name: tr("Ціна: від вищої", "Cena: malejąco") },
  ];
  const [open, setOpen] = useState(false);
  const [cols, setCols] = useState<1 | 2>(2);
  // the sheet lives in <body>: the sticky bar has backdrop-filter, which would trap position:fixed
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.querySelector("[data-grid]")?.setAttribute("data-cols", String(cols));
  }, [cols]);

  // keep the active category chip visible on phones (the chip row scrolls sideways)
  useEffect(() => {
    for (const sel of [".chips .is-on", ".subchips .is-on"]) {
      const el = document.querySelector<HTMLElement>(sel);
      const row = el?.parentElement;
      if (el && row) row.scrollLeft = el.offsetLeft - row.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
    }
  }, [q.c]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    return () => document.documentElement.classList.remove("is-locked");
  }, [open]);

  const link = (patch: Partial<Query>) => {
    const next = { ...q, ...patch };
    const p = new URLSearchParams();
    (Object.keys(next) as (keyof Query)[]).forEach((k) => next[k] && p.set(k, next[k]!));
    const s = p.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  };
  const active = [q.color, q.sort].filter(Boolean).length;

  return (
    <div className="tools wrap">
      <button className="tools-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
        {tr("Фільтри", "Filtry")}{active > 0 && <sup>{active}</sup>}
      </button>
      <div className="tools-cols" role="group" aria-label={tr("Вигляд сітки", "Widok siatki")}>
        <button className={cols === 1 ? "is-on" : ""} aria-label={tr("Одна колонка", "Jedna kolumna")} aria-pressed={cols === 1} onClick={() => setCols(1)}>
          <i />
        </button>
        <button className={cols === 2 ? "is-on" : ""} aria-label={tr("Дві колонки", "Dwie kolumny")} aria-pressed={cols === 2} onClick={() => setCols(2)}>
          <i />
          <i />
        </button>
      </div>

      {mounted &&
        createPortal(
      <div className={`sheet${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <button className="sheet-scrim" tabIndex={-1} aria-label={tr("Закрити", "Zamknij")} onClick={() => setOpen(false)} />
        <div className="sheet-panel" role="dialog" aria-modal="true" aria-label={tr("Фільтри", "Filtry")}>
          <div className="drawer-head">
            <p className="eyebrow">{tr("Фільтри", "Filtry")}</p>
            <button className="ico" aria-label={tr("Закрити", "Zamknij")} onClick={() => setOpen(false)}>
              <IconClose />
            </button>
          </div>
          <div className="sheet-body" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
            <fieldset>
              <legend>{tr("Колір", "Kolor")}</legend>
              <div className="opt-row">
                {COLOUR_FAMILIES.map((f) => (
                  <Link key={f.id} href={link({ color: q.color === f.id ? undefined : f.id })} className={`opt${q.color === f.id ? " is-on" : ""}`}>
                    <span className="sw" style={{ "--sw": f.hex } as React.CSSProperties} />
                    {pk(f.name)}
                  </Link>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{tr("Сортування", "Sortowanie")}</legend>
              <div className="opt-col">
                {SORTS.map((s) => (
                  <Link key={s.id} href={link({ sort: s.id || undefined })} className={`opt-line${(q.sort ?? "") === s.id ? " is-on" : ""}`}>
                    {s.name}
                  </Link>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="sheet-foot">
            <Link href={link({ color: undefined, sort: undefined })} className="btn btn-line" onClick={() => setOpen(false)}>
              {tr("Скинути", "Wyczyść")}
            </Link>
            <button className="btn btn-pink" onClick={() => setOpen(false)}>
              {tr("Показати", "Pokaż")}
            </button>
          </div>
        </div>
      </div>,
          document.body,
        )}
    </div>
  );
}
