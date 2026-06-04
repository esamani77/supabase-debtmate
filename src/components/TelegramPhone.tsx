"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/lib/demoFlows";

interface TelegramPhoneProps {
  messages: Message[];
  lang?: "en" | "fa";
  headerName?: string;
}

function parseText(t: string) {
  return t.split("\n").flatMap((line, li, arr) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
      p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p
    );
    return li < arr.length - 1 ? [...parts, <br key={`br${li}`} />] : parts;
  });
}

function Bubble({ from, text, time, card, typing, btns }: Message) {
  if (typing) {
    return (
      <div className="typing">
        <span />
        <span />
        <span />
      </div>
    );
  }
  if (card) {
    return (
      <div className="msg bot card">
        <div className="card-head">
          {card.icon} {card.head}
        </div>
        <div className="card-body">
          {card.rows.map((r, i) => (
            <div className={`card-row${r.total ? " card-total" : ""}`} key={i}>
              <span>{r.k}</span>
              <b>{r.v}</b>
            </div>
          ))}
        </div>
        {card.btns && (
          <div className="card-btns">
            {card.btns.map((b, i) => (
              <div className="b" key={i}>
                {b}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <>
      <div className={`msg ${from === "me" ? "me" : "bot"}`}>
        <div>{text ? parseText(text) : null}</div>
        <div className="meta">
          {time || "9:41"}{" "}
          {from === "me" && <span className="check">✓✓</span>}
        </div>
      </div>
      {btns && (
        <div className="msg-btns">
          {btns.map((b, i) => (
            <div className={`b b${i}`} key={i}>
              {b}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function TelegramPhone({ messages, lang = "en", headerName }: TelegramPhoneProps) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="tg-status">
          <span className="time">9:41</span>
          <span className="icons">
            <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
              <path d="M1 8h2v3H1zm4-2h2v5H5zm4-2h2v7H9zm4-3h2v10h-2z" />
            </svg>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M.5 4a8 8 0 0 1 14 0M3 6.5a5 5 0 0 1 9 0M5.5 9a2 2 0 0 1 4 0" />
            </svg>
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor">
              <rect x=".7" y=".7" width="18" height="9.6" rx="2" strokeWidth="1" />
              <rect x="2.5" y="2.5" width="14.5" height="6" rx="1" fill="currentColor" />
              <rect x="20" y="3.5" width="1.5" height="4" rx=".7" fill="currentColor" />
            </svg>
          </span>
        </div>
        <div className="tg-header">
          <span className="tg-back">‹</span>
          <span className="tg-avatar" />
          <div>
            <div className="tg-name">{headerName || "DebtMate"}</div>
            <div className="tg-presence">{lang === "fa" ? "آنلاین" : "bot · online"}</div>
          </div>
          <div style={{ marginLeft: "auto", color: "#6aa9ec", fontSize: 18 }}>⋮</div>
        </div>
        <div className="tg-body" ref={bodyRef}>
          <div className="tg-day">{lang === "fa" ? "امروز" : "Today"}</div>
          {messages.map((m, i) => (
            <Bubble key={i} {...m} />
          ))}
        </div>
        <div className="tg-input">
          <div className="field">
            <span>{lang === "fa" ? "پیام" : "Message"}</span>
            <span style={{ fontSize: 16 }}>😊</span>
          </div>
          <div className="send">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
