"use client";
import Link from "next/link";
import { useLang } from "@/lib/LangContext";

export default function NotFoundText() {
  const { t } = useLang();
  return (
    <section className="wrap not-found">
      <h1>{t("Pagina non trovata", "Page not found")}</h1>
      <p className="lead">{t("L’indirizzo non è corretto o la pagina è stata spostata.", "The address is wrong or the page has moved.")}</p>
      <div className="actions">
        <Link className="button" href="/">{t("Torna alla home", "Back to the home page")}</Link>
        <Link className="link" href="/lavori">{t("Vedi i lavori", "See our work")}</Link>
      </div>
    </section>
  );
}
