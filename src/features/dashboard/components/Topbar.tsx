"use client";

import { Icons } from "@/components/ui/Icon";
import { useTheme } from "@/providers/ThemeProvider";
import { useTranslations } from "next-intl";

export default function Topbar({
  page,
  onMenu,
}: {
  page: string;
  onMenu: () => void;
}) {
  const { dark, toggleDark } = useTheme();
  const t = useTranslations("dashboard");
  const ct = useTranslations("common");

  function getTitle(pathname: string) {
    if (pathname.includes("/splits")) return t("splits");
    if (pathname.includes("/contacts")) return t("contacts");
    if (pathname.includes("/tracker")) return t("tracker");
    return t("overview");
  }

  const iconBtn: React.CSSProperties = {
    border: "1.5px solid var(--border)",
    background: "var(--paper)",
    color: "var(--foreground)",
    width: 38,
    height: 38,
    borderRadius: 999,
    display: "grid",
    placeItems: "center",
    position: "relative",
    cursor: "pointer",
  };

  return (
    <header
      style={{
        height: 64,
        flexShrink: 0,
        borderBottom: "1.5px solid var(--border)",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "0 24px",
        background: "var(--background)",
        position: "sticky",
        top: 0,
        zIndex: 8,
      }}
    >
      <button
        className="dm-mobile-only"
        onClick={onMenu}
        aria-label="Open menu"
        style={{ ...iconBtn, display: "none" }}
      >
        <Icons.menu size={18} />
      </button>

      <div style={{ minWidth: 0 }}>
        <div className="display" style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.01em" }}>
          {getTitle(page)}
        </div>
      </div>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 9 }}>
        <div style={{ position: "relative" }} className="dm-search">
          <span style={{ position: "absolute", left: 12, top: 11, color: "var(--muted-foreground)" }}>
            <Icons.search size={16} />
          </span>
          <input
            placeholder="Search…"
            className="dm-input"
            style={{ width: 210, height: 38, padding: "0 14px 0 34px", borderRadius: 999, fontSize: 13.5 }}
          />
        </div>
        <button aria-label="Notifications" style={iconBtn}>
          <Icons.bell size={17} />
          <span style={{ position: "absolute", top: 8, right: 9, width: 7, height: 7, borderRadius: 99, background: "var(--primary)", border: "1.5px solid var(--background)" }} />
        </button>
        <button onClick={toggleDark} aria-label={ct("toggleDark")} style={iconBtn}>
          {dark ? <Icons.sun size={17} /> : <Icons.moon size={17} />}
        </button>
      </div>
    </header>
  );
}
