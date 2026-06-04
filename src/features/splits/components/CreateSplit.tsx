"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";
import { useCreateSplit } from "../hooks";
import { CURRENCIES, CURRENCY_SYMBOLS } from "../types";
import type { Currency } from "../types";

export default function CreateSplit({
  onBack,
  onCreate,
}: {
  onBack: () => void;
  onCreate: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [participants, setParticipants] = useState<string[]>(["", ""]);
  const [error, setError] = useState("");

  const createM = useCreateSplit();

  function addParticipant() {
    if (participants.length < 20) setParticipants((p) => [...p, ""]);
  }

  function removeParticipant(i: number) {
    if (participants.length <= 2) return;
    setParticipants((p) => p.filter((_, idx) => idx !== i));
  }

  function setParticipantName(i: number, val: string) {
    setParticipants((p) => p.map((n, idx) => (idx === i ? val : n)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const filled = participants.map((p) => p.trim()).filter(Boolean);
    if (filled.length < 2) {
      setError("At least 2 participant names are required.");
      return;
    }

    const hasDupes = new Set(filled.map((p) => p.toLowerCase())).size < filled.length;
    if (hasDupes) {
      setError("Participant names must be unique.");
      return;
    }

    try {
      const result = await createM.mutateAsync({
        name: name.trim() || undefined,
        currency,
        participants: filled,
        participantTelegramIds: Array(filled.length).fill(""),
      });
      onCreate(result.id);
    } catch {
      setError("Failed to create split session. Try again.");
    }
  }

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
          style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}
        >
          New Split Session
        </h1>
        <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
          Name the session, pick a currency and add everyone involved.
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Name */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <label className="label-xs">Session name</label>
            <span className="badge" style={{ height: 20, fontSize: 10, padding: "0 7px" }}>
              optional
            </span>
          </div>
          <input
            className="dm-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Paris Trip, Team Lunch"
            maxLength={80}
          />
        </div>

        {/* Currency */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label className="label-xs">Currency</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CURRENCIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                style={{
                  height: 38,
                  padding: "0 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${currency === c ? "var(--charcoal)" : "var(--border-soft)"}`,
                  background: currency === c ? "var(--foreground)" : "var(--paper)",
                  color: currency === c ? "var(--paper)" : "var(--muted-foreground)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  boxShadow: currency === c ? "var(--shadow-hard-sm)" : "none",
                  transition: "all .12s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span className="mono" style={{ fontSize: 14 }}>
                  {CURRENCY_SYMBOLS[c]}
                </span>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Participants */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label className="label-xs">Participants</label>
            <span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
              {participants.length} / 20
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {participants.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: "var(--muted)",
                    border: "1.5px solid var(--border-soft)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--muted-foreground)",
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <input
                  className="dm-input"
                  style={{ flex: 1 }}
                  value={p}
                  onChange={(e) => setParticipantName(i, e.target.value)}
                  placeholder={`Person ${i + 1}`}
                  maxLength={40}
                  required={i < 2}
                />
                {participants.length > 2 && (
                  <button
                    type="button"
                    aria-label="Remove"
                    onClick={() => removeParticipant(i)}
                    style={{
                      width: 32,
                      height: 32,
                      border: "1.5px solid var(--border-soft)",
                      background: "transparent",
                      borderRadius: 8,
                      color: "var(--muted-foreground)",
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                      flexShrink: 0,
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
                    <Icons.x size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {participants.length < 20 && (
            <button
              type="button"
              onClick={addParticipant}
              className="btn btn-ghost"
              style={{ height: 36, fontSize: 13, alignSelf: "flex-start" }}
            >
              + Add person
            </button>
          )}
        </div>

        {error && (
          <div
            className="card"
            style={{
              padding: "12px 16px",
              background: "var(--neg-soft)",
              borderColor: "var(--neg)",
              color: "var(--neg)",
              fontSize: 13.5,
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onBack}
            style={{ height: 44 }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ flex: 1, height: 44 }}
            disabled={createM.isPending}
          >
            {createM.isPending ? "Creating…" : "Create Split"}
          </button>
        </div>
      </form>
    </div>
  );
}
