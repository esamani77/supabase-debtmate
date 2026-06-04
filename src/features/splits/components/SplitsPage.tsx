"use client";

import { useState } from "react";
import SplitsList from "./SplitsList";
import CreateSplit from "./CreateSplit";
import SplitDetail from "./SplitDetail";
import AddBill from "./AddBill";
import SplitResults from "./SplitResults";

type SplitsView =
  | { kind: "list" }
  | { kind: "create" }
  | { kind: "detail"; id: string }
  | { kind: "add-bill"; id: string }
  | { kind: "results"; id: string };

export default function SplitsPage() {
  const [view, setView] = useState<SplitsView>({ kind: "list" });

  if (view.kind === "create") {
    return (
      <CreateSplit
        onBack={() => setView({ kind: "list" })}
        onCreate={(id) => setView({ kind: "detail", id })}
      />
    );
  }

  if (view.kind === "detail") {
    return (
      <SplitDetail
        id={view.id}
        onBack={() => setView({ kind: "list" })}
        onAddBill={() => setView({ kind: "add-bill", id: view.id })}
        onResults={() => setView({ kind: "results", id: view.id })}
      />
    );
  }

  if (view.kind === "add-bill") {
    return (
      <AddBill
        sessionId={view.id}
        onBack={() => setView({ kind: "detail", id: view.id })}
        onAdded={() => setView({ kind: "detail", id: view.id })}
      />
    );
  }

  if (view.kind === "results") {
    return (
      <SplitResults
        sessionId={view.id}
        onBack={() => setView({ kind: "detail", id: view.id })}
      />
    );
  }

  return (
    <SplitsList
      onNew={() => setView({ kind: "create" })}
      onOpen={(id) => setView({ kind: "detail", id })}
    />
  );
}
