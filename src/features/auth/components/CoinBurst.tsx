"use client";

const coinBurst = Array.from({ length: 12 }).map((_, i) => {
  const ang = (i / 12) * Math.PI * 2 + 0.3;
  const dist = 70 + (i % 3) * 22;
  return {
    x: Math.cos(ang) * dist,
    y: Math.sin(ang) * dist,
    s: 12 + (i % 3) * 5,
    c: (["var(--mustard)", "var(--primary)", "var(--seafoam)"] as const)[i % 3],
    d: (i % 4) * 0.04,
  };
});

export default function CoinBurst() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}
    >
      {coinBurst.map((co, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: co.s,
            height: co.s,
            borderRadius: 999,
            background: co.c,
            border: "1.5px solid var(--charcoal)",
            color: "var(--charcoal)",
            display: "grid",
            placeItems: "center",
            fontSize: co.s * 0.5,
            fontWeight: 800,
            fontFamily: "var(--font-mono)",
            // @ts-expect-error CSS custom properties
            "--tx": co.x + "px",
            "--ty": co.y + "px",
            animation: `burstout .85s cubic-bezier(.2,.8,.3,1) ${co.d}s both`,
          }}
        >
          $
        </span>
      ))}
    </div>
  );
}
