import {createContext, useCallback, useContext, useEffect, useState, type ReactNode} from "react";

export type Lang = "ne" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ne",
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "natds-lang";

/** Reads persisted language after mount so SSR/prerender hydration stays exact. */
export function LanguageProvider({children, initialLang = "ne"}: {children: ReactNode; initialLang?: Lang}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("lang");
      if (q === "en" || q === "ne") {
        setLangState(q);
        document.documentElement.lang = q;
        document.documentElement.dataset.lang = q;
        window.localStorage.setItem(STORAGE_KEY, q);
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ne") {
        setLangState(saved);
        document.documentElement.lang = saved;
        document.documentElement.dataset.lang = saved;
      } else {
        document.documentElement.lang = "ne";
        document.documentElement.dataset.lang = "ne";
      }
    } catch {
      document.documentElement.lang = "ne";
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
      document.documentElement.dataset.lang = next;
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "ne" ? "en" : "ne");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={{lang, setLang, toggleLang}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Pick localized string from Nepali/English pair. */
export function pick<T>(lang: Lang, ne: T, en: T): T {
  return lang === "ne" ? ne : en;
}
