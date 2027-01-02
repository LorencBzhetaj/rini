"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/LangContext";
import { SERVICE_LINKS } from "@/lib/serviceLinks";

/** Desktop "Servizi" menu. The links are always in the HTML, so search engines can follow them. */
export default function ServicesMenu() {
  const { t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="services-menu" ref={root}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="services-menu-list" onClick={() => setOpen(!open)}>{t("Servizi", "Services")}</button>
      <ul id="services-menu-list" hidden={!open}>
        {SERVICE_LINKS.map((link) => (
          <li key={link.href}><Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{t(link.it, link.en)}</Link></li>
        ))}
      </ul>
    </div>
  );
}
