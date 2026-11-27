import Link from "next/link";
import { Monogram } from "@/components/Brand";
import { getTr } from "@/i18n/server";

export default async function NotFound() {
  const { tr } = await getTr();
  return (
    <div className="nf wrap">
      <Monogram size={600} className="nf-mono" />
      <p className="eyebrow">404</p>
      <h1 className="display display-xl">{tr("Сторінку не знайдено", "Nie znaleziono strony")}</h1>
      <p className="muted">{tr("Можливо, модель уже розпродана або посилання змінилося.", "Być może model jest wyprzedany albo link się zmienił.")}</p>
      <Link href="/catalog" className="btn btn-pink">
        {tr("До каталогу", "Do katalogu")}
      </Link>
    </div>
  );
}
