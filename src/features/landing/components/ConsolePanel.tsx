"use client";

import { useInView } from "@/components/animations/Reveal";
import CountNum from "@/components/animations/CountNum";
import Sparkline from "./Sparkline";
import { Icons } from "@/components/ui/Icon";
import { GROWTH_DATA } from "../data";

export default function ConsolePanel() {
  const [ref, seen] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className="card card-pop" style={{ padding: 0, overflow: "hidden", position: "relative" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "12px 15px",
          borderBottom: "1.5px solid var(--border)",
          background: "var(--muted-2)",
        }}
      >
        {[["var(--primary)", ""],["var(--mustard)", ""],["var(--seafoam)", ""]].map(([bg], i) => (
          <span key={i} style={{ width: 10, height: 10, borderRadius: 99, background: bg, border: "1.5px solid var(--charcoal)" }} />
        ))}
        <span className="mono" style={{ marginLeft: 8, fontSize: 11, color: "var(--muted-foreground)" }}>
          admin.debtmate.app
        </span>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 14 }}>
          <div>
            <div className="label-xs" style={{ marginBottom: 6 }}>Transactions · 30d</div>
            <div className="mono" style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1 }}>
              <CountNum value={8492} />
            </div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12.5, fontWeight: 700, color: "var(--pos)", background: "var(--pos-soft)", padding: "4px 10px", borderRadius: 999, border: "1.5px solid var(--pos)" }}>
            <Icons.trendUp size={13} /> +11.6%
          </span>
        </div>
        <Sparkline data={GROWTH_DATA} active={seen} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 16 }}>
          {[["Users", 12847], ["Pairs", 3201], ["Splits", 1156]].map(([l, v], i) => (
            <div key={i} style={{ padding: "10px 12px", borderRadius: 10, background: "var(--paper)", border: "1.5px solid var(--border-soft)" }}>
              <div className="label-xs" style={{ fontSize: 9.5, marginBottom: 5 }}>{l}</div>
              <div className="mono" style={{ fontSize: 17, fontWeight: 700 }}><CountNum value={v as number} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
