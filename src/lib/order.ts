import type { Pair } from "@/i18n/lang";

/** Delivery options from the highlight «ДОСТАВКА» (@diamoda_shop_). */
export const DELIVERY: { id: string; label: Pair; hint: Pair; place: Pair; eu?: boolean; pickup?: boolean }[] = [
  { id: "inpost-locker", label: ["InPost · пачкомат", "InPost · paczkomat"], hint: ["Код або адреса пачкомата", "Kod lub adres paczkomatu"], place: ["WRO01M", "WRO01M"] },
  { id: "inpost-courier", label: ["InPost · курʼєр", "InPost · kurier"], hint: ["Адреса: вулиця, будинок, квартира, індекс", "Adres: ulica, numer, mieszkanie, kod"], place: ["ul. Świdnicka 1/2, 50-066", "ul. Świdnicka 1/2, 50-066"] },
  { id: "gls-europe", label: ["GLS · Європа", "GLS · Europa"], hint: ["Адреса: вулиця, будинок, індекс", "Adres: ulica, numer, kod pocztowy"], place: ["Musterstraße 1, 10115", "Musterstraße 1, 10115"], eu: true },
  { id: "pickup", label: ["Самовивіз · Вроцлав", "Odbiór · Wrocław"], hint: ["Зручний день і час", "Dogodny dzień i godzina"], place: ["Завтра після 17:00", "Jutro po 17:00"], pickup: true },
];

export const CONTACT: { id: string; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "viber", label: "Viber" },
  { id: "phone", label: "Tel." },
];
