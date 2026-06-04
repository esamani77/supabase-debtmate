"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { Icons } from "@/components/ui/Icon";
import { useTheme } from "@/providers/ThemeProvider";

export default function LandingNav({
  locale,
}: {
  locale: string;
}) {
  const t = useTranslations("nav");
  const ct = useTranslations("common");
  const { dark, toggleDark } = useTheme();
  const [solid, setSolid] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const el = document.querySelector(".landing-scroll") as HTMLElement | null;
    if (!el) return;
    const on = () => setSolid(el.scrollTop > 24);
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  function toggleLocale() {
    const next = locale === "en" ? "fa" : "en";
    router.push(`/${next}`);
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        borderBottom: solid ? "1.5px solid var(--border)" : "1.5px solid transparent",
        background: solid
          ? "color-mix(in srgb, var(--background) 85%, transparent)"
          : "transparent",
        backdropFilter: solid ? "saturate(150%) blur(10px)" : "none",
        WebkitBackdropFilter: solid ? "saturate(150%) blur(10px)" : "none",
        transition: "background .3s ease, border-color .3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "15px 32px",
          maxWidth: 1180,
          margin: "0 auto",
        }}
      >
        <Logo size={22} sub="" />
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <a className="nav-link landing-hide-sm" href="#features">{t("features")}</a>
          <a className="nav-link landing-hide-sm" href="#flow">{t("howItWorks")}</a>
          <button
            onClick={toggleLocale}
            aria-label={ct("toggleLang")}
            style={{
              border: "1.5px solid var(--border)",
              background: "var(--paper)",
              color: "var(--foreground)",
              width: 40,
              height: 40,
              borderRadius: 999,
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {locale === "en" ? "FA" : "EN"}
          </button>
          <button
            onClick={toggleDark}
            aria-label={ct("toggleDark")}
            style={{
              border: "1.5px solid var(--border)",
              background: "var(--paper)",
              color: "var(--foreground)",
              width: 40,
              height: 40,
              borderRadius: 999,
              display: "grid",
              placeItems: "center",
            }}
          >
            {dark ? <Icons.sun size={17} /> : <Icons.moon size={17} />}
          </button>
          <a href={`/${locale}/auth/login`} className="btn btn-primary">
            {t("signIn")} <Icons.arrowRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
