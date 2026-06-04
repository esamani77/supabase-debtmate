"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useContactLogs, useSettleTransaction, useDeleteTransaction, useSettleAll } from "../hooks";
import { CURRENCY_SYMBOLS, getViewerEffect } from "../types";
import type { TransactionSummary } from "../types";

function TxTypeBadge({ tx }: { tx: TransactionSummary }) {
  const dir = getViewerEffect(tx);
  const lent = dir === "lent";
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center",
        height: 22, padding: "0 8px", borderRadius: 999,
        fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
        background: lent ? "var(--pos-soft)" : "var(--neg-soft)",
        color: lent ? "var(--pos)" : "var(--neg)",
        flexShrink: 0,
      }}
    >
      {lent ? "Lent" : "Borrowed"}
    </span>
  );
}

function TransactionRow({
  tx,
  sym,
  onSettle,
  onDelete,
  settling,
  deleting,
}: {
  tx: TransactionSummary;
  sym: string;
  onSettle: () => void;
  onDelete: () => void;
  settling: boolean;
  deleting: boolean;
}) {
  const [confirmDel, setConfirmDel] = useState(false);
  const dir = getViewerEffect(tx);
  const lent = dir === "lent";
  const date = new Date(tx.createdAt).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div
      className={tx.isSettled ? "" : "liveflash"}
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        padding: "13px 0",
        borderBottom: "1px solid var(--border-soft)",
        opacity: tx.isSettled ? 0.55 : 1,
      }}
    >
      {/* Direction indicator */}
      <div
        style={{
          width: 36, height: 36, borderRadius: 99, flexShrink: 0,
          background: lent ? "var(--pos-soft)" : "var(--neg-soft)",
          border: `1.5px solid ${lent ? "var(--pos)" : "var(--neg)"}`,
          display: "grid", placeItems: "center",
          color: lent ? "var(--pos)" : "var(--neg)",
        }}
      >
        {lent ? <Icons.arrowUpRight size={16} /> : <Icons.arrowRight size={16} style={{ transform: "rotate(45deg)" }} />}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 3 }}>
          <TxTypeBadge tx={tx} />
          {tx.isSettled && (
            <span
              style={{
                height: 22, padding: "0 8px", borderRadius: 999,
                fontSize: 11, fontWeight: 700,
                background: "var(--muted)", color: "var(--muted-foreground)",
                display: "inline-flex", alignItems: "center", gap: 4,
              }}
            >
              <Icons.check size={11} /> Settled
            </span>
          )}
          {tx.recurringTransactionId && (
            <span style={{ fontSize: 10, color: "var(--muted-foreground)", padding: "1px 6px", borderRadius: 999, background: "var(--muted)" }}>
              recurring
            </span>
          )}
        </div>

        {tx.note && (
          <div style={{ fontSize: 13, color: "var(--muted-foreground)", marginBottom: 2 }}>
            "{tx.note}"
          </div>
        )}

        <div style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}>
          {date} · added by {tx.addedByViewer ? "you" : tx.addedByName}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
        <span
          className="mono"
          style={{
            fontSize: 15, fontWeight: 800,
            color: lent ? "var(--pos)" : "var(--neg)",
          }}
        >
          {lent ? "+" : "-"}{sym} {tx.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </span>

        {!tx.isSettled && (
          <div style={{ display: "flex", gap: 5 }}>
            <button
              onClick={onSettle}
              disabled={settling}
              style={{
                height: 26, padding: "0 9px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                border: "1.5px solid var(--pos)", background: "var(--pos-soft)", color: "var(--pos)",
                cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4,
                opacity: settling ? 0.6 : 1,
              }}
            >
              <Icons.check size={11} /> {settling ? "…" : "Settle"}
            </button>
            {!confirmDel ? (
              <button
                onClick={() => setConfirmDel(true)}
                style={{
                  width: 26, height: 26, border: "1.5px solid var(--border-soft)",
                  background: "transparent", borderRadius: 999,
                  color: "var(--muted-foreground)", display: "grid", placeItems: "center", cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--neg-soft)";
                  (e.currentTarget as HTMLElement).style.color = "var(--neg)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)";
                }}
              >
                <Icons.x size={12} />
              </button>
            ) : (
              <div style={{ display: "flex", gap: 4 }}>
                <button
                  onClick={() => setConfirmDel(false)}
                  style={{ height: 26, padding: "0 7px", borderRadius: 999, fontSize: 11, border: "1.5px solid var(--border-soft)", background: "transparent", cursor: "pointer", color: "var(--muted-foreground)" }}
                >
                  No
                </button>
                <button
                  onClick={onDelete}
                  disabled={deleting}
                  style={{ height: 26, padding: "0 8px", borderRadius: 999, fontSize: 11, fontWeight: 700, border: "1.5px solid var(--neg)", background: "var(--neg-soft)", color: "var(--neg)", cursor: "pointer" }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ContactDetail({
  contactId,
  contactName,
  currency,
  onBack,
  onAddTransaction,
}: {
  contactId: string;
  contactName: string;
  currency: string;
  onBack: () => void;
  onAddTransaction: () => void;
}) {
  const { data: logs, isLoading, error } = useContactLogs(contactId);
  const settleM = useSettleTransaction(contactId);
  const deleteM = useDeleteTransaction(contactId);
  const settleAllM = useSettleAll(contactId);
  const [confirmSettleAll, setConfirmSettleAll] = useState(false);

  const sym = CURRENCY_SYMBOLS[currency as keyof typeof CURRENCY_SYMBOLS] ?? currency;

  const transactions = logs?.transactions ?? [];
  const unsettled = transactions.filter((t) => !t.isSettled);

  // Net balance from transaction list
  const netBalance = transactions.reduce((sum, tx) => {
    const lent = getViewerEffect(tx) === "lent";
    return sum + (lent ? tx.amount : -tx.amount);
  }, 0);

  const abs = Math.abs(netBalance);
  const settled = abs < 0.005;
  const owed = netBalance > 0;

  async function handleSettleAll() {
    await settleAllM.mutateAsync();
    setConfirmSettleAll(false);
  }

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 860, margin: "0 auto" }}>
      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <button
          onClick={onBack}
          className="btn btn-ghost"
          style={{ height: 34, fontSize: 13, padding: "0 12px" }}
        >
          <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Contacts
        </button>
        <button className="btn btn-primary" style={{ height: 36, fontSize: 13 }} onClick={onAddTransaction}>
          + Add Transaction
        </button>
      </div>

      {/* Contact header card */}
      <div className="card card-pop rise" style={{ padding: "20px 22px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div
            style={{
              width: 52, height: 52, borderRadius: 99,
              background: settled ? "var(--muted)" : owed ? "var(--pos-soft)" : "var(--neg-soft)",
              border: `2.5px solid ${settled ? "var(--border-soft)" : owed ? "var(--pos)" : "var(--neg)"}`,
              display: "grid", placeItems: "center",
              fontSize: 20, fontWeight: 800,
              color: settled ? "var(--muted-foreground)" : owed ? "var(--pos)" : "var(--neg)",
              flexShrink: 0,
            }}
          >
            {contactName[0]?.toUpperCase()}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 className="display" style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
              {contactName}
            </h1>
            <div className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
              {sym} {currency}
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            {settled ? (
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--muted-foreground)" }}>Settled</div>
            ) : (
              <>
                <div
                  className="mono display"
                  style={{ fontSize: 26, fontWeight: 800, color: owed ? "var(--pos)" : "var(--neg)" }}
                >
                  {owed ? "+" : "-"}{sym} {abs.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted-foreground)", marginTop: 2 }}>
                  {owed ? "they owe you" : "you owe them"}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Settle all action */}
        {unsettled.length > 0 && (
          <>
            <hr className="divider" style={{ margin: "14px 0 12px" }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
              <span style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                {unsettled.length} unsettled transaction{unsettled.length !== 1 ? "s" : ""}
              </span>
              {!confirmSettleAll ? (
                <button
                  className="btn btn-ghost"
                  style={{ height: 32, fontSize: 12, padding: "0 12px" }}
                  onClick={() => setConfirmSettleAll(true)}
                >
                  <Icons.check size={13} /> Settle All
                </button>
              ) : (
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn btn-ghost"
                    style={{ height: 30, fontSize: 12, padding: "0 10px" }}
                    onClick={() => setConfirmSettleAll(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-teal"
                    style={{ height: 30, fontSize: 12, padding: "0 12px" }}
                    onClick={handleSettleAll}
                    disabled={settleAllM.isPending}
                  >
                    {settleAllM.isPending ? "Settling…" : "Confirm Settle All"}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Transactions */}
      <div className="card" style={{ padding: "16px 20px" }}>
        <div className="label-xs" style={{ marginBottom: 4 }}>
          Transaction History
        </div>

        {isLoading && (
          <div style={{ textAlign: "center", padding: "32px 0", color: "var(--muted-foreground)" }}>
            <div className="coinspin" style={{ fontSize: 22 }}>◎</div>
          </div>
        )}

        {error && (
          <div style={{ padding: "16px 0", color: "var(--neg)", fontSize: 13 }}>
            Failed to load transactions.
          </div>
        )}

        {!isLoading && transactions.length === 0 && (
          <div style={{ padding: "32px 0", textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🧾</div>
            <div style={{ fontSize: 14, color: "var(--muted-foreground)" }}>No transactions yet.</div>
            <button
              className="btn btn-primary"
              style={{ marginTop: 14, height: 38 }}
              onClick={onAddTransaction}
            >
              Add first transaction
            </button>
          </div>
        )}

        {transactions.map((tx) => (
          <TransactionRow
            key={tx.id}
            tx={tx}
            sym={sym}
            onSettle={() => settleM.mutate(tx.id)}
            onDelete={() => deleteM.mutate(tx.id)}
            settling={settleM.isPending && settleM.variables === tx.id}
            deleting={deleteM.isPending && deleteM.variables === tx.id}
          />
        ))}

        {transactions.length > 0 && (
          <div style={{ paddingTop: 12, display: "flex", justifyContent: "flex-end" }}>
            <span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
              {transactions.length} transaction{transactions.length !== 1 ? "s" : ""} total
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
