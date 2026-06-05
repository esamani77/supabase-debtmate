"use client";

import Image from "next/image";
import { Icons } from "@/components/ui/Icon";
import GlowField from "@/components/GlowField";
import Halftone from "@/components/Halftone";
import CoinBurst from "./CoinBurst";

interface Props {
  locale: string;
  backHref: string;
  backLabel: string;
  burst?: boolean;
  children: React.ReactNode;
}

export default function AuthShell({
  locale,
  backHref,
  backLabel,
  burst = false,
  children,
}: Props) {
  const isRtl = locale === "fa";

  return (
    <div
      className="grain"
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(120% 120% at 50% -10%, var(--canvas-top), var(--canvas-bot))",
      }}
    >
      <GlowField />
      <Halftone />

      <div style={{ position: "relative", zIndex: 2, padding: "20px 24px" }}>
        <a href={backHref} className="btn btn-ghost" style={{ height: 40 }}>
          <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
            <Icons.arrowRight size={15} />
          </span>{" "}
          {backLabel}
        </a>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          flex: 1,
          display: "grid",
          placeItems: "center",
          padding: "0 24px 70px",
        }}
      >
        <div className="rise" style={{ width: "100%", maxWidth: 408 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: -34,
              position: "relative",
              zIndex: 3,
            }}
          >
            <div style={{ position: "relative" }}>
              {burst && <CoinBurst />}
              <div
                className={burst ? undefined : "floaty"}
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 999,
                  border: "2.5px solid var(--charcoal)",
                  overflow: "hidden",
                  background: "var(--teal)",
                  boxShadow: "var(--shadow-hard-sm)",
                  transform: burst ? "scale(1.12) rotate(-6deg)" : "none",
                  transition: "transform .4s cubic-bezier(.3,1.4,.5,1)",
                }}
              >
                <Image
                  src="/debtmate-cat.png"
                  alt="DebtMate"
                  width={76}
                  height={76}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="card card-pop" style={{ padding: "46px 34px 30px" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
