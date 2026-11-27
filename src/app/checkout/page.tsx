import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";
import { getTr } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Оформлення замовлення", "Składanie zamówienia"), robots: { index: false } };
}

export default function CheckoutPage() {
  return <CheckoutForm />;
}
