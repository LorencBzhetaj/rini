"use client";
import { useEffect } from "react";

type LeadType = "whatsapp" | "phone";
const REPEAT_MS = 10_000;

function typeOf(href: string): LeadType | null {
  if (/^tel:/i.test(href)) return "phone";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return "whatsapp";
  return null;
}

// Counts anonymously in our own counter (/api/lead) and in Google Analytics.
function trackLead(type: LeadType) {
  const body = JSON.stringify({ type, path: window.location.pathname });
  if (!navigator.sendBeacon?.("/api/lead", new Blob([body], { type: "application/json" }))) {
    fetch("/api/lead", { method: "POST", body, keepalive: true }).catch(() => {});
  }
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  gtag?.("event", "generate_lead", { method: type });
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
      trackLead(type);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
