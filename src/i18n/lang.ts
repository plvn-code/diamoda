/** Site languages: Ukrainian (default) and Polish (the shop is in Wrocław). The choice lives in a cookie. */
export type Lang = "uk" | "pl";
export const LANGS: Lang[] = ["uk", "pl"];
export const LANG_COOKIE = "dm_lang";
export const isLang = (v: unknown): v is Lang => v === "uk" || v === "pl";

/** Inline translation: tr("Новинки", "Nowości"). Keeps both texts side by side in the code. */
export type Tr = (uk: string, pl: string) => string;
export const makeTr =
  (lang: Lang): Tr =>
  (uk, pl) =>
    lang === "pl" ? pl : uk;

/** A [uk, pl] pair from the catalogue data. */
export type Pair = [string, string];
export const pick = (p: Pair, lang: Lang) => (lang === "pl" ? p[1] : p[0]);

export const locale = (lang: Lang) => (lang === "pl" ? "pl-PL" : "uk-UA");
