"use client";

import { fmt } from "../data";

const items = [
  ["Ali Rezaei", "→", "Sara Müller", 45, "USD"],
  ["Mohammad H.", "→", "Reza Karimi", 1200000, "IRR"],
  ["Emma J.", "→", "James Park", 18.5, "EUR"],
  ["Fatemeh S.", "→", "Niloofar A.", 850000, "IRR"],
  ["James Park", "→", "Emma J.", 120, "USD"],
  ["Reza Karimi", "→", "Mohammad H.", 32, "EUR"],
] as const;

const row = [...items, ...items];

export default function MarqueeSection() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        borderTop: "1.5px solid var(--border)",
        borderBottom: "1.5px solid var(--border)",
        padding: "13px 0",
        background: "var(--teal)",
      }}
    >
      <div className="marquee">
        <div className="marquee__track">
          {row.map((it, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                height: 30,
                padding: "0 14px",
                borderRadius: 999,
                background: "rgba(244,233,211,0.08)",
                border: "1.5px solid rgba(244,233,211,0.25)",
                fontSize: 12.5,
                color: "#f4e9d3",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ fontWeight: 700 }}>{it[0]}</span>
              <span style={{ opacity: 0.7 }}>{it[1]}</span>
              <span style={{ fontWeight: 700 }}>{it[2]}</span>
              <span className="mono" style={{ color: "var(--mustard)", fontWeight: 700 }}>
                {fmt(it[3] as number, it[4] as string)}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
