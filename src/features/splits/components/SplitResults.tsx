"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useSplitSession } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";

function BalanceBar({ balance, max }: { balance: number; max: number }) {
  const pct = max > 0 ? Math.abs(balance) / max : 0;
  const isPos = balance >= 0;
  return (
    <div style={{ height: 6, borderRadius: 999, background: "var(--muted)", overflow: "hidden", flex: 1 }}>
      <div
        style={{
          height: "100%",
          width: `${(pct * 100).toFixed(1)}%`,
          borderRadius: 999,
          background: isPos ? "var(--pos)" : "var(--neg)",
          transition: "width .6s cubic-bezier(.2,.7,.2,1)",
        }}
      />
    </div>
  );
}

export default function SplitResults({
  sessionId,
  onBack,
}: {
  sessionId: string;
  onBack: () => void;
}) {
  const { data: session, isLoading } = useSplitSession(sessionId);
  const [copied, setCopied] = useState(false);
  const [expandedTransfer, setExpandedTransfer] = useState<number | null>(null);

  async function copyLink() {
    if (session?.shareLink) {
      await navigator.clipboard.writeText(session.shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (isLoading || !session) {
    return (
      <div style={{ padding: "48px", textAlign: "center", color: "var(--muted-foreground)" }}>
        <div className="coinspin" style={{ fontSize: 28 }}>◎</div>
      </div>
    );
  }

  const sym = CURRENCY_SYMBOLS[session.currency] ?? session.currency;
  const balances = session.netBalances ?? [];
  const transfers = session.transfers ?? [];
  const maxAbs = Math.max(...balances.map(Math.abs), 0.01);

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 760, margin: "0 auto" }}>
      <button
        onClick={onBack}
        className="btn btn-ghost"
        style={{ height: 34, fontSize: 13, padding: "0 12px", marginBottom: 20 }}
      >
        <Icons.arrowRight size={14} style={{ transform: "rotate(180deg)" }} /> Back to session
      </button>

      <div className="rise" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <h1
            className="display"
            style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}
          >
            Results
          </h1>
          <span
            style={{
              fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 999,
              background: "var(--pos-soft)", color: "var(--pos)", border: "1.5px solid var(--pos)",
            }}
          >
            Settled ✓
          </span>
        </div>
        <div style={{ fontSize: 14, color: "var(--muted-foreground)" }}>
          {session.name ?? "Untitled Split"} · {sym} {session.currency} · {session.participants.length} people
        </div>
      </div>

      {/* Net balances */}
      <div className="card card-pop" style={{ padding: "18px 20px", marginBottom: 16 }}>
        <div className="label-xs" style={{ marginBottom: 16 }}>Net Balances</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {session.participants.map((name, i) => {
            const bal = balances[i] ?? 0;
            const isPos = bal >= 0;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 30, height: 30, borderRadius: 99, flexShrink: 0,
                    background: isPos ? "var(--pos-soft)" : "var(--neg-soft)",
                    border: `1.5px solid ${isPos ? "var(--pos)" : "var(--neg)"}`,
                    display: "grid", placeItems: "center",
                    fontSize: 12, fontWeight: 800,
                    color: isPos ? "var(--pos)" : "var(--neg)",
                  }}
                >
                  {name[0]?.toUpperCase()}
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 600, width: 90, flexShrink: 0 }}>{name}</span>
                <BalanceBar balance={bal} max={maxAbs} />
                <span
                  className="mono"
                  style={{
                    fontSize: 14, fontWeight: 800, width: 90, textAlign: "right", flexShrink: 0,
                    color: isPos ? "var(--pos)" : "var(--neg)",
                  }}
                >
                  {isPos ? "+" : ""}
                  {sym} {Math.abs(bal).toFixed(2)}
                </span>
                <span
                  style={{
                    fontSize: 11, width: 50, textAlign: "right", flexShrink: 0,
                    color: "var(--muted-foreground)", fontWeight: 600,
                  }}
                >
                  {bal >= 0 ? "owed" : "owes"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settlement plan */}
      {transfers.length > 0 && (
        <div className="card card-pop" style={{ padding: "18px 20px", marginBottom: 16 }}>
          <div className="label-xs" style={{ marginBottom: 14 }}>Settlement Plan</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {transfers.map((t, i) => {
              const transferSym = t.symbol ?? sym;
              const hasBanks = (t.bankAccounts?.length ?? 0) > 0;
              const isExpanded = expandedTransfer === i;

              return (
                <div key={i} className="card" style={{ padding: 0, overflow: "hidden" }}>
                  <div
                    style={{
                      display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
                      cursor: hasBanks ? "pointer" : "default",
                    }}
                    onClick={() => hasBanks && setExpandedTransfer(isExpanded ? null : i)}
                  >
                    <div
                      style={{
                        display: "flex", alignItems: "center", gap: 4, flex: 1, flexWrap: "wrap",
                        fontSize: 14,
                      }}
                    >
                      <span style={{ fontWeight: 700 }}>{t.from}</span>
                      <span style={{ color: "var(--muted-foreground)", fontSize: 12 }}>pays</span>
                      <span style={{ fontWeight: 700 }}>{t.to}</span>
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: 15, fontWeight: 800, color: "var(--primary)", flexShrink: 0 }}
                    >
                      {transferSym} {t.amount.toLocaleString()}
                    </span>
                    {hasBanks && (
                      <span style={{ color: "var(--muted-foreground)", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
                        <Icons.chevronRight size={14} style={{ transform: isExpanded ? "rotate(90deg)" : "none", transition: "transform .15s" }} />
                      </span>
                    )}
                  </div>

                  {hasBanks && isExpanded && (
                    <div
                      style={{
                        borderTop: "1px solid var(--border-soft)",
                        padding: "12px 16px",
                        background: "var(--muted-2)",
                      }}
                    >
                      <div className="label-xs" style={{ marginBottom: 10 }}>
                        Bank accounts for {t.to}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {t.bankAccounts!.map((bank, bi) => (
                          <div
                            key={bi}
                            style={{
                              display: "flex", flexDirection: "column", gap: 3,
                              padding: "10px 12px", borderRadius: 8,
                              background: "var(--paper)", border: "1.5px solid var(--border-soft)",
                            }}
                          >
                            <div style={{ fontWeight: 700, fontSize: 13 }}>{bank.bankName}</div>
                            {bank.name && (
                              <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{bank.name}</div>
                            )}
                            {bank.cardNumber && (
                              <div className="mono" style={{ fontSize: 12 }}>{bank.cardNumber}</div>
                            )}
                            {bank.accountNumber && (
                              <div className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                                {bank.accountNumber}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Share link */}
      {session.shareLink && (
        <div className="card card-pop grain" style={{ padding: "18px 20px", position: "relative", overflow: "hidden", background: "var(--teal)", borderColor: "var(--teal)" }}>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              className="label-xs"
              style={{ color: "rgba(244,233,211,0.7)", marginBottom: 10 }}
            >
              Public Share Link
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <code
                style={{
                  flex: 1, minWidth: 0, fontSize: 12.5,
                  padding: "8px 12px", borderRadius: 8,
                  background: "rgba(0,0,0,0.2)", color: "var(--paper)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}
              >
                {session.shareLink}
              </code>
              <button
                onClick={copyLink}
                className="btn"
                style={{
                  height: 38, fontSize: 13, flexShrink: 0,
                  background: copied ? "var(--pos)" : "var(--paper)",
                  color: copied ? "var(--paper)" : "var(--teal)",
                  borderColor: copied ? "var(--pos)" : "var(--paper)",
                  boxShadow: "var(--shadow-hard-sm)",
                }}
              >
                {copied ? <><Icons.check size={14} /> Copied!</> : "Copy Link"}
              </button>
            </div>
            {session.expiresAt && (
              <div style={{ marginTop: 8, fontSize: 11, color: "rgba(244,233,211,0.6)" }}>
                Expires{" "}
                {new Date(session.expiresAt).toLocaleDateString("en-GB", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
