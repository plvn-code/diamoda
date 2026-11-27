import { NextResponse } from "next/server";
import { getProduct } from "@/lib/catalog";
import { tgConfigured, notifyManagers } from "@/lib/telegram";
import { formatPrice } from "@/lib/format";
import { CONTACT, DELIVERY } from "@/lib/order";

/**
 * Order intake → the shop's Telegram (bot TELEGRAM_BOT_TOKEN → chat TELEGRAM_CHAT_ID).
 * Without the bot the order text is returned with `direct: true` and the customer sends it to the
 * shop in Instagram Direct (that is how the shop takes orders today) — no order is lost silently.
 * Prices are recomputed from the catalogue — the client's numbers are never trusted.
 */

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 6;
}

const str = (v: unknown, n = 120) => String(v ?? "").trim().slice(0, n);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Забагато спроб. Спробуйте за кілька хвилин. / Zbyt wiele prób." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad json" }, { status: 400 });
  }
  if (str(body.website)) return NextResponse.json({ ok: true, id: "DM-0" }); // honeypot

  const pl = body.lang === "pl";
  const c = (body.customer ?? {}) as Record<string, unknown>;
  const name = str(c.name, 80);
  const phone = str(c.phone, 24);
  const phoneDigits = phone.replace(/\D/g, "");
  const messenger = str(c.messenger, 60).replace(/^@/, "");
  const country = str(c.country, 60);
  const city = str(c.city, 80);
  const address = str(c.address, 200);
  const comment = str(c.comment, 600);
  const delivery = DELIVERY.find((d) => d.id === str(body.delivery));
  const contact = CONTACT.find((x) => x.id === str(body.contact)) ?? CONTACT[0];

  const raw = Array.isArray(body.lines) ? body.lines.slice(0, 30) : [];
  const lines = raw
    .map((l: Record<string, unknown>) => {
      const p = getProduct(str(l.slug, 80));
      if (!p || p.price === null) return null; // «ціна в Direct» — only via Direct
      const colour = p.colours.find((x) => x.name[0] === str(l.colour, 60));
      const size = p.sizes.find((s) => s === str(l.size, 30));
      if (!colour || !size) return null;
      const qty = Math.min(9, Math.max(1, Math.floor(Number(l.qty)) || 1));
      return { p, colour: colour.name[0], size, qty, sum: p.price * qty };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const errors: string[] = [];
  if (name.length < 2) errors.push(pl ? "imię" : "імʼя");
  if (phoneDigits.length < 9 || phoneDigits.length > 15) errors.push(pl ? "telefon" : "телефон");
  if (!delivery || (!delivery.pickup && (city.length < 2 || address.length < 2)) || (delivery.eu && country.length < 2)) errors.push(pl ? "dostawa" : "доставка");
  if (lines.length === 0) errors.push(pl ? "produkty" : "товари");
  if (errors.length) return NextResponse.json({ ok: false, error: `${pl ? "Sprawdź" : "Перевірте"}: ${errors.join(", ")}` }, { status: 422 });

  const id = `DM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const total = lines.reduce((s, l) => s + l.sum, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const where = delivery!.pickup ? "Вроцлав" : [delivery!.eu ? country : "Польща", city, address].filter(Boolean).join(", ");

  // plain text — goes to Telegram (escaped) or is pasted by the customer into Instagram Direct
  const plain = [
    `Замовлення ${id} з сайту DIAMODA`,
    "",
    ...lines.map((l) => `• ${l.p.name[0]} — ${l.colour}, ${l.size}, ${l.qty} шт — ${formatPrice(l.sum)}`),
    "",
    `Разом: ${formatPrice(total)} (${count} шт)`,
    "",
    `Імʼя: ${name}`,
    `Телефон: ${phone}`,
    messenger ? `${contact.label}: ${messenger}` : `Звʼязок: ${contact.label}`,
    `Доставка: ${delivery!.label[0]}${delivery!.pickup ? (address ? ` — ${address}` : "") : ` — ${where}`}`,
    comment ? `Коментар: ${comment}` : null,
  ]
    .filter((x) => x !== null)
    .join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, direct: true, id, total, count, text: plain });

  const html = [`💗 <b>Нове замовлення ${id}</b>`, "", esc(plain.split("\n").slice(2).join("\n")), "", "Надішліть клієнтці реквізити для оплати."].join("\n");
  const tgUser = contact.id === "telegram" && /^[A-Za-z0-9_]{4,32}$/.test(messenger) ? messenger : "";
  try {
    await notifyManagers(html, {
      parse_mode: "HTML",
      disable_web_page_preview: true,
      ...(tgUser ? { reply_markup: { inline_keyboard: [[{ text: `Написати @${tgUser}`, url: `https://t.me/${tgUser}` }]] } } : {}),
    });
  } catch (e) {
    console.error("[orders] telegram failed", e);
    return NextResponse.json({ ok: true, direct: true, id, total, count, text: plain });
  }
  return NextResponse.json({ ok: true, id, total, count });
}
