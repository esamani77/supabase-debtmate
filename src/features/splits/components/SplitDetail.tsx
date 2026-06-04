"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useSplitSession, useCalculateSplit, useDeleteSplit } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";
import SplitStatusBadge from "./SplitStatusBadge";

function BillRow({
  bill,
  sym,
}: {
  bill: { id: string; name: string; totalAmount: number; paidBy: string; splitType: string };
  sym: string;
}) {
  const splitLabel: Record<string, string> = {
    EQUAL: "Equal",
    PERCENTAGE: "Percent",
    CUSTOM: "Custom",
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto auto auto",
        alignItems: "center",
        gap: 12,
        padding: "12px 0",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      <span style={{ fontSize: 14, fontWeight: 600 }}>{bill.name}</span>
      <span
        className="mono"
        style={{ fontSize: 14, fontWeight: 700, color: "var(--primary)" }}
      >
        {sym} {bill.totalAmount.toLocaleString()}
      </span>
      <span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
        paid by <strong style={{ color: "var(--foreground)" }}>{bill.paidBy}</strong>
      </span>
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          padding: "2px 8px",
          borderRadius: 999,
          background: "var(--muted)",
          color: "var(--muted-foreground)",
          letterSpacing: "0.05em",
        }}
      >
        {splitLabel[bill.splitType] ?? bill.splitType}
      </span>
    </div>
  );
}

