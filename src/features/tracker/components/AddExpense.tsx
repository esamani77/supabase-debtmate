"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useCreateExpense, useUpdateExpense, useCategories } from "../hooks";
import { CURRENCIES, CURRENCY_SYMBOLS } from "../types";
import type { Expense, Currency } from "../types";

export default function AddExpense({
  month,
  year,
  editExpense,
  onBack,
  onSaved,
}: {
  month: number;
  year: number;
  editExpense?: Expense;
  onBack: () => void;
  onSaved: () => void;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [title, setTitle] = useState(editExpense?.title ?? "");
  const [amount, setAmount] = useState(editExpense?.amount.toString() ?? "");
  const [currency, setCurrency] = useState<Currency>((editExpense?.currency as Currency) ?? "USD");
  const [categoryId, setCategoryId] = useState(editExpense?.categoryId ?? "");
  const [date, setDate] = useState(editExpense?.date ? editExpense.date.split("T")[0] : today);
  const [note, setNote] = useState(editExpense?.note ?? "");
  const [error, setError] = useState("");

  const { data: categories = [] } = useCategories();
  const createM = useCreateExpense(month, year);
  const updateM = useUpdateExpense(month, year);
  const isEditing = !!editExpense;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const num = parseFloat(amount);
    if (!title.trim()) { setError("Enter a title for this expense."); return; }
    if (!num || num <= 0) { setError("Enter a valid amount."); return; }
    if (!categoryId) { setError("Select a category."); return; }

    try {
      const body = {
        title: title.trim(),
        amount: num,
        currency,
        categoryId,
        date: new Date(date).toISOString(),
        note: note.trim() || undefined,
      };
      if (isEditing) {
        await updateM.mutateAsync({ id: editExpense.id, data: body });
      } else {
        await createM.mutateAsync(body);
      }
      onSaved();
    } catch {
      setError(`Failed to ${isEditing ? "update" : "create"} expense. Try again.`);
    }
  }

  const isPending = createM.isPending || updateM.isPending;
  const sym = CURRENCY_SYMBOLS[currency];

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 600, margin: "0 auto" }}>
      <button
        onClick={onBack}
        className="btn btn-ghost"
        style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 20 }}
      >
        <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
      </button>

      <div className="rise" style={{ marginBottom: 26 }}>
        <h1 className="display" style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
          {isEditing ? "Edit Expense" : "Add Expense"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Title</label>
          <input
            className="dm-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery run, Bus pass, Netflix"
            maxLength={80}
            autoFocus
          />
        </div>

        {/* Amount + Currency */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Amount</label>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span
                className="mono"
                style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)", fontSize: 15, fontWeight: 700 }}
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
              />
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  style={{
                    height: 38, padding: "0 12px", borderRadius: 999,
                    border: `1.5px solid ${currency === c ? "var(--charcoal)" : "var(--border-soft)"}`,
                    background: currency === c ? "var(--foreground)" : "var(--paper)",
                    color: currency === c ? "var(--paper)" : "var(--muted-foreground)",
                    fontWeight: 700, fontSize: 12, cursor: "pointer",
                    boxShadow: currency === c ? "var(--shadow-hard-sm)" : "none",
                    transition: "all .12s ease",
                  }}
                >
                  {CURRENCY_SYMBOLS[c]} {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Category</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 8 }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                style={{
                  padding: "10px 8px", borderRadius: 10, cursor: "pointer",
                  border: `1.5px solid ${categoryId === cat.id ? cat.color : "var(--border-soft)"}`,
                  background: categoryId === cat.id ? cat.color + "22" : "var(--paper)",
                  color: categoryId === cat.id ? cat.color : "var(--muted-foreground)",
                  boxShadow: categoryId === cat.id ? `0 0 0 1px ${cat.color}` : "none",
                  transition: "all .12s ease",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                }}
              >
                <span style={{ fontSize: 22 }}>{cat.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600, textAlign: "center", lineHeight: 1.2 }}>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, flex: 1, minWidth: 160 }}>
            <label className="label-xs">Date</label>
            <input
              className="dm-input"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, flex: 2, minWidth: 200 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <label className="label-xs">Note</label>
              <span className="badge" style={{ height: 20, fontSize: 10, padding: "0 7px" }}>optional</span>
            </div>
            <input
              className="dm-input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Any extra detail…"
              maxLength={120}
            />
          </div>
        </div>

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
            disabled={isPending}
          >
            {isPending ? "Saving…" : isEditing ? "Save Changes" : "Add Expense"}
          </button>
        </div>
      </form>
    </div>
  );
}
