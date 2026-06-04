"use client";

import { Icons } from "@/components/ui/Icon";
import { useExpenseStats } from "../hooks";
import { CURRENCY_SYMBOLS, MONTH_NAMES } from "../types";

function DonutChart({ data }: { data: Array<{ color: string; pct: number; name: string }> }) {
  const r = 52;
  const cx = 64;
  const cy = 64;
  const circumference = 2 * Math.PI * r;

  let offset = 0;
  const slices = data.map((d) => {
    const dash = d.pct * circumference;
    const gap = circumference - dash;
    const dashOffset = circumference * (1 - offset);
    offset += d.pct;
    return { ...d, dash, gap, dashOffset };
  });

  return (
    <svg width={128} height={128} viewBox="0 0 128 128" style={{ transform: "rotate(-90deg)" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--muted)" strokeWidth={18} />
      {slices.map((s, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={s.color}
          strokeWidth={18}
          strokeDasharray={`${s.dash} ${s.gap}`}
          strokeDashoffset={s.dashOffset}
          strokeLinecap="butt"
        />
      ))}
    </svg>
  );
}

function MonthlyBar({
  totals,
  currentMonth,
  currentYear,
}: {
  totals: Array<{ year: number; month: number; total: number }>;
  currentMonth: number;
  currentYear: number;
}) {
  const max = Math.max(...totals.map((t) => t.total), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 72 }}>
      {totals.map((t) => {
        const pct = t.total / max;
        const isCurrent = t.month === currentMonth && t.year === currentYear;
        return (
          <div
            key={`${t.year}-${t.month}`}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}
          >
            <div
              style={{
                width: "100%", borderRadius: "4px 4px 0 0",
                height: `${Math.max(4, pct * 64)}px`,
                background: isCurrent ? "var(--primary)" : "var(--muted)",
                border: isCurrent ? "1.5px solid var(--charcoal)" : "1.5px solid var(--border-soft)",
                transition: "height .4s cubic-bezier(.2,.7,.2,1)",
              }}
            />
            <span
              style={{
                fontSize: 9, fontWeight: 600,
                color: isCurrent ? "var(--primary)" : "var(--muted-foreground)",
              }}
            >
              {MONTH_NAMES[t.month - 1]?.slice(0, 3)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function ExpenseStats({
  month,
  year,
  currency,
  onBack,
}: {
  month: number;
  year: number;
  currency: string;
  onBack: () => void;
}) {
  const { data: stats, isLoading } = useExpenseStats(month, year);
  const sym = CURRENCY_SYMBOLS[currency as keyof typeof CURRENCY_SYMBOLS] ?? currency;

  const donutData =
    stats && stats.grandTotal > 0
      ? stats.totalByCategory.map((c) => ({
          name: c.category.name,
          color: c.category.color,
          pct: c.amount / stats.grandTotal,
          amount: c.amount,
          icon: c.category.icon,
        }))
      : [];

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 860, margin: "0 auto" }}>
      <button
        onClick={onBack}
        className="btn btn-ghost"
        style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 20 }}
      >
        <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
      </button>

      <div className="rise" style={{ marginBottom: 24 }}>
        <h1 className="display" style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
          {MONTH_NAMES[month - 1]} {year} — Stats
        </h1>
        {stats && (
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
            Total spending:{" "}
            <strong style={{ color: "var(--primary)" }}>
              {sym} {stats.grandTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </strong>
          </div>
        )}
      </div>

      {isLoading && (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted-foreground)" }}>
          <div className="coinspin" style={{ fontSize: 28 }}>◎</div>
        </div>
      )}

      {stats && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Donut + category list */}
          <div className="card card-pop" style={{ padding: "18px 20px" }}>
            <div className="label-xs" style={{ marginBottom: 16 }}>By Category</div>

            {donutData.length === 0 ? (
              <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted-foreground)", fontSize: 13 }}>
                No expenses this month.
              </div>
            ) : (
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0 }}>
                  <DonutChart data={donutData} />
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  {donutData.map((d) => (
                    <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 16, flexShrink: 0 }}>{d.icon}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{d.name}</span>
                          <span className="mono" style={{ fontSize: 11, color: "var(--muted-foreground)" }}>
                            {(d.pct * 100).toFixed(0)}%
                          </span>
                        </div>
                        <div style={{ height: 5, borderRadius: 999, background: "var(--muted)", overflow: "hidden" }}>
                          <div
                            style={{
                              height: "100%", borderRadius: 999,
                              width: `${(d.pct * 100).toFixed(1)}%`,
                              background: d.color,
                              transition: "width .5s cubic-bezier(.2,.7,.2,1)",
                            }}
                          />
                        </div>
                      </div>
                      <span className="mono" style={{ fontSize: 12, fontWeight: 700, flexShrink: 0, color: d.color }}>
                        {sym}{d.amount.toFixed(0)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Monthly trend */}
          <div className="card card-pop" style={{ padding: "18px 20px" }}>
            <div className="label-xs" style={{ marginBottom: 16 }}>6-Month Trend</div>
            {stats.monthlyTotals.length > 0 ? (
              <>
                <MonthlyBar
                  totals={stats.monthlyTotals}
                  currentMonth={month}
                  currentYear={year}
                />
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                  {[...stats.monthlyTotals].reverse().slice(0, 4).map((t) => (
                    <div
                      key={`${t.year}-${t.month}`}
                      style={{
                        display: "flex", justifyContent: "space-between",
                        fontSize: 12.5,
                        color: t.month === month && t.year === year ? "var(--foreground)" : "var(--muted-foreground)",
                        fontWeight: t.month === month && t.year === year ? 700 : 400,
                      }}
                    >
                      <span>{MONTH_NAMES[t.month - 1]} {t.year}</span>
                      <span className="mono">{sym} {t.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted-foreground)", fontSize: 13 }}>
                No trend data yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
