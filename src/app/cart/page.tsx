import type { Metadata } from "next";
import { CartView } from "./CartView";
import { getTr } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Кошик", "Koszyk") };
}

export default function CartPage() {
  return <CartView />;
}