export default function SplitDetail({
  id,
  onBack,
  onAddBill,
  onResults,
}: {
  id: string;
  onBack: () => void;
  onAddBill: () => void;
  onResults: () => void;
}) {
  const { data: session, isLoading, error } = useSplitSession(id);
  const calcM = useCalculateSplit(id);
  const deleteM = useDeleteSplit();
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleCalculate() {
    try {
      await calcM.mutateAsync();
      onResults();
    } catch {
      // error handled below
    }
  }

  async function handleDelete() {
    await deleteM.mutateAsync(id);
    onBack();
  }

  async function copyLink() {
    if (session?.shareLink) {
      await navigator.clipboard.writeText(session.shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: "48px", textAlign: "center", color: "var(--muted-foreground)" }}>
        <div className="coinspin" style={{ fontSize: 28, marginBottom: 12 }}>◎</div>
        Loading…
      </div>
    );
  }

  if (error || !session) {
    return (
      <div style={{ padding: "26px" }}>
        <button onClick={onBack} className="btn btn-ghost" style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 16 }}>
          <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
        </button>
        <div
          className="card"
          style={{ padding: "20px", background: "var(--neg-soft)", borderColor: "var(--neg)", color: "var(--neg)", fontSize: 14 }}
        >
          Failed to load session.
        </div>
      </div>
    );
  }

  const sym = CURRENCY_SYMBOLS[session.currency] ?? session.currency;
  const isDraft = session.status === "DRAFT";
  const hasResults = session.status === "CALCULATED" || session.status === "SHARED";
  const totalAmount = session.bills.reduce((sum, b) => sum + b.totalAmount, 0);
  const date = new Date(session.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <button
          onClick={onBack}
          className="btn btn-ghost"
          style={{ height: 34, fontSize: 13, padding: "0 12px" }}
        >
          <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> All Splits
        </button>
        <div style={{ display: "flex", gap: 8 }}>
          {hasResults && (
            <button className="btn btn-teal" style={{ height: 36, fontSize: 13, padding: "0 16px" }} onClick={onResults}>
              View Results <Icons.arrowUpRight size={14} />
            </button>
          )}
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              style={{
                width: 34, height: 34, border: "1.5px solid var(--border-soft)",
                background: "transparent", borderRadius: 8, color: "var(--muted-foreground)",
                display: "grid", placeItems: "center", cursor: "pointer",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--neg-soft)"; (e.currentTarget as HTMLElement).style.color = "var(--neg)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)"; }}
              title="Delete session"
            >
              <Icons.x size={15} />
            </button>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn btn-ghost" style={{ height: 34, fontSize: 12, padding: "0 10px" }} onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button
                className="btn"
                style={{ height: 34, fontSize: 12, padding: "0 12px", background: "var(--neg-soft)", color: "var(--neg)", borderColor: "var(--neg)" }}
                onClick={handleDelete}
                disabled={deleteM.isPending}
              >
                {deleteM.isPending ? "Deleting…" : "Delete"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Header */}
      <div className="card card-pop rise" style={{ padding: "20px 22px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <h1
                className="display"
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  margin: 0,
                  color: session.name ? "var(--foreground)" : "var(--muted-foreground)",
                  fontStyle: session.name ? "normal" : "italic",
                }}
              >
                {session.name ?? "Untitled Split"}
              </h1>
              <SplitStatusBadge status={session.status} />
            </div>
            <div style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
              Created {date}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="mono" style={{ fontSize: 24, fontWeight: 800, color: "var(--primary)" }}>
              {sym} {totalAmount.toLocaleString()}
            </div>
            <div className="label-xs" style={{ marginTop: 3 }}>
              total across {session.bills.length} {session.bills.length === 1 ? "bill" : "bills"}
            </div>
          </div>
        </div>

        <hr className="divider" style={{ margin: "14px 0 12px" }} />

        <div>
          <div className="label-xs" style={{ marginBottom: 8 }}>Participants</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {session.participants.map((p, i) => (
              <span
                key={i}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  height: 28, padding: "0 10px", borderRadius: 999,
                  fontSize: 12.5, fontWeight: 600,
                  background: "var(--muted)", border: "1.5px solid var(--border-soft)",
                }}
              >
                <span
                  style={{
                    width: 18, height: 18, borderRadius: 99,
                    background: "var(--teal)", color: "var(--paper)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800,
                  }}
                >
                  {p[0]?.toUpperCase()}
                </span>
                {p}
              </span>
            ))}
          </div>
        </div>

        {session.shareLink && (
          <>
            <hr className="divider" style={{ margin: "14px 0 12px" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="label-xs">Share link</div>
              <code
                style={{
                  flex: 1, fontSize: 12, padding: "6px 10px", borderRadius: 6,
                  background: "var(--muted)", color: "var(--muted-foreground)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}
              >
                {session.shareLink}
              </code>
              <button
                className="btn btn-ghost"
                style={{ height: 30, fontSize: 12, padding: "0 10px", flexShrink: 0 }}
                onClick={copyLink}
              >
                {copied ? <><Icons.check size={14} /> Copied</> : "Copy"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Bills */}
      <div className="card" style={{ padding: "16px 20px", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div className="label-xs">Bills</div>
          {isDraft && (
            <button
              className="btn btn-ghost"
              style={{ height: 30, fontSize: 12, padding: "0 12px" }}
              onClick={onAddBill}
            >
              + Add Bill
            </button>
          )}
        </div>

        {session.bills.length === 0 ? (
          <div style={{ padding: "28px 0", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🧾</div>
            <div style={{ fontSize: 14, color: "var(--muted-foreground)" }}>No bills yet.</div>
            <div style={{ fontSize: 13, color: "var(--muted-foreground)", marginTop: 4 }}>
              Add the first bill to start splitting.
            </div>
            {isDraft && (
              <button
                className="btn btn-primary"
                style={{ marginTop: 16, height: 38 }}
                onClick={onAddBill}
              >
                + Add First Bill
              </button>
            )}
          </div>
        ) : (
          <div>
            {session.bills.map((bill) => (
              <BillRow key={bill.id} bill={bill} sym={sym} />
            ))}
            <div
              style={{
                display: "flex", justifyContent: "flex-end", paddingTop: 10,
                fontSize: 13, color: "var(--muted-foreground)",
              }}
            >
              Total:{" "}
              <span className="mono" style={{ fontWeight: 700, color: "var(--primary)", marginLeft: 6 }}>
                {sym} {totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Calculate */}
      {isDraft && session.bills.length > 0 && (
        <div>
          {calcM.isError && (
            <div
              className="card"
              style={{ padding: "12px 16px", background: "var(--neg-soft)", borderColor: "var(--neg)", color: "var(--neg)", fontSize: 13.5, marginBottom: 12 }}
            >
              Failed to calculate. Try again.
            </div>
          )}
          <button
            className="btn btn-primary"
            style={{ width: "100%", height: 46 }}
            onClick={handleCalculate}
            disabled={calcM.isPending}
          >
            {calcM.isPending ? (
              <>Calculating…</>
            ) : (
              <>
                <Icons.trendUp size={16} /> Calculate &amp; Generate Share Link
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
