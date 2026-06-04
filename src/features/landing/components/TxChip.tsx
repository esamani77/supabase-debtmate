"use client";

import { CSSProperties } from "react";
import { Icons } from "@/components/ui/Icon";

type Tone = "primary" | "gold" | "accent";

const tones: Record<Tone, [string, string]> = {
  primary: ["var(--primary-soft)", "var(--primary)"],
  gold:    ["var(--gold-soft)",    "var(--gold)"],
  accent:  ["var(--teal-soft)",    "var(--teal)"],
};

function fmt(amount: number, ccy: string) {
  if (ccy === "IRR") return amount.toLocaleString("en-US") + " ﷼";
  const s = ccy === "USD" ? "$" : ccy === "EUR" ? "€" : "";
  return s + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function TxChip({
  label,
  amount,
  ccy,
  tone,
  style,
  delay,
}: {
  label: string;
  amount: number;
  ccy: string;
  tone: Tone;
  style?: CSSProperties;
  delay?: string;
}) {
  const [bg, fg] = tones[tone];
  return (
    <div
      className="card card-pop floaty"
      style={{
        position: "absolute",
        padding: "9px 13px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        animationDelay: delay ?? "0s",
        ...style,
      }}
    >
      <span
        style={{
          width: 26,
          height: 26,
          borderRadius: 8,
          background: bg,
          color: fg,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icons.receipt size={14} />
      </span>
      <div style={{ lineHeight: 1.2 }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--muted-foreground)" }}>
          {label}
        </div>
        <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
          {fmt(amount, ccy)}
        </div>
      </div>
    </div>
  );
}
