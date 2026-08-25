"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations, interpolate, Lang, TranslationKey } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "riasec-lang";

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang ?? "he");

  useEffect(() => {
    if (initialLang) return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "he" || stored === "ar") setLangState(stored);
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage לא זמין - לא קריטי
    }
  }

  function tr(key: TranslationKey, vars?: Record<string, string | number>): string {
    const template = translations[lang][key] ?? translations.he[key];
    return vars ? interpolate(template, vars) : template;
  }

  return <LanguageContext.Provider value={{ lang, setLang, tr }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
