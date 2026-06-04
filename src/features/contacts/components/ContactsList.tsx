"use client";

import { useState, useMemo } from "react";
import { Icons } from "@/components/ui/Icon";
import { useContacts } from "../hooks";
import { CURRENCY_SYMBOLS } from "../types";
import type { ContactSummary } from "../types";

function BalancePill({ netBalance, currency }: { netBalance: number; currency: string }) {
  const sym = CURRENCY_SYMBOLS[currency as keyof typeof CURRENCY_SYMBOLS] ?? currency;
  const abs = Math.abs(netBalance);
  const settled = abs < 0.005;

  if (settled) {
    return (
      <span
        style={{
          height: 26, padding: "0 10px", borderRadius: 999, fontSize: 12, fontWeight: 700,
          background: "var(--muted)", color: "var(--muted-foreground)",
          display: "inline-flex", alignItems: "center",
        }}
      >
        Settled
      </span>
    );
  }

  const owed = netBalance > 0;
  return (
    <span
      style={{
        height: 26, padding: "0 10px", borderRadius: 999, fontSize: 12, fontWeight: 700,
        background: owed ? "var(--pos-soft)" : "var(--neg-soft)",
        color: owed ? "var(--pos)" : "var(--neg)",
        border: `1.5px solid ${owed ? "var(--pos)" : "var(--neg)"}`,
        display: "inline-flex", alignItems: "center", gap: 4,
      }}
    >
      {owed ? "↑" : "↓"}
      <span className="mono">{sym} {abs.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
    </span>
  );
}

function InitialAvatar({ name, netBalance }: { name: string; netBalance: number }) {
  const abs = Math.abs(netBalance);
  const settled = abs < 0.005;
  const owed = netBalance > 0;

  const bg = settled
    ? "var(--muted)"
    : owed
    ? "var(--pos-soft)"
    : "var(--neg-soft)";
  const color = settled
    ? "var(--muted-foreground)"
    : owed
    ? "var(--pos)"
    : "var(--neg)";

  return (
    <div
      style={{
        width: 42, height: 42, borderRadius: 99, flexShrink: 0,
        background: bg, border: `2px solid ${color}`,
        display: "grid", placeItems: "center",
        fontSize: 16, fontWeight: 800, color,
      }}
    >
      {name[0]?.toUpperCase()}
    </div>
  );
}

function ContactCard({
  item,
  onOpen,
}: {
  item: ContactSummary;
  onOpen: () => void;
}) {
  const { contact, relationship, netBalance } = item;
  const abs = Math.abs(netBalance);
  const settled = abs < 0.005;
  const owed = netBalance > 0;

  return (
    <button
      onClick={onOpen}
      className="card"
      style={{
        width: "100%", textAlign: "left", cursor: "pointer",
        padding: "14px 18px",
        display: "flex", alignItems: "center", gap: 14,
        transition: "transform .15s ease, box-shadow .15s ease",
        background: "var(--card)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translate(-1px,-1px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-hard-sm)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
    >
      <InitialAvatar name={contact.name} netBalance={netBalance} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{contact.name}</div>
        {contact.telegramId && (
          <div className="mono" style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}>
            {contact.telegramId.startsWith("@") ? contact.telegramId : `@${contact.telegramId}`}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
        <BalancePill netBalance={netBalance} currency={relationship.currency} />
        {!settled && (
          <span style={{ fontSize: 11, color: "var(--muted-foreground)" }}>
            {owed ? "they owe you" : "you owe them"}
          </span>
        )}
      </div>

      <Icons.chevronRight size={16} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />
    </button>
  );
}

export default function ContactsList({
  onOpen,
}: {
  onOpen: (contactId: string, contactName: string, relationshipId: string, currency: string) => void;
}) {
  const { data: contacts, isLoading, error } = useContacts();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!contacts) return [];
    const q = search.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => c.contact.name.toLowerCase().includes(q));
  }, [contacts, search]);

  const owedTotal = contacts?.reduce((s, c) => s + Math.max(0, c.netBalance), 0) ?? 0;
  const owesTotal = contacts?.reduce((s, c) => s + Math.max(0, -c.netBalance), 0) ?? 0;

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 860, margin: "0 auto" }}>
      {/* Header */}
      <div
        className="rise"
        style={{ marginBottom: 20, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}
      >
        <div>
          <h1 className="display" style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
            Contacts
          </h1>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>
            Balances and transaction history with each contact.
          </div>
        </div>
      </div>

      {/* Summary cards */}
      {contacts && contacts.length > 0 && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 22 }}
        >
          {[
            { label: "Contacts", value: contacts.length.toString(), color: "var(--foreground)" },
            { label: "You're owed", value: `$${owedTotal.toFixed(0)}`, color: "var(--pos)" },
            { label: "You owe", value: `$${owesTotal.toFixed(0)}`, color: "var(--neg)" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card"
              style={{ padding: "14px 16px" }}
            >
              <div className="label-xs" style={{ marginBottom: 6 }}>{stat.label}</div>
              <div className="mono display" style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      {contacts && contacts.length > 0 && (
        <div style={{ position: "relative", marginBottom: 16 }}>
          <span
            style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }}
          >
            <Icons.search size={16} />
          </span>
          <input
            className="dm-input"
            style={{ paddingLeft: 38 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts…"
          />
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted-foreground)" }}>
          <div className="coinspin" style={{ fontSize: 28, marginBottom: 12 }}>◎</div>
          Loading contacts…
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="card" style={{ padding: "16px 20px", background: "var(--neg-soft)", borderColor: "var(--neg)", color: "var(--neg)", fontSize: 14 }}>
          Failed to load contacts. Check your connection.
        </div>
      )}

      {/* Empty */}
      {!isLoading && !error && contacts?.length === 0 && (
        <div className="card" style={{ padding: "48px 32px", textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>👥</div>
          <div className="display" style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>No contacts yet</div>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)" }}>
            Contacts appear here when someone registers and you have a mutual relationship.
          </div>
        </div>
      )}

      {/* List */}
      {filtered.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map((item) => (
            <ContactCard
              key={item.contact.id}
              item={item}
              onOpen={() =>
                onOpen(
                  item.contact.id,
                  item.contact.name,
                  item.relationship.id,
                  item.relationship.currency
                )
              }
            />
          ))}
        </div>
      )}

      {search && filtered.length === 0 && contacts && contacts.length > 0 && (
        <div style={{ textAlign: "center", padding: "32px 0", color: "var(--muted-foreground)", fontSize: 14 }}>
          No contacts matching "{search}"
        </div>
      )}
    </div>
  );
}
