"use client";

import { useState } from "react";
import ExpenseList from "./ExpenseList";
import AddExpense from "./AddExpense";
import ExpenseStats from "./ExpenseStats";
import type { Expense } from "../types";

type TrackerView =
  | { kind: "list" }
  | { kind: "stats"; month: number; year: number }
  | { kind: "add" }
  | { kind: "edit"; expense: Expense };

export default function TrackerPage() {
  const now = new Date();
  const [view, setView] = useState<TrackerView>({ kind: "list" });
  const [month] = useState(now.getMonth() + 1);
  const [year] = useState(now.getFullYear());

  if (view.kind === "add") {
    return (
      <AddExpense
        month={month}
        year={year}
        onBack={() => setView({ kind: "list" })}
        onSaved={() => setView({ kind: "list" })}
      />
    );
  }

  if (view.kind === "edit") {
    return (
      <AddExpense
        month={month}
        year={year}
        editExpense={view.expense}
        onBack={() => setView({ kind: "list" })}
        onSaved={() => setView({ kind: "list" })}
      />
    );
  }

  if (view.kind === "stats") {
    return (
      <ExpenseStats
        month={view.month}
        year={view.year}
        currency="USD"
        onBack={() => setView({ kind: "list" })}
      />
    );
  }

  return (
    <ExpenseList
      onAdd={() => setView({ kind: "add" })}
      onEdit={(expense) => setView({ kind: "edit", expense })}
      onStats={() => setView({ kind: "stats", month, year })}
    />
  );
}
