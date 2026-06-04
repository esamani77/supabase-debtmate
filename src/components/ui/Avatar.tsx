"use client";

type Tone = "primary" | "gold" | "accent" | "teal" | "muted";

const tones: Record<Tone, { bg: string; fg: string }> = {
  primary: { bg: "var(--primary-soft)", fg: "var(--primary)" },
  gold:    { bg: "var(--gold-soft)",    fg: "var(--gold)" },
  accent:  { bg: "var(--teal-soft)",    fg: "var(--teal)" },
  teal:    { bg: "var(--teal-soft)",    fg: "var(--teal)" },
  muted:   { bg: "var(--muted)",        fg: "var(--muted-foreground)" },
};

export default function Avatar({
  name,
  size = 28,
  tone = "primary",
}: {
  name: string;
  size?: number;
  tone?: Tone;
}) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const c = tones[tone] ?? tones.primary;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        flexShrink: 0,
        background: c.bg,
        color: c.fg,
        display: "grid",
        placeItems: "center",
        fontSize: size * 0.38,
        fontWeight: 700,
        letterSpacing: "0.01em",
        border: "1.5px solid var(--charcoal)",
      }}
    >
      {initials}
    </div>
  );
}
