"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Lang = "en" | "fa";
export type Theme = "light" | "dark";

interface AppContextType {
  lang: Lang;
  theme: Theme;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType>({
  lang: "en",
  theme: "light",
  setLang: () => {},
  toggleTheme: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.body.setAttribute("data-lang", l);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return (
    <AppContext.Provider value={{ lang, theme, setLang, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
