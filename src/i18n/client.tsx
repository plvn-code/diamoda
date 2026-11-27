"use client";

import { createContext, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import { LANG_COOKIE, makeTr, pick, type Lang, type Pair, type Tr } from "./lang";

const Ctx = createContext<Lang>("uk");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export function useLang(): { lang: Lang; tr: Tr; pk: (p: Pair) => string; setLang: (l: Lang) => void } {
  const lang = useContext(Ctx);
  const router = useRouter();
  return useMemo(
    () => ({
      lang,
      tr: makeTr(lang),
      pk: (p: Pair) => pick(p, lang),
      setLang: (l: Lang) => {
        if (l === lang) return;
        document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
        document.documentElement.lang = l;
        router.refresh();
      },
    }),
    [lang, router],
  );
}
