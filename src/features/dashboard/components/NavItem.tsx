"use client";

import { Icons } from "@/components/ui/Icon";

type IconKey = keyof typeof Icons;

export default function NavItem({
  item,
  active,
  onClick,
}: {
  item: { key: string; label: string; icon: IconKey };
  active: boolean;
  onClick: () => void;
}) {
  const I = Icons[item.icon];
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 11,
        width: "100%",
        padding: "10px 12px",
        borderRadius: 10,
        textAlign: "left",
        fontSize: 14.5,
        fontWeight: active ? 700 : 600,
        border: active ? "1.5px solid var(--charcoal)" : "1.5px solid transparent",
        color: active ? "var(--foreground)" : "var(--muted-foreground)",
        background: active ? "var(--paper)" : "transparent",
        boxShadow: active ? "2px 2px 0 var(--charcoal)" : "none",
        transition: "background .12s ease, color .12s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        if (!active)
          (e.currentTarget as HTMLButtonElement).style.background =
            "color-mix(in srgb, var(--border-soft) 50%, transparent)";
      }}
      onMouseLeave={(e) => {
        if (!active)
          (e.currentTarget as HTMLButtonElement).style.background = "transparent";
      }}
    >
      <span style={{ color: active ? "var(--primary)" : "var(--muted-foreground)", display: "inline-flex" }}>
        <I size={19} />
      </span>
      {item.label}
    </button>
  );
}
