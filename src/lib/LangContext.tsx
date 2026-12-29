"use client";
import { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";
import type { Lang } from "@/lib/data";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (it: string, en: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "it",
  setLang: () => {},
  t: (it) => it,
});

// The choice is remembered on the visitor's own device. The server always renders Italian.
const KEY = "lang";
let chosen: Lang | null = null;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
function readLang(): Lang {
  if (!chosen) {
    try { chosen = localStorage.getItem(KEY) === "en" ? "en" : "it"; } catch { chosen = "it"; }
  }
  return chosen;
}
function setLang(lang: Lang) {
  chosen = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* storage blocked: valid until the page is closed */ }
  listeners.forEach((listener) => listener());
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "it" as Lang);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const t = (it: string, en: string) => (lang === "it" ? it : en);
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
