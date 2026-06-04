"use client";

import { ReactNode, CSSProperties } from "react";

export default function PanelCard({
  title,
  sub,
  children,
  right,
  style,
  delay = 0,
}: {
  title: string;
  sub?: string;
  children: ReactNode;
  right?: ReactNode;
  style?: CSSProperties;
  delay?: number;
}) {
  return (
    <div
      className="card rise"
      style={{ padding: 0, display: "flex", flexDirection: "column", animationDelay: delay + "s", ...style }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px 14px", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div className="display" style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.2, whiteSpace: "nowrap" }}>
            {title}
          </div>
          {sub && <div style={{ fontSize: 12.5, color: "var(--muted-foreground)", marginTop: 3 }}>{sub}</div>}
        </div>
        {right}
      </div>
      <div style={{ padding: "0 20px 20px", flex: 1 }}>{children}</div>
    </div>
  );
}
