import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { LangProvider } from "@/i18n/client";
import { getTr } from "@/i18n/server";
import "./globals.css";

// onebyone.ua typography: a clean geometric grotesk (TT Norms Pro there; Manrope covers Cyrillic + Polish).
const sans = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["200", "300", "400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { lang, tr } = await getTr();
  const description = tr(
    "DIAMODA — трендовий жіночий одяг на кожен день. Магазин у Вроцлаві: відправка в день оплати по Польщі та Європі, самовивіз.",
    "DIAMODA — modne ubrania damskie na co dzień. Sklep we Wrocławiu: wysyłka w dniu opłaty w Polsce i Europie, odbiór osobisty.",
  );
  return {
    metadataBase: new URL(site.url),
    title: { default: tr("DIAMODA — жіночий одяг · Вроцлав", "DIAMODA — odzież damska · Wrocław"), template: "%s — DIAMODA" },
    description,
    openGraph: { title: "DIAMODA", description, locale: lang === "pl" ? "pl_PL" : "uk_UA", type: "website" },
    robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#0b090a", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, tr } = await getTr();
  return (
    <html lang={lang} className={sans.variable}>
      <body>
        <LangProvider lang={lang}>
          <StoreProvider>
            <a href="#main" className="skip">
              {tr("До змісту", "Przejdź do treści")}
            </a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <BagDrawer />
            <Suspense>
              <Reveal />
            </Suspense>
          </StoreProvider>
        </LangProvider>
      </body>
    </html>
  );
}
