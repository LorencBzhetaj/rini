export type LeadType = "whatsapp" | "phone" | "form_sent" | "form_failed";

// Counts anonymously in our own counter (/api/lead) and in Google Analytics.
export function trackLead(type: LeadType) {
  const body = JSON.stringify({ type, path: window.location.pathname });
  if (!navigator.sendBeacon?.("/api/lead", new Blob([body], { type: "application/json" }))) {
    fetch("/api/lead", { method: "POST", body, keepalive: true }).catch(() => {});
  }
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  if (type !== "form_failed") gtag?.("event", "generate_lead", { method: type });
}
