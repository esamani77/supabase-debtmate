"use client";

const coins = [
  { l: "8%",  s: 26, d: "0s",   dur: "7s",  c: "var(--mustard)" },
  { l: "20%", s: 18, d: "1.4s", dur: "8.5s", c: "var(--primary)" },
  { l: "34%", s: 22, d: "3s",   dur: "7.6s", c: "var(--seafoam)" },
  { l: "62%", s: 16, d: "0.6s", dur: "9s",   c: "var(--mustard)" },
  { l: "76%", s: 24, d: "2.2s", dur: "8s",  c: "var(--primary)" },
  { l: "90%", s: 19, d: "4s",   dur: "7.2s", c: "var(--seafoam)" },
];

export default function CoinRain() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      {coins.map((co, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: co.l,
            bottom: -30,
            animation: `floatup ${co.dur} linear ${co.d} infinite`,
          }}
        >
          <div
            className="coinspin"
            style={{
              width: co.s,
              height: co.s,
              borderRadius: 999,
              background: co.c,
              border: "1.5px solid var(--charcoal)",
              display: "grid",
              placeItems: "center",
              color: "var(--charcoal)",
              fontSize: co.s * 0.5,
              fontWeight: 800,
              fontFamily: "var(--font-mono)",
            }}
          >
            $
          </div>
        </div>
      ))}
    </div>
  );
}
