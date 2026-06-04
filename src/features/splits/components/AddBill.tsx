"use client";

import { useState, useEffect } from "react";
import { Icons } from "@/components/ui/Icon";
import { useSplitSession, useAddBill } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";
import type { SplitType } from "../types";

const SPLIT_TYPES: { value: SplitType; label: string; desc: string }[] = [
  { value: "EQUAL", label: "Equal", desc: "Split evenly" },
  { value: "CUSTOM", label: "Custom", desc: "Set each amount" },
  { value: "PERCENTAGE", label: "Percent", desc: "Set percentages" },
];

export default function AddBill({
  sessionId,
  onBack,
  onAdded,
}: {
  sessionId: string;
  onBack: () => void;
  onAdded: () => void;
}) {
  const { data: session } = useSplitSession(sessionId);
  const addM = useAddBill(sessionId);

  const [billName, setBillName] = useState("");
  const [amount, setAmount] = useState("");
  const [paidByIndex, setPaidByIndex] = useState(0);
  const [splitType, setSplitType] = useState<SplitType>("EQUAL");
  const [customShares, setCustomShares] = useState<string[]>([]);
  const [percentShares, setPercentShares] = useState<string[]>([]);
  const [error, setError] = useState("");

  const n = session?.participants.length ?? 0;

  useEffect(() => {
    if (n > 0) {
      setCustomShares(Array(n).fill(""));
      setPercentShares(Array(n).fill(""));
    }
  }, [n]);

  function setShare(i: number, val: string) {
    setCustomShares((s) => s.map((v, idx) => (idx === i ? val : v)));
  }

  function setPct(i: number, val: string) {
    setPercentShares((s) => s.map((v, idx) => (idx === i ? val : v)));
  }

  const totalNum = parseFloat(amount) || 0;
  const perPerson = n > 0 ? totalNum / n : 0;

  const sharesSum = customShares.reduce((a, v) => a + (parseFloat(v) || 0), 0);
  const sharesRemaining = Math.max(0, totalNum - sharesSum);
  const pctSum = percentShares.reduce((a, v) => a + (parseFloat(v) || 0), 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!billName.trim()) { setError("Enter a bill name."); return; }
    if (totalNum <= 0) { setError("Enter a valid amount greater than 0."); return; }
    if (!session) return;

    let shares: number[] = [];

    if (splitType === "EQUAL") {
      shares = Array(n).fill(parseFloat((totalNum / n).toFixed(4)));
    } else if (splitType === "CUSTOM") {
      shares = customShares.map((v) => parseFloat(v) || 0);
      const diff = Math.abs(shares.reduce((a, b) => a + b, 0) - totalNum);
      if (diff > 0.01) {
        setError(`Custom amounts must sum to ${totalNum}. Currently: ${sharesSum.toFixed(2)}`);
        return;
      }
    } else {
      shares = percentShares.map((v) => parseFloat(v) || 0);
      const diff = Math.abs(pctSum - 100);
      if (diff > 0.01) {
        setError(`Percentages must sum to 100%. Currently: ${pctSum.toFixed(1)}%`);
        return;
      }
    }

    try {
      await addM.mutateAsync({ name: billName.trim(), totalAmount: totalNum, paidByIndex, splitType, shares });
      onAdded();
    } catch {
      setError("Failed to add bill. Try again.");
    }
  }

  if (!session) {
    return (
      <div style={{ padding: "48px", textAlign: "center", color: "var(--muted-foreground)" }}>
        <div className="coinspin" style={{ fontSize: 28 }}>◎</div>
      </div>
    );
  }

  const sym = CURRENCY_SYMBOLS[session.currency] ?? session.currency;

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 640, margin: "0 auto" }}>
      <button
        onClick={onBack}
        className="btn btn-ghost"
        style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 20 }}
      >
        <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
      </button>

      <div className="rise" style={{ marginBottom: 28 }}>
        <h1
          className="display"
          style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}
        >
          Add Bill
        </h1>
        <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
          {session.name ?? "Split session"} · {sym} {session.currency}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Bill name */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">What was the expense?</label>
          <input
            className="dm-input"
            value={billName}
            onChange={(e) => setBillName(e.target.value)}
            placeholder="e.g. Hotel, Dinner, Taxi"
            maxLength={60}
            autoFocus
          />
        </div>

        {/* Amount */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Total amount ({sym})</label>
          <div style={{ position: "relative" }}>
            <span
              className="mono"
              style={{
                position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                color: "var(--muted-foreground)", fontSize: 15, fontWeight: 700,
              }}
            >
              {sym}
            </span>
            <input
              className="dm-input"
              style={{ paddingLeft: 30 }}
              type="number"
              min="0.01"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Who paid */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Who paid?</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {session.participants.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPaidByIndex(i)}
                style={{
                  height: 36, padding: "0 14px", borderRadius: 999,
                  border: `1.5px solid ${paidByIndex === i ? "var(--charcoal)" : "var(--border-soft)"}`,
                  background: paidByIndex === i ? "var(--foreground)" : "var(--paper)",
                  color: paidByIndex === i ? "var(--paper)" : "var(--muted-foreground)",
                  fontWeight: 600, fontSize: 13, cursor: "pointer",
                  boxShadow: paidByIndex === i ? "var(--shadow-hard-sm)" : "none",
                  transition: "all .12s ease",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Split type */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">How to split?</label>
          <div style={{ display: "flex", gap: 8 }}>
            {SPLIT_TYPES.map(({ value, label, desc }) => (
              <button
                key={value}
                type="button"
                onClick={() => setSplitType(value)}
                style={{
                  flex: 1, padding: "10px 12px", borderRadius: 10, cursor: "pointer",
                  border: `1.5px solid ${splitType === value ? "var(--charcoal)" : "var(--border-soft)"}`,
                  background: splitType === value ? "var(--foreground)" : "var(--paper)",
                  color: splitType === value ? "var(--paper)" : "var(--muted-foreground)",
                  boxShadow: splitType === value ? "var(--shadow-hard-sm)" : "none",
                  transition: "all .12s ease",
                  display: "flex", flexDirection: "column", gap: 2, alignItems: "flex-start",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 13 }}>{label}</span>
                <span style={{ fontSize: 11, opacity: 0.75 }}>{desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Shares breakdown */}
        {totalNum > 0 && (
          <div
            className="card"
            style={{ padding: "14px 16px", background: "var(--muted-2)" }}
          >
            <div className="label-xs" style={{ marginBottom: 10 }}>
              {splitType === "EQUAL" ? "Each person pays" : splitType === "CUSTOM" ? "Custom amounts" : "Percentages"}
            </div>

            {splitType === "EQUAL" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {session.participants.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      fontSize: 13,
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{p}</span>
                    <span className="mono" style={{ fontWeight: 700, color: "var(--primary)" }}>
                      {sym} {perPerson.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {splitType === "CUSTOM" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {session.participants.map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, width: 90, flexShrink: 0 }}>{p}</span>
                    <div style={{ position: "relative", flex: 1 }}>
                      <span
                        className="mono"
                        style={{
                          position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)",
                          color: "var(--muted-foreground)", fontSize: 13,
                        }}
                      >
                        {sym}
                      </span>
                      <input
                        className="dm-input"
                        style={{ paddingLeft: 26, height: 38 }}
                        type="number"
                        min="0"
                        step="any"
                        value={customShares[i] ?? ""}
                        onChange={(e) => setShare(i, e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex", justifyContent: "space-between", paddingTop: 4,
                    fontSize: 12, color: sharesRemaining > 0.01 ? "var(--neg)" : "var(--pos)",
                    fontWeight: 600,
                  }}
                >
                  <span>Remaining</span>
                  <span className="mono">
                    {sym} {sharesRemaining.toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {splitType === "PERCENTAGE" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {session.participants.map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, width: 90, flexShrink: 0 }}>{p}</span>
                    <div style={{ position: "relative", flex: 1 }}>
                      <input
                        className="dm-input"
                        style={{ paddingRight: 28, height: 38 }}
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        value={percentShares[i] ?? ""}
                        onChange={(e) => setPct(i, e.target.value)}
                        placeholder="0"
                      />
                      <span
                        style={{
                          position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                          color: "var(--muted-foreground)", fontSize: 13,
                        }}
                      >
                        %
                      </span>
                    </div>
                    {parseFloat(percentShares[i] ?? "0") > 0 && (
                      <span className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)", width: 70, textAlign: "right" }}>
                        {sym} {((parseFloat(percentShares[i] ?? "0") / 100) * totalNum).toFixed(2)}
                      </span>
                    )}
                  </div>
                ))}
                <div
                  style={{
                    display: "flex", justifyContent: "space-between", paddingTop: 4,
                    fontSize: 12, color: Math.abs(pctSum - 100) < 0.01 ? "var(--pos)" : "var(--neg)",
                    fontWeight: 600,
                  }}
                >
                  <span>Total</span>
                  <span className="mono">{pctSum.toFixed(1)}%</span>
                </div>
              </div>
            )}
          </div>
        )}

        {error && (
          <div
            className="card"
            style={{ padding: "12px 16px", background: "var(--neg-soft)", borderColor: "var(--neg)", color: "var(--neg)", fontSize: 13.5 }}
          >
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="btn btn-ghost" onClick={onBack} style={{ height: 44 }}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ flex: 1, height: 44 }}
            disabled={addM.isPending}
          >
            {addM.isPending ? "Adding…" : "Add Bill"}
          </button>
        </div>
      </form>
    </div>
  );
}
