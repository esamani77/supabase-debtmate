"use client";

import { Icons } from "@/components/ui/Icon";

type Tone = "primary" | "gold" | "accent";
type IconKey = keyof typeof Icons;

const tones: Record<Tone, [string, string]> = {
  primary: ["var(--primary-soft)", "var(--primary)"],
  gold:    ["var(--gold-soft)",    "var(--gold)"],
  accent:  ["var(--teal-soft)",    "var(--teal)"],
};

export default function FeatureCard({
  icon,
  title,
  body,
  tone,
  points,
}: {
  icon: IconKey;
  title: string;
  body: string;
  tone: Tone;
  points: string[];
}) {
  const I = Icons[icon];
  const [bg, fg] = tones[tone];
  return (
    <div
      className="feat-card card card-pop"
      style={{ padding: 26, position: "relative", overflow: "hidden", height: "100%" }}
    >
      <div
        className="feat-icon"
        style={{
          width: 50,
          height: 50,
          borderRadius: 14,
          background: bg,
          color: fg,
          display: "grid",
          placeItems: "center",
          marginBottom: 18,
          border: "1.5px solid var(--charcoal)",
        }}
      >
        <I size={24} />
      </div>
      <div className="display" style={{ fontWeight: 600, fontSize: 23, marginBottom: 8, letterSpacing: "-0.01em" }}>
        {title}
      </div>
      <div style={{ color: "var(--muted-foreground)", fontSize: 14.5, lineHeight: 1.6, marginBottom: 16 }}>
        {body}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5 }}>
            <span
              style={{
                width: 19,
                height: 19,
                borderRadius: 999,
                background: bg,
                color: fg,
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                border: "1.5px solid var(--charcoal)",
              }}
            >
              <Icons.check size={11} />
            </span>
            <span style={{ color: "var(--foreground)" }}>{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
