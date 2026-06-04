"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useCreateTransaction } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";

export default function AddTransaction({
  contactId,
  contactName,
  currency,
  onBack,
  onAdded,
}: {
  contactId: string;
  contactName: string;
  currency: string;
  onBack: () => void;
  onAdded: () => void;
}) {
  const [type, setType] = useState<"LOAN" | "DEBT">("LOAN");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const createM = useCreateTransaction();
  const sym = CURRENCY_SYMBOLS[currency as keyof typeof CURRENCY_SYMBOLS] ?? currency;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const num = parseFloat(amount);
    if (!num || num <= 0) { setError("Enter a valid amount."); return; }

    try {
      await createM.mutateAsync({
        contactId,
        amount: num,
        type,
        note: note.trim() || undefined,
      });
      onAdded();
    } catch {
      setError("Failed to create transaction. Try again.");
    }
  }

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 520, margin: "0 auto" }}>
      <button
        onClick={onBack}
        className="btn btn-ghost"
        style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 20 }}
      >
        <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
      </button>

      <div className="rise" style={{ marginBottom: 28 }}>
        <h1 className="display" style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
          Add Transaction
        </h1>
        <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
          with <strong>{contactName}</strong> · {sym} {currency}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Type selector */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Transaction type</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              {
                value: "LOAN" as const,
                label: "I lent",
                sub: `${contactName} owes you`,
                color: "var(--pos)",
                soft: "var(--pos-soft)",
              },
              {
                value: "DEBT" as const,
                label: "I borrowed",
                sub: `You owe ${contactName}`,
                color: "var(--neg)",
                soft: "var(--neg-soft)",
              },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setType(opt.value)}
                style={{
                  padding: "14px 16px", borderRadius: 12, cursor: "pointer",
                  border: `1.5px solid ${type === opt.value ? opt.color : "var(--border-soft)"}`,
                  background: type === opt.value ? opt.soft : "var(--paper)",
                  color: type === opt.value ? opt.color : "var(--muted-foreground)",
                  boxShadow: type === opt.value ? `0 0 0 1px ${opt.color}` : "none",
                  transition: "all .12s ease",
                  display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 3,
                  textAlign: "left",
                }}
              >
                <span style={{ fontWeight: 800, fontSize: 14.5 }}>{opt.label}</span>
                <span style={{ fontSize: 11.5 }}>{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Amount */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Amount ({currency})</label>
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
              style={{ paddingLeft: 30, fontSize: 18, fontWeight: 700 }}
              type="number"
              min="0.01"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              autoFocus
            />
          </div>
        </div>

        {/* Note */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <label className="label-xs">Note</label>
            <span className="badge" style={{ height: 20, fontSize: 10, padding: "0 7px" }}>optional</span>
          </div>
          <input
            className="dm-input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. dinner, rent, concert tickets"
            maxLength={120}
          />
        </div>

        {/* Preview */}
        {parseFloat(amount) > 0 && (
          <div
            className="card"
            style={{
              padding: "14px 16px",
              background: type === "LOAN" ? "var(--pos-soft)" : "var(--neg-soft)",
              borderColor: type === "LOAN" ? "var(--pos)" : "var(--neg)",
            }}
          >
            <span style={{ fontSize: 13, color: type === "LOAN" ? "var(--pos)" : "var(--neg)", fontWeight: 600 }}>
              {type === "LOAN"
                ? `${contactName} will owe you ${sym} ${parseFloat(amount).toLocaleString()}`
                : `You will owe ${contactName} ${sym} ${parseFloat(amount).toLocaleString()}`}
            </span>
          </div>
        )}

        {error && (
          <div className="card" style={{ padding: "12px 16px", background: "var(--neg-soft)", borderColor: "var(--neg)", color: "var(--neg)", fontSize: 13.5 }}>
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
            disabled={createM.isPending}
          >
            {createM.isPending ? "Saving…" : "Add Transaction"}
          </button>
        </div>
      </form>
    </div>
  );
}
