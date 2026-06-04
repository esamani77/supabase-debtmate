"use client";

import Image from "next/image";

export default function Logo({
  size = 24,
  wordmark = true,
  sub = "Admin",
  color,
  mark = true,
}: {
  size?: number;
  wordmark?: boolean;
  sub?: string;
  color?: string;
  mark?: boolean;
}) {
  const fg = color ?? "var(--foreground)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      {mark && (
        <div
          style={{
            width: size * 1.5,
            height: size * 1.5,
            borderRadius: 999,
            flexShrink: 0,
            border: "2px solid var(--charcoal)",
            overflow: "hidden",
            background: "var(--teal)",
            boxShadow: "var(--shadow-hard-sm)",
          }}
        >
          <Image
            src="/debtmate-cat.png"
            alt="DebtMate"
            width={size * 1.5}
            height={size * 1.5}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      )}
      {wordmark && (
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            color: fg,
          }}
        >
          <span
            className="script"
            style={{
              fontSize: size * 1.08,
              letterSpacing: "0.005em",
              lineHeight: 1,
              color: color ?? "var(--primary)",
            }}
          >
            DebtMate
          </span>
          {sub && (
            <span
              className="label-xs"
              style={{
                fontSize: size * 0.4,
                letterSpacing: "0.16em",
                color: "var(--muted-foreground)",
              }}
            >
              {sub}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
