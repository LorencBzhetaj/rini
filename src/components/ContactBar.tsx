"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/LangContext";
import { PHONE } from "@/lib/data";
import QuoteLink from "./QuoteLink";

/** Phones only: WhatsApp and call within reach, except while the page already shows them (or the form). */
export default function ContactBar() {
  const { t } = useLang();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setShown(visible.size === 0);
    });
    document.querySelectorAll('main a.button[href*="wa.me"], #contact, .site-footer').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="contact-bar" data-shown={shown}>
      <QuoteLink placement="bar" />
      <a className="button button-secondary" href={`tel:${PHONE.replace(/\s/g, "")}`} data-placement="bar">{t("Chiama", "Call")}</a>
    </div>
  );
}
