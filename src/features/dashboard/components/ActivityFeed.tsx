"use client";

import { useState, useEffect } from "react";
import { Icons } from "@/components/ui/Icon";
import { ACTIVITY_DATA, TX_TYPE_META, fmt } from "@/features/landing/data";

type Activity = typeof ACTIVITY_DATA[0];

const toneColor: Record<string, string> = {
  pos: "var(--pos)",
  neg: "var(--neg)",
  gold: "var(--gold)",
  muted: "var(--muted-foreground)",
};

const toneSoft: Record<string, string> = {
  pos: "var(--pos-soft)",
  neg: "var(--neg-soft)",
  gold: "var(--gold-soft)",
  muted: "var(--muted)",
};

function ActivityRow({
  a,
  i,
  isNew,
}: {
  a: Activity;
  i: number;
  isNew: boolean;
}) {
  const meta = TX_TYPE_META[a.type] ?? { label: a.type, tone: "muted" };
  return (
    <div
      className={isNew ? "liveflash" : ""}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 10px",
        margin: "0 -10px",
        borderRadius: 10,
        borderTop: i === 0 ? "none" : "1px solid var(--border)",
      }}
    >
      <span
        style={{
          width: 32,
          height: 32,
          borderRadius: 9,
          background: toneSoft[meta.tone],
          color: toneColor[meta.tone],
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icons.receipt size={15} />
      </span>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {a.from}
          {a.fromFa && (
            <span className="fa-text" style={{ color: "var(--muted-foreground)", marginLeft: 5, fontSize: ".9em" }}>
              {a.fromFa}
            </span>
          )}{" "}
          <span style={{ color: "var(--muted-foreground)" }}>→</span>{" "}
          {a.to}
          {a.toFa && (
            <span className="fa-text" style={{ color: "var(--muted-foreground)", marginLeft: 5, fontSize: ".9em" }}>
              {a.toFa}
            </span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
          <span style={{ fontSize: 11.5, fontWeight: 650, color: toneColor[meta.tone] }}>{meta.label}</span>
          <span style={{ fontSize: 11.5, color: "var(--muted-foreground)" }}>· {a.t}</span>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--muted-foreground)", marginLeft: "auto", opacity: 0.7 }}>
            {a.id}
          </span>
        </div>
      </div>
      <div className="mono" style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
        {fmt(a.amount, a.ccy)}
      </div>
    </div>
  );
}

export default function ActivityFeed() {
  const [items, setItems] = useState<Activity[]>(ACTIVITY_DATA);
  const [newId, setNewId] = useState<string | null>(null);

  useEffect(() => {
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = setInterval(() => {
      const pool = ACTIVITY_DATA;
      const base = pool[Math.floor(Math.random() * pool.length)];
      const types = Object.keys(TX_TYPE_META);
      const fresh: Activity = {
        ...base,
        id: "tx_" + Math.random().toString(16).slice(2, 6),
        t: "just now",
        type: types[Math.floor(Math.random() * types.length)],
      };
      setItems((prev) => {
        const aged = prev.map((p) => (p.t === "just now" ? { ...p, t: "1m ago" } : p));
        return [fresh, ...aged].slice(0, 10);
      });
      setNewId(fresh.id);
    }, 5200);

    return () => clearInterval(id);
  }, []);

  return (
    <div>
      {items.map((a, i) => (
        <ActivityRow key={a.id} a={a} i={i} isNew={a.id === newId} />
      ))}
    </div>
  );
}
