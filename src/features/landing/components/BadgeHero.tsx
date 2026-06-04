"use client";

import Image from "next/image";
import Star from "@/components/ui/Star";
import TxChip from "./TxChip";

export default function BadgeHero() {
  return (
    <div
      className="wiggle-host"
      style={{
        position: "relative",
        display: "grid",
        placeItems: "center",
        padding: "10px 0",
      }}
    >
      <div
        className="speedlines"
        style={{ width: 220, height: 130, left: -10, top: 40, transform: "scaleX(-1)" }}
      />
      <Star size={26} twinkle delay="0s" style={{ position: "absolute", top: 8, left: 30, opacity: 0.9 }} />
      <Star size={16} twinkle delay="1.1s" style={{ position: "absolute", top: 60, left: 6, color: "var(--seafoam)" }} />
      <Star size={20} twinkle delay="0.5s" style={{ position: "absolute", bottom: 30, right: 24, color: "var(--primary)" }} />
      <Star size={13} twinkle delay="1.7s" style={{ position: "absolute", top: 18, right: 60, color: "var(--mustard)" }} />
      <div
        className="bob wiggle card"
        style={{
          position: "relative",
          width: "min(440px, 90%)",
          padding: 10,
          borderRadius: 20,
          background: "var(--surface)",
          boxShadow: "var(--shadow-hard)",
          overflow: "hidden",
          transition: "transform .3s ease",
        }}
      >
        <Image
          src="/debtmate-badge.png"
          alt="DebtMate — peer to peer debt tracker"
          width={440}
          height={300}
          style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }}
          priority
        />
      </div>
      <TxChip label="Repayment" amount={45} ccy="USD" tone="accent" delay="0s" style={{ top: 20, right: -6, zIndex: 3 }} />
      <TxChip label="Split · dinner" amount={2400000} ccy="IRR" tone="gold" delay="1.2s" style={{ bottom: 24, left: -10, zIndex: 3 }} />
    </div>
  );
}
