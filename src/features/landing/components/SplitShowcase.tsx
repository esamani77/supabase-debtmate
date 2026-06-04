"use client";

import { useInView } from "@/components/animations/Reveal";
import Avatar from "@/components/ui/Avatar";
import CountNum from "@/components/animations/CountNum";

const people = [
  { n: "Ali", fa: "علی", tone: "primary" as const, pct: 40 },
  { n: "Sara", fa: null, tone: "gold" as const, pct: 30 },
  { n: "Reza", fa: "رضا", tone: "accent" as const, pct: 30 },
];

const colors: Record<string, string> = {
  primary: "var(--primary)",
  gold: "var(--mustard)",
  accent: "var(--teal)",
};

export default function SplitShowcase() {
  const [ref, seen] = useInView({ threshold: 0.35 });
  const R = 64, C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 30, alignItems: "center" }}
      className="split-grid"
    >
      <div style={{ position: "relative", width: 200, height: 200, margin: "0 auto" }}>
        <svg viewBox="0 0 160 160" width="200" height="200" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="80" cy="80" r={R} fill="none" stroke="var(--muted)" strokeWidth="16" />
          {people.map((p, i) => {
            const dash = (p.pct / 100) * C;
            const seg = (
              <circle
                key={i}
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke={colors[p.tone]}
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${seen ? dash : 0} ${C}`}
                strokeDashoffset={-acc}
                style={{ transition: `stroke-dasharray 1s cubic-bezier(.3,.7,.2,1) ${i * 0.18}s` }}
              />
            );
            acc += dash + 4;
            return seg;
          })}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
          <div>
            <div className="label-xs" style={{ fontSize: 10 }}>Total bill</div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>
              <CountNum value={180} format={(n) => "$" + n} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {people.map((p, i) => (
          <div
            key={i}
            className="card"
            style={{
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              transform: seen ? "none" : "translateX(20px)",
              opacity: seen ? 1 : 0,
              transition: `all .6s cubic-bezier(.2,.7,.2,1) ${0.3 + i * 0.12}s`,
            }}
          >
            <Avatar name={p.n} size={36} tone={p.tone} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>
                {p.n}
                {p.fa && (
                  <span className="fa-text" style={{ color: "var(--muted-foreground)", marginLeft: 7, fontSize: ".9em" }}>
                    {p.fa}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--muted-foreground)" }}>{p.pct}% of the split</div>
            </div>
            <div className="mono" style={{ fontWeight: 700, fontSize: 16, color: colors[p.tone] }}>
              ${((180 * p.pct) / 100).toFixed(0)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
