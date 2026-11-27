"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { img } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";
import { site } from "@/lib/site";
import { CONTACT, DELIVERY } from "@/lib/order";
import { useStore, type PlacedOrder } from "@/lib/store";
import { useLang } from "@/i18n/client";
import { IconCheck, IconCopy, IconDirect } from "@/components/Icons";

export function CheckoutForm() {
  const { bag, total, count, ready, contact, saveContact, clearBag, setLastOrder } = useStore();
  const { lang, tr, pk } = useLang();
  const [f, setF] = useState({ name: "", phone: "+48 ", messenger: "", country: "", city: "", address: "", comment: "", website: "" });
  const [delivery, setDelivery] = useState(DELIVERY[0].id);
  const [via, setVia] = useState(CONTACT[0].id);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<(PlacedOrder & { text?: string }) | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contact) setF((v) => ({ ...v, ...contact }));
  }, [contact]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((v) => ({ ...v, [k]: e.target.value }));
  const d = DELIVERY.find((x) => x.id === delivery)!;
  const word = (n: number) => (lang === "pl" ? plural(n, "rzecz", "rzeczy", "rzeczy", "pl") : plural(n, "річ", "речі", "речей"));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          customer: { name: f.name, phone: f.phone, messenger: f.messenger, country: d.eu ? f.country : "", city: f.city, address: f.address, comment: f.comment },
          delivery,
          contact: via,
          website: f.website,
          lines: bag.map((l) => ({ slug: l.slug, colour: l.colour, size: l.size, qty: l.qty })),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; total?: number; count?: number; error?: string; direct?: boolean; text?: string } | null;
      if (!res.ok || !data?.ok || !data.id) throw new Error(data?.error || tr("Не вдалося надіслати замовлення. Спробуйте ще раз.", "Nie udało się wysłać zamówienia. Spróbuj ponownie."));
      const order = { id: data.id, date: new Date().toISOString(), total: data.total ?? total, count: data.count ?? count };
      saveContact({ name: f.name, phone: f.phone, messenger: f.messenger, country: f.country, city: f.city, address: f.address });
      setLastOrder(order);
      clearBag();
      setDone({ ...order, text: data.direct ? data.text : undefined });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : tr("Помилка мережі", "Błąd sieci"));
    } finally {
      setSending(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (done) {
    return (
      <div className="thanks wrap">
        <span className="thanks-ico">
          <IconCheck />
        </span>
        <p className="eyebrow">
          {tr("Замовлення", "Zamówienie")} {done.id}
        </p>
        <h1 className="display display-xl">{done.text ? tr("Майже готово!", "Prawie gotowe!") : tr("Дякуємо!", "Dziękujemy!")}</h1>
        {done.text ? (
          <>
            <p className="thanks-text">
              {tr(
                "Скопіюйте замовлення і надішліть нам у Direct — ми підтвердимо наявність і надішлемо реквізити для оплати. Відправляємо в день оплати.",
                "Skopiuj zamówienie i wyślij nam w Direct — potwierdzimy dostępność i wyślemy dane do płatności. Wysyłamy w dniu opłaty.",
              )}
            </p>
            <pre className="thanks-order">{done.text}</pre>
            <div className="thanks-ctas">
              <button className="btn btn-line" onClick={() => copy(done.text!)}>
                {copied ? <IconCheck /> : <IconCopy />} {copied ? tr("Скопійовано", "Skopiowano") : tr("Скопіювати", "Kopiuj")}
              </button>
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink" onClick={() => copy(done.text!)}>
                <IconDirect /> {tr("Надіслати в Direct", "Wyślij w Direct")}
              </a>
            </div>
          </>
        ) : (
          <>
            <p className="thanks-text">
              {tr(
                `Ми отримали ваше замовлення на ${formatPrice(done.total)}. Напишемо вам найближчим часом, підтвердимо наявність і надішлемо реквізити для оплати.`,
                `Otrzymałyśmy Twoje zamówienie na ${formatPrice(done.total)}. Wkrótce napiszemy, potwierdzimy dostępność i wyślemy dane do płatności.`,
              )}
            </p>
            <div className="thanks-ctas">
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
                <IconDirect /> {tr("Написати нам", "Napisz do nas")}
              </a>
              <Link href="/catalog" className="btn btn-line">
                {tr("Продовжити покупки", "Kontynuuj zakupy")}
              </Link>
            </div>
          </>
        )}
        <ol className="thanks-steps">
          <li>
            <span>01</span>
            {tr("Підтвердження в повідомленнях", "Potwierdzenie w wiadomościach")}
          </li>
          <li>
            <span>02</span>
            {tr("Оплата за реквізитами", "Płatność przelewem")}
          </li>
          <li>
            <span>03</span>
            {tr("Відправка в день оплати", "Wysyłka w dniu opłaty")}
          </li>
        </ol>
      </div>
    );
  }

  if (ready && bag.length === 0) {
    return (
      <div className="empty wrap">
        <p className="display-s">{tr("Кошик порожній", "Koszyk jest pusty")}</p>
        <p className="muted">{tr("Додайте речі, щоб оформити замовлення.", "Dodaj produkty, aby złożyć zamówienie.")}</p>
        <Link href="/catalog" className="btn btn-pink">
          {tr("До каталогу", "Do katalogu")}
        </Link>
      </div>
    );
  }

  return (
    <form className="co wrap" onSubmit={submit}>
      <div className="co-main">
        <header className="co-head">
          <p className="eyebrow">{tr("Оформлення", "Zamówienie")}</p>
          <h1 className="display display-xl">{tr("Замовлення", "Zamówienie")}</h1>
        </header>

        <div className="co-note">
          <IconDirect />
          <p>
            {tr(
              "Онлайн-оплати на сайті немає: після оформлення ми напишемо вам, підтвердимо наявність і надішлемо реквізити. Відправка — в день оплати.",
              "Na stronie nie ma płatności online: po złożeniu zamówienia napiszemy, potwierdzimy dostępność i wyślemy dane do przelewu. Wysyłka — w dniu opłaty.",
            )}
          </p>
        </div>

        <fieldset className="co-block">
          <legend>
            <span>01</span> {tr("Контакти", "Kontakt")}
          </legend>
          <label className="field">
            <span>{tr("Імʼя та прізвище", "Imię i nazwisko")}</span>
            <input required minLength={2} autoComplete="name" value={f.name} onChange={set("name")} placeholder={tr("Олена Коваль", "Anna Kowalska")} />
          </label>
          <label className="field">
            <span>{tr("Телефон", "Telefon")}</span>
            <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[\d\s\+\(\)\-]{9,20}" value={f.phone} onChange={set("phone")} />
          </label>
          <div className="field">
            <span>{tr("Де вам написати", "Gdzie do Ciebie napisać")}</span>
            <div className="seg" role="radiogroup" aria-label={tr("Спосіб звʼязку", "Sposób kontaktu")}>
              {CONTACT.map((c) => (
                <button type="button" key={c.id} role="radio" aria-checked={via === c.id} className={via === c.id ? "is-on" : ""} onClick={() => setVia(c.id)}>
                  {c.id === "phone" ? tr("Дзвінок", "Telefon") : c.label}
                </button>
              ))}
            </div>
          </div>
          {via !== "phone" && (
            <label className="field">
              <span>{via === "instagram" ? tr("Ваш нік в Instagram", "Twój nick na Instagramie") : via === "telegram" ? tr("Нік або номер у Telegram", "Nick lub numer w Telegramie") : tr("Номер у месенджері (якщо інший)", "Numer w komunikatorze (jeśli inny)")}</span>
              <input autoComplete="off" value={f.messenger} onChange={set("messenger")} placeholder={via === "instagram" || via === "telegram" ? "@username" : "+48 …"} />
            </label>
          )}
        </fieldset>

        <fieldset className="co-block">
          <legend>
            <span>02</span> {tr("Доставка", "Dostawa")}
          </legend>
          <div className="seg seg-2" role="radiogroup" aria-label={tr("Спосіб доставки", "Sposób dostawy")}>
            {DELIVERY.map((x) => (
              <button type="button" key={x.id} role="radio" aria-checked={delivery === x.id} className={delivery === x.id ? "is-on" : ""} onClick={() => setDelivery(x.id)}>
                {pk(x.label)}
              </button>
            ))}
          </div>
          <p className="muted small">
            {d.eu
              ? tr("Вкажіть країну — ми зорієнтуємо по вартості доставки. GLS — до 5 робочих днів.", "Podaj kraj — podamy koszt dostawy. GLS — do 5 dni roboczych.")
              : d.pickup
                ? tr("Адресу та час самовивозу у Вроцлаві узгодимо в повідомленнях.", "Adres i godzinę odbioru we Wrocławiu ustalimy w wiadomościach.")
                : tr("По Польщі — 1–2 робочі дні. Замовлення до 14:30 (пн–пт) — у вас наступного дня.", "W Polsce — 1–2 dni robocze. Zamówienie do 14:30 (pn–pt) — u Ciebie następnego dnia.")}
          </p>
          {d.eu && (
            <label className="field">
              <span>{tr("Країна", "Kraj")}</span>
              <input required minLength={2} autoComplete="country-name" value={f.country} onChange={set("country")} placeholder={tr("Німеччина", "Niemcy")} />
            </label>
          )}
          {!d.pickup && (
            <label className="field">
              <span>{tr("Місто", "Miasto")}</span>
              <input required minLength={2} autoComplete="address-level2" value={f.city} onChange={set("city")} placeholder={d.eu ? "Berlin" : "Wrocław"} />
            </label>
          )}
          <label className="field">
            <span>{pk(d.hint)}</span>
            <input required={!d.pickup} value={f.address} onChange={set("address")} placeholder={pk(d.place)} />
          </label>
          <label className="field">
            <span>{tr("Коментар (необовʼязково)", "Komentarz (opcjonalnie)")}</span>
            <textarea rows={3} value={f.comment} onChange={set("comment")} placeholder={tr("Зріст, звичний розмір, побажання…", "Wzrost, zwykły rozmiar, życzenia…")} maxLength={600} />
          </label>
          <label className="hp" aria-hidden>
            Website
            <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
          </label>
        </fieldset>
      </div>

      <aside className="co-side">
        <div className="co-sum">
          <p className="eyebrow">
            {tr("Ваше замовлення", "Twoje zamówienie")} · {count} {word(count)}
          </p>
          <ul className="co-lines">
            {bag.map((l) => (
              <li key={l.key}>
                <div className="co-img">
                  <Image src={img(l.photo)} alt="" fill sizes="72px" />
                  <i>{l.qty}</i>
                </div>
                <div>
                  <p className="co-name">{pk(l.name)}</p>
                  <p className="muted small">
                    {pk(l.colourName)} · {l.size}
                  </p>
                </div>
                <span>{formatPrice(l.price * l.qty, lang)}</span>
              </li>
            ))}
          </ul>
          <div className="sum-row">
            <span>{tr("Товари", "Produkty")}</span>
            <span>{formatPrice(total, lang)}</span>
          </div>
          <div className="sum-row">
            <span>{tr("Доставка", "Dostawa")}</span>
            <span>{d.pickup ? tr("безкоштовно", "bezpłatnie") : tr("за тарифом перевізника", "wg cennika przewoźnika")}</span>
          </div>
          <div className="sum-row is-total">
            <span>{tr("До сплати", "Do zapłaty")}</span>
            <strong>{formatPrice(total, lang)}</strong>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-pink btn-block" disabled={sending || !ready}>
            {sending ? tr("Надсилаємо…", "Wysyłamy…") : tr("Підтвердити замовлення", "Potwierdź zamówienie")}
          </button>
          <p className="muted small">
            {tr("Натискаючи кнопку, ви погоджуєтесь, що ми звʼяжемося з вами для підтвердження та оплати.", "Klikając przycisk, zgadzasz się na kontakt w celu potwierdzenia i płatności.")}
          </p>
        </div>
      </aside>
    </form>
  );
}
