"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/LangContext";
import { PHONE } from "@/lib/data";
import { SERVICE_LINKS } from "@/lib/serviceLinks";
import Icon from "./Icon";
import QuoteLink from "./QuoteLink";
import ServicesMenu from "./ServicesMenu";

const work = { href: "/lavori", it: "Lavori", en: "Our work" };
const links = [
  { href: "/#why", it: "Chi siamo", en: "About us" },
  { href: "/#contact", it: "Contatti", en: "Contact" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const menu = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => menu.current?.close();
  return <>
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="brand" href="/#home" aria-label="M.B Cartongesso, home">
          <span className="brand-logo"><Image src="/images/logo-transparent.png" alt="" width={1439} height={1093} sizes="72px" loading="eager" /></span>
          <span className="brand-name">M.B Cartongesso</span>
        </Link>
        <nav className="site-nav" aria-label={t("Navigazione principale", "Main navigation")}>
          <Link href={work.href}>{t(work.it, work.en)}</Link>
          <ServicesMenu />
          {links.map((link) => <Link href={link.href} key={link.href}>{t(link.it, link.en)}</Link>)}
        </nav>
        <div className="site-controls">
          <div className="languages" role="group" aria-label={t("Lingua", "Language")}>
            {(["it", "en"] as const).map((language) => (
              <button type="button" key={language} onClick={() => setLang(language)} aria-pressed={lang === language} lang={language} aria-label={language === "it" ? "Italiano" : "English"}>{language.toUpperCase()}</button>
            ))}
          </div>
          <QuoteLink placement="header" className="button header-quote" />
          <button ref={toggle} type="button" className="icon-button menu-toggle" aria-label={t("Apri il menu", "Open menu")} aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Icon name="menu" /></button>
        </div>
      </div>
    </header>
    <dialog ref={menu} className="mobile-menu" aria-label={t("Menu di navigazione", "Navigation menu")} onClose={() => toggle.current?.focus({ preventScroll: true })} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="mobile-menu-inner">
        <div className="mobile-menu-top">
          <span className="brand-name">M.B Cartongesso</span>
          <button type="button" className="icon-button" onClick={close} aria-label={t("Chiudi il menu", "Close menu")}><Icon name="close" /></button>
        </div>
        <nav aria-label={t("Navigazione principale", "Main navigation")}>
          <Link href={work.href} onClick={close}>{t(work.it, work.en)}</Link>
          <details className="mobile-services">
            <summary>{t("Servizi", "Services")}</summary>
            <ul>{SERVICE_LINKS.map((link) => <li key={link.href}><Link href={link.href} onClick={close}>{t(link.it, link.en)}</Link></li>)}</ul>
          </details>
          {links.map((link) => <Link href={link.href} onClick={close} key={link.href}>{t(link.it, link.en)}</Link>)}
        </nav>
        <QuoteLink placement="menu" onClick={close} />
        <a className="button button-secondary" href={`tel:${PHONE.replace(/\s/g, "")}`} data-placement="menu">{t("Chiama", "Call")} {PHONE}</a>
      </div>
    </dialog>
  </>;
}
