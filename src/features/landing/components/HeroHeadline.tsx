"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Star from "@/components/ui/Star";

export default function HeroHeadline() {
  const t = useTranslations("hero");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const r = requestAnimationFrame(() =>
      requestAnimationFrame(() => setShown(true))
    );
    return () => cancelAnimationFrame(r);
  }, []);

  const line = (delay: number): React.CSSProperties => ({
    display: "block",
    transition: `transform .85s cubic-bezier(.16,.84,.34,1) ${delay}s, opacity .6s ease ${delay}s`,
    transform: shown ? "translateY(0)" : "translateY(115%)",
    opacity: shown ? 1 : 0,
  });

  return (
    <h1
      className="display"
      style={{
        fontSize: "clamp(38px, 5vw, 64px)",
        lineHeight: 1.06,
        letterSpacing: "-0.02em",
        fontWeight: 600,
        margin: "0 0 22px",
      }}
    >
      <span style={{ display: "block", overflow: "hidden", paddingBottom: "0.04em" }}>
        <span style={line(0.05)}>{t("headline1")}</span>
      </span>
      <span style={{ display: "block", overflow: "hidden", paddingBottom: "0.04em" }}>
        <span style={line(0.18)}>{t("headline2")}</span>
      </span>
      <span style={{ display: "block", overflow: "visible", paddingBottom: "0.04em" }}>
        <span style={{ ...line(0.32), position: "relative", marginTop: 6, display: "block" }}>
          <span
            className="script shimmer-text"
            style={{ fontSize: "1.12em", display: "inline-block" }}
          >
            {t("headline3")}
          </span>
          <svg
            width="100%"
            height="20"
            viewBox="0 0 260 20"
            preserveAspectRatio="none"
            style={{ position: "absolute", left: 0, bottom: "-0.16em", overflow: "visible" }}
          >
            <path
              d="M4 13 C 70 4, 150 4, 256 11"
              fill="none"
              stroke="var(--mustard)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="260"
              strokeDashoffset={shown ? 0 : 260}
              style={{ transition: "stroke-dashoffset 1s cubic-bezier(.6,0,.2,1) 1.1s" }}
            />
          </svg>
          <span
            style={{
              position: "absolute",
              top: "-0.25em",
              right: "-0.55em",
              transition: "transform .5s cubic-bezier(.3,1.5,.5,1) 1.5s, opacity .4s ease 1.5s",
              transform: shown ? "scale(1)" : "scale(0)",
              opacity: shown ? 1 : 0,
              display: "inline-block",
            }}
          >
            <Star size={22} twinkle />
          </span>
        </span>
      </span>
    </h1>
  );
}
