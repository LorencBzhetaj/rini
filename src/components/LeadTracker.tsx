"use client";
import { useEffect } from "react";
import { trackLead, type LeadType } from "@/lib/trackLead";

const REPEAT_MS = 10_000;

function typeOf(href: string): LeadType | null {
  if (/^tel:/i.test(href)) return "phone";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return "whatsapp";
  return null;
}

/** Mounted once in the root layout: covers every phone and WhatsApp link on the site, whatever the design. */
export default function LeadTracker() {
  useEffect(() => {
    const last = new Map<string, number>();
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      const type = link && typeOf(link.href);
      if (!type) return;
      // A double click counts once.
      const key = type + window.location.pathname;
      if (Date.now() - (last.get(key) ?? 0) < REPEAT_MS) return;
      last.set(key, Date.now());
      trackLead(type, link.dataset.placement ?? "other");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
