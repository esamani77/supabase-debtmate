"use client";

export default function FlowDiagram() {
  return (
    <div style={{ position: "relative", height: 96 }}>
      <svg
        viewBox="0 0 320 96"
        width="100%"
        height="96"
        style={{ display: "block" }}
      >
        <path
          id="dm-arc"
          d="M 44 60 C 110 6, 210 6, 276 60"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />
        <path
          d="M 44 60 C 110 6, 210 6, 276 60"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          className="flow-dash"
          opacity="0.9"
        />
      </svg>
      <div style={{ position: "absolute", left: 28, top: 46, ...nodeStyle("gold") }}>RK</div>
      <div style={{ position: "absolute", right: 28, top: 46, ...nodeStyle("primary") }}>AR</div>
      <div
        className="mono"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          fontSize: 11,
          fontWeight: 600,
          padding: "3px 8px",
          borderRadius: 999,
          background: "var(--primary)",
          color: "#fff",
          whiteSpace: "nowrap",
          boxShadow: "var(--shadow-md)",
          offsetPath: "path('M 44 60 C 110 6, 210 6, 276 60')",
          animation: "travel 3.4s cubic-bezier(.5,0,.5,1) infinite",
          transform: "translate(-50%,-50%)",
        }}
      >
        $45.00
      </div>
    </div>
  );
}

function nodeStyle(tone: "gold" | "primary") {
  const map = {
    gold: ["var(--gold-soft)", "var(--gold)"],
    primary: ["var(--primary-soft)", "var(--primary)"],
  };
  const [bg, fg] = map[tone];
  return {
    width: 32,
    height: 32,
    borderRadius: 999,
    background: bg,
    color: fg,
    display: "grid",
    placeItems: "center",
    fontSize: 12,
    fontWeight: 700,
    border: "2px solid var(--card)",
    boxShadow: "var(--shadow-sm)",
  };
}
