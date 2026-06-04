"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useExpenses, useDeleteExpense, useCategories } from "../hooks";
import { CURRENCY_SYMBOLS, MONTH_NAMES } from "../types";
import type { Expense } from "../types";

function ExpenseRow({
  expense,
  onEdit,
  onDelete,
  deleting,
}: {
  expense: Expense;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  const [confirmDel, setConfirmDel] = useState(false);
  const sym = CURRENCY_SYMBOLS[expense.currency] ?? expense.currency;
  const date = new Date(expense.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "short",
  });

  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "12px 0",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      {/* Category icon */}
      <div
        style={{
          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
          background: expense.category.color + "22",
          border: `1.5px solid ${expense.category.color}44`,
          display: "grid", placeItems: "center",
          fontSize: 18,
        }}
      >
        {expense.category.icon}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>{expense.title}</span>
          <span
            style={{
              height: 20, padding: "0 7px", borderRadius: 999, fontSize: 10, fontWeight: 600,
              background: expense.category.color + "22",
              color: expense.category.color,
              display: "inline-flex", alignItems: "center",
            }}
          >
            {expense.category.name}
          </span>
        </div>
        {expense.note && (
          <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 1 }}>"{expense.note}"</div>
        )}
        <div className="mono" style={{ fontSize: 11, color: "var(--muted-foreground)", marginTop: 2 }}>{date}</div>
      </div>

      <span className="mono" style={{ fontSize: 15, fontWeight: 800, color: "var(--primary)", flexShrink: 0 }}>
        {sym} {expense.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
      </span>

      <div style={{ display: "flex", gap: 4 }}>
        <button
          onClick={onEdit}
          style={{
            width: 28, height: 28, border: "1.5px solid var(--border-soft)",
            background: "transparent", borderRadius: 6, color: "var(--muted-foreground)",
            display: "grid", placeItems: "center", cursor: "pointer",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--muted)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
          title="Edit"
        >
          <Icons.settings size={13} />
        </button>
        {!confirmDel ? (
          <button
            onClick={() => setConfirmDel(true)}
            style={{
              width: 28, height: 28, border: "1.5px solid var(--border-soft)",
              background: "transparent", borderRadius: 6, color: "var(--muted-foreground)",
              display: "grid", placeItems: "center", cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--neg-soft)";
              (e.currentTarget as HTMLElement).style.color = "var(--neg)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)";
            }}
            title="Delete"
          >
            <Icons.x size={13} />
          </button>
        ) : (
          <div style={{ display: "flex", gap: 4 }}>
            <button
              onClick={() => setConfirmDel(false)}
              style={{ height: 28, padding: "0 7px", borderRadius: 6, fontSize: 11, border: "1.5px solid var(--border-soft)", background: "transparent", cursor: "pointer", color: "var(--muted-foreground)" }}
            >
              No
            </button>
            <button
              onClick={onDelete}
              disabled={deleting}
              style={{ height: 28, padding: "0 8px", borderRadius: 6, fontSize: 11, fontWeight: 700, border: "1.5px solid var(--neg)", background: "var(--neg-soft)", color: "var(--neg)", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExpenseList({
  onAdd,
  onEdit,
  onStats,
}: {
  onAdd: () => void;
  onEdit: (expense: Expense) => void;
  onStats: () => void;
}) {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [selectedCat, setSelectedCat] = useState<string | undefined>(undefined);

  const { data: expenses = [], isLoading } = useExpenses(month, year, selectedCat);
  const { data: categories = [] } = useCategories();
  const deleteM = useDeleteExpense(month, year);

  function prevMonth() {
    if (month === 1) { setMonth(12); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  }
  function nextMonth() {
    if (month === 12) { setMonth(1); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  }

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const primaryCurrency = expenses[0]?.currency ?? "USD";
  const sym = CURRENCY_SYMBOLS[primaryCurrency] ?? primaryCurrency;

  // Group by day
  const grouped = expenses.reduce<Record<string, Expense[]>>((acc, e) => {
    const day = e.date.split("T")[0];
    if (!acc[day]) acc[day] = [];
    acc[day].push(e);
    return acc;
  }, {});
  const days = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div className="rise" style={{ marginBottom: 20, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="display" style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
            Expense Tracker
          </h1>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
            Track personal spending by category.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-ghost" style={{ height: 36, fontSize: 13, padding: "0 14px" }} onClick={onStats}>
            <Icons.trendUp size={15} /> Stats
          </button>
          <button className="btn btn-primary" style={{ height: 36, fontSize: 13 }} onClick={onAdd}>
            + Add Expense
          </button>
        </div>
      </div>

      {/* Month nav */}
      <div className="card" style={{ padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button
          onClick={prevMonth}
          style={{ width: 32, height: 32, border: "1.5px solid var(--border-soft)", background: "transparent", borderRadius: 8, cursor: "pointer", display: "grid", placeItems: "center", color: "var(--muted-foreground)" }}
        >
          <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} />
        </button>

        <div style={{ textAlign: "center" }}>
          <div className="display" style={{ fontSize: 17, fontWeight: 700 }}>
            {MONTH_NAMES[month - 1]} {year}
          </div>
          {!isLoading && expenses.length > 0 && (
            <div className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 1 }}>
              {sym} {total.toLocaleString(undefined, { maximumFractionDigits: 2 })} · {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
            </div>
          )}
        </div>

        <button
          onClick={nextMonth}
          style={{ width: 32, height: 32, border: "1.5px solid var(--border-soft)", background: "transparent", borderRadius: 8, cursor: "pointer", display: "grid", placeItems: "center", color: "var(--muted-foreground)" }}
        >
          <Icons.chevronRight size={14} />
        </button>
      </div>

      {/* Category filter pills */}
      {categories.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          <button
            onClick={() => setSelectedCat(undefined)}
            style={{
              height: 28, padding: "0 12px", borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: `1.5px solid ${!selectedCat ? "var(--charcoal)" : "var(--border-soft)"}`,
              background: !selectedCat ? "var(--foreground)" : "var(--paper)",
              color: !selectedCat ? "var(--paper)" : "var(--muted-foreground)",
              transition: "all .1s",
            }}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(selectedCat === cat.id ? undefined : cat.id)}
              style={{
                height: 28, padding: "0 11px", borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: "pointer",
                border: `1.5px solid ${selectedCat === cat.id ? cat.color : "var(--border-soft)"}`,
                background: selectedCat === cat.id ? cat.color + "22" : "var(--paper)",
                color: selectedCat === cat.id ? cat.color : "var(--muted-foreground)",
                display: "inline-flex", alignItems: "center", gap: 5, transition: "all .1s",
              }}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted-foreground)" }}>
          <div className="coinspin" style={{ fontSize: 28, marginBottom: 12 }}>◎</div>
          Loading…
        </div>
      )}

      {/* Empty */}
      {!isLoading && expenses.length === 0 && (
        <div className="card" style={{ padding: "48px 32px", textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🧾</div>
          <div className="display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>
            No expenses in {MONTH_NAMES[month - 1]}
          </div>
          <div style={{ fontSize: 13, color: "var(--muted-foreground)", marginBottom: 16 }}>
            Start tracking your spending for this month.
          </div>
          <button className="btn btn-primary" onClick={onAdd}>+ Add Expense</button>
        </div>
      )}

      {/* Grouped by day */}
      {days.length > 0 && (
        <div className="card" style={{ padding: "0 20px" }}>
          {days.map((day, di) => {
            const dayExpenses = grouped[day];
            const dayTotal = dayExpenses.reduce((s, e) => s + e.amount, 0);
            const dayLabel = new Date(day + "T12:00:00").toLocaleDateString("en-GB", {
              weekday: "short", day: "numeric", month: "long",
            });
            return (
              <div key={day}>
                <div
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "12px 0 6px",
                    borderTop: di > 0 ? "1.5px solid var(--border-soft)" : "none",
                    marginTop: di > 0 ? 4 : 0,
                  }}
                >
                  <span className="label-xs">{dayLabel}</span>
                  <span className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                    {sym} {dayTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                {dayExpenses.map((e) => (
                  <ExpenseRow
                    key={e.id}
                    expense={e}
                    onEdit={() => onEdit(e)}
                    onDelete={() => deleteM.mutate(e.id)}
                    deleting={deleteM.isPending && deleteM.variables === e.id}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
