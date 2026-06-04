"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useSplits, useDeleteSplit } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";
import type { SplitSessionSummary } from "../types";
import SplitStatusBadge from "./SplitStatusBadge";

function ParticipantChips({ names }: { names: string[] }) {
  const show = names.slice(0, 4);
  const rest = names.length - 4;
  return (
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
      {show.map((n) => (
        <span
          key={n}
          style={{
            height: 22,
            padding: "0 8px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 600,
            background: "var(--muted)",
            color: "var(--muted-foreground)",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          {n}
        </span>
      ))}
      {rest > 0 && (
        <span
          style={{
            height: 22,
            padding: "0 8px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 600,
            background: "var(--border-soft)",
            color: "var(--muted-foreground)",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}

function SplitCard({
  session,
  onOpen,
  onDelete,
}: {
  session: SplitSessionSummary;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const sym = CURRENCY_SYMBOLS[session.currency] ?? session.currency;
  const date = new Date(session.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className="card card-pop"
      style={{
        padding: "18px 20px",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: 16,
        alignItems: "start",
        transition: "transform .15s ease, box-shadow .15s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translate(-1px,-1px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-hard)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-hard-sm)";
      }}
    >
      <div
        onClick={onOpen}
        style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span
            className="display"
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: session.name ? "var(--foreground)" : "var(--muted-foreground)",
              fontStyle: session.name ? "normal" : "italic",
            }}
          >
            {session.name ?? "Untitled Split"}
          </span>
          <SplitStatusBadge status={session.status} />
        </div>

        <ParticipantChips names={session.participants} />

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <span
            className="mono"
            style={{
              fontSize: 12,
              color: "var(--muted-foreground)",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Icons.receipt size={13} />
            {session.billCount === 1 ? "1 bill" : `${session.billCount} bills`}
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--teal)",
              background: "var(--teal-soft)",
              padding: "2px 8px",
              borderRadius: 999,
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            {sym} {session.currency}
          </span>
          <span
            className="mono"
            style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}
          >
            {date}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {confirming ? (
          <>
            <button
              className="btn btn-ghost"
              style={{ height: 34, fontSize: 12, padding: "0 12px" }}
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
            <button
              className="btn"
              style={{
                height: 34,
                fontSize: 12,
                padding: "0 12px",
                background: "var(--neg-soft)",
                color: "var(--neg)",
                borderColor: "var(--neg)",
              }}
              onClick={onDelete}
            >
              Delete
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-ghost"
              style={{ height: 34, fontSize: 12, padding: "0 14px" }}
              onClick={onOpen}
            >
              Open <Icons.chevronRight size={14} />
            </button>
            <button
              title="Delete"
              aria-label="Delete split"
              style={{
                width: 34,
                height: 34,
                border: "1.5px solid var(--border-soft)",
                background: "transparent",
                borderRadius: 8,
                color: "var(--muted-foreground)",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
                transition: "background .12s, color .12s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--neg-soft)";
                (e.currentTarget as HTMLElement).style.color = "var(--neg)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)";
              }}
              onClick={() => setConfirming(true)}
            >
              <Icons.x size={15} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function SplitsList({
  onNew,
  onOpen,
}: {
  onNew: () => void;
  onOpen: (id: string) => void;
}) {
  const { data: sessions, isLoading, error } = useSplits();
  const deleteM = useDeleteSplit();

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 900, margin: "0 auto" }}>
      <div
        className="rise"
        style={{
          marginBottom: 24,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h1
            className="display"
            style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}
          >
            Split Sessions
          </h1>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
            Create and manage group expense splits.
          </div>
        </div>
        <button className="btn btn-primary" onClick={onNew}>
          <Icons.layers size={16} /> New Split
        </button>
      </div>

      {isLoading && (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted-foreground)" }}>
          <div className="coinspin" style={{ fontSize: 28, marginBottom: 12 }}>◎</div>
          Loading splits…
        </div>
      )}

      {error && (
        <div
          className="card"
          style={{
            padding: "20px",
            background: "var(--neg-soft)",
            borderColor: "var(--neg)",
            color: "var(--neg)",
            fontSize: 14,
          }}
        >
          Failed to load splits. Check your connection and try again.
        </div>
      )}

      {!isLoading && !error && sessions?.length === 0 && (
        <div
          className="card"
          style={{
            padding: "48px 32px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div style={{ fontSize: 40 }}>🧾</div>
          <div className="display" style={{ fontSize: 18, fontWeight: 600 }}>
            No split sessions yet
          </div>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", maxWidth: 300 }}>
            Create your first split session to track group expenses.
          </div>
          <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={onNew}>
            <Icons.layers size={16} /> Create Split
          </button>
        </div>
      )}

      {sessions && sessions.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {sessions.map((s) => (
            <SplitCard
              key={s.id}
              session={s}
              onOpen={() => onOpen(s.id)}
              onDelete={() => deleteM.mutate(s.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
