"use client";
import Link from "next/link";
import { useLang } from "@/lib/LangContext";
import { PHONE, whatsappLink } from "@/lib/data";
import ContactBar from "./ContactBar";

const SERVICE_LINKS = [
  { href: "/controsoffitti-led", it: "Controsoffitti LED", en: "LED ceilings" },
  { href: "/pareti-attrezzate", it: "Pareti attrezzate", en: "Feature walls" },
  { href: "/frame-led-geometrici", it: "Frame LED geometrici", en: "Geometric LED frames" },
  { href: "/illuminazione-lineare", it: "Illuminazione lineare LED", en: "Linear LED lighting" },
  { href: "/cartongesso-residenziale", it: "Pareti in cartongesso", en: "Drywall partitions" },
  { href: "/lavori", it: "Lavori realizzati", en: "Completed projects" },
];
const PAGE_LINKS = [
  { href: "/#services", it: "Servizi", en: "Services" },
  { href: "/#why", it: "Chi siamo", en: "About us" },
  { href: "/#work", it: "Lavori", en: "Work" },
  { href: "/#contact", it: "Contatti", en: "Contact" },
];

export default function Footer() {
  const { lang, t } = useLang();
  return (
    <>
    <ContactBar />
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-columns">
          <div>
            <p className="brand-name">M.B Cartongesso</p>
            <p><a href={`tel:${PHONE.replace(/\s/g, "")}`} data-placement="footer">{PHONE}</a></p>
            <p><a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" data-placement="footer">WhatsApp</a></p>
          </div>
          <nav aria-label={t("Sezioni del sito", "Site sections")}>
            <ul>{PAGE_LINKS.map((link) => <li key={link.href}><Link href={link.href}>{t(link.it, link.en)}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t("Servizi in cartongesso", "Drywall services")}>
            <ul className="footer-services">{SERVICE_LINKS.map((link) => <li key={link.href}><Link href={link.href}>{t(link.it, link.en)}</Link></li>)}</ul>
          </nav>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} M.B Cartongesso. {t("Tutti i diritti riservati", "All rights reserved")}. Italia</p>
      </div>
    </footer>
    </>
  );
}
