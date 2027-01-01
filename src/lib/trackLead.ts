import { OWN_DEVICE_COOKIE } from "./ownDevice";

export type LeadType = "whatsapp" | "phone" | "form_sent" | "form_failed";

// GA4 events. Clicks are only an intention to get in touch; generate_lead means Formspree confirmed the request.
const events: Partial<Record<LeadType, { name: string; method: string }>> = {
  phone: { name: "click_phone", method: "phone" },
  whatsapp: { name: "click_whatsapp", method: "whatsapp" },
  form_sent: { name: "generate_lead", method: "form" },
};

// Counts anonymously in our own counter (/api/lead) and in Google Analytics.
// Only fixed labels and the path are sent: never field values, numbers or link addresses.
export function trackLead(type: LeadType, placement: string) {
  if (document.cookie.includes(`${OWN_DEVICE_COOKIE}=1`)) return;
  const path = window.location.pathname;
  const body = JSON.stringify({ type, path });
  if (!navigator.sendBeacon?.("/api/lead", new Blob([body], { type: "application/json" }))) {
    fetch("/api/lead", { method: "POST", body, keepalive: true }).catch(() => {});
  }
  const event = events[type];
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  if (event) gtag?.("event", event.name, { contact_method: event.method, placement, page_path: path });
}
