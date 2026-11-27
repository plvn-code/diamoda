import type { Lang } from "@/i18n/lang";

/** Prices are in złoty, exactly as the shop writes them in the posts. */
export function formatPrice(value: number | null, lang: Lang = "uk") {
  if (value === null) return lang === "pl" ? "Cena w Direct" : "Ціна в Direct";
  return `${new Intl.NumberFormat("pl-PL").format(value).replace(/\s/g, " ")} zł`;
}

/** uk: 1 річ / 2 речі / 5 речей / 21 річ · pl: 1 rzecz / 2 rzeczy / 5 rzeczy / 21 rzeczy */
export function plural(n: number, one: string, few: string, many: string, lang: Lang = "uk") {
  const m10 = n % 10;
  const m100 = n % 100;
  if (n === 1) return one;
  if (lang === "uk" && m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
