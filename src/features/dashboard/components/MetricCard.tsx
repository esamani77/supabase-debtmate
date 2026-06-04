"use client";

import { Icons } from "@/components/ui/Icon";
import CountNum from "@/components/animations/CountNum";

const iconMap: Record<string, keyof typeof Icons> = {
  users: "users",
  rel: "splits",
  tx: "receipt",
  splits: "layers",
};

export default function MetricCard({
  m,
  i,
}: {
  m: { key: string; label: string; value: number; sub: string; delta: string };
  i: number;
}) {
  const tones = ["primary", "accent", "gold", "primary"] as const;
  const t = tones[i % 4];
  const dotc = { primary: "var(--primary)", accent: "var(--pos)", gold: "var(--gold)" }[t];
  const soft = { primary: "var(--primary-soft)", accent: "var(--pos-soft)", gold: "var(--gold-soft)" }[t];
  const I = Icons[iconMap[m.key] ?? "receipt"];

  return (
    <div
      className="metric-card card rise"
      style={{ padding: "18px 20px", animationDelay: i * 0.06 + "s", position: "relative", overflow: "hidden" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: soft, color: dotc, display: "grid", placeItems: "center" }}>
          <I size={17} />
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 700, color: "var(--pos)", background: "var(--pos-soft)", padding: "3px 8px", borderRadius: 999 }}>
          <Icons.trendUp size={12} /> {m.delta}
        </span>
      </div>
      <div className="mono" style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1 }}>
        <CountNum value={m.value} />
      </div>
      <div style={{ marginTop: 9 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.label}</div>
        <div style={{ fontSize: 12.5, color: "var(--muted-foreground)", marginTop: 1 }}>{m.sub}</div>
      </div>
    </div>
  );
}
