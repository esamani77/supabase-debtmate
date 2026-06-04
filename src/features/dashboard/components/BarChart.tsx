"use client";

import { useInView } from "@/components/animations/Reveal";
import CountNum from "@/components/animations/CountNum";

const colors: Record<string, string> = {
  IRR: "var(--primary)",
  USD: "var(--pos)",
  EUR: "var(--gold)",
};

export default function BarChart({
  data,
}: {
  data: { ccy: string; count: number }[];
}) {
  const [ref, seen] = useInView({ threshold: 0.4 });
  const max = Math.max(...data.map((d) => d.count));

  return (
    <div ref={ref as React.Ref<HTMLDivElement>} style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 4 }}>
      {data.map((d, i) => (
        <div key={d.ccy}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <span style={{ fontSize: 13.5, fontWeight: 650 }}>{d.ccy}</span>
            <span className="mono" style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
              <CountNum value={d.count} />
            </span>
          </div>
          <div style={{ height: 11, borderRadius: 99, background: "var(--muted)", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: seen ? (d.count / max) * 100 + "%" : "0%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${colors[d.ccy]}, color-mix(in srgb, ${colors[d.ccy]} 70%, #fff))`,
                transition: `width 1.1s cubic-bezier(.3,.7,.2,1) ${i * 0.12 + 0.2}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
