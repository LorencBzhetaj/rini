"use client";
import { useEffect } from "react";

let handled = false;
const withoutHash = () => window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);

// Phones reload a tab left in the background and put it back where it was, halfway down the page.
// A reload of the home page starts from the top; the back button and links to a section (/#contact) keep working.
export default function ScrollToTop() {
  useEffect(() => {
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    // The entry stays the same during in-app navigation, so it only counts on the page that was reloaded, once.
    if (entry?.type === "reload" && new URL(entry.name).pathname === window.location.pathname && !handled) {
      const top = () => window.scrollTo({ top: 0, behavior: "instant" });
      window.history.scrollRestoration = "manual";
      if (window.location.hash) withoutHash();
      top();
      // Safari restores the old position just after "load", so automatic restoration comes back only later.
      const settled = () => { window.setTimeout(() => { window.history.scrollRestoration = "auto"; }, 1000); };
      if (document.readyState === "complete") settled();
      else window.addEventListener("load", settled, { once: true });
    }
    handled = true;

    // A menu tap leaves "/#work" in the address: reopened later, the page would start from that section.
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!link) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { if (window.location.pathname === "/" && window.location.hash) withoutHash(); }, 1000);
    };
    document.addEventListener("click", onClick);
    return () => { window.clearTimeout(timer); document.removeEventListener("click", onClick); };
  }, []);

  return null;
}
