"use client";

import { useTranslations } from "next-intl";
import LandingNav from "./LandingNav";
import HeroHeadline from "./HeroHeadline";
import CoinRain from "./CoinRain";
import BadgeHero from "./BadgeHero";
import ConsolePanel from "./ConsolePanel";
import MarqueeSection from "./MarqueeSection";
import FeatureCard from "./FeatureCard";
import SplitShowcase from "./SplitShowcase";
import Reveal from "@/components/animations/Reveal";
import Star from "@/components/ui/Star";
import GlowField from "@/components/GlowField";
import Halftone from "@/components/Halftone";
import FlowDiagram from "@/components/animations/FlowDiagram";
import { Icons } from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { BOT_URL } from "@/lib/config";

export default function LandingPage({ locale }: { locale: string }) {
  const th = useTranslations("hero");
  const tp = useTranslations("peek");
  const tf = useTranslations("features");
  const tfl = useTranslations("flow");
  const tc = useTranslations("cta");
  const tft = useTranslations("footer");
  const isRtl = locale === "fa";

  return (
    <div
      className="landing-scroll"
      style={{ height: "100vh", overflow: "auto", position: "relative" }}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <LandingNav locale={locale} />

      {/* ── HERO ─────────────────────────────────── */}
      <section
        className="grain"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "radial-gradient(120% 120% at 70% -10%, var(--canvas-top), var(--canvas-bot))",
        }}
      >
        <GlowField />
        <Halftone />
        <CoinRain />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: "0 auto", padding: "0 32px" }}>
          <div
            className="hero-grid"
            style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 48, alignItems: "center", padding: "56px 0 80px" }}
          >
            <div>
              <div className="badge rise" style={{ marginBottom: 24 }}>
                <Star size={13} twinkle /> {th("badge")}
              </div>
              <HeroHeadline />
              <p className="rise" style={{ fontSize: 18.5, lineHeight: 1.6, color: "var(--muted-foreground)", margin: "0 0 30px", maxWidth: 470, animationDelay: ".1s" }}>
                {th("sub")}
              </p>
              <div className="rise" style={{ display: "flex", gap: 12, flexWrap: "wrap", animationDelay: ".15s" }}>
                <a className="btn btn-primary" href={`/${locale}/auth/login`} style={{ height: 50, padding: "0 26px", fontSize: 15.5 }}>
                  {th("openConsole")} <Icons.arrowRight size={18} />
                </a>
                <a className="btn btn-ghost" href="#flow" style={{ height: 50, padding: "0 24px", fontSize: 15.5 }}>
                  {th("seeInMotion")}
                </a>
              </div>
              <div className="rise" style={{ display: "flex", gap: 28, marginTop: 38, animationDelay: ".2s", flexWrap: "wrap" }}>
                {[
                  [th("stat1Value"), th("stat1Label")],
                  [th("stat2Value"), th("stat2Label")],
                  [th("stat3Value"), th("stat3Label")],
                ].map(([v, l], i) => (
                  <div key={i}>
                    <div className="mono" style={{ fontSize: 25, fontWeight: 700, letterSpacing: "-0.02em" }}>{v}</div>
                    <div style={{ fontSize: 12.5, color: "var(--muted-foreground)", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rise" style={{ animationDelay: ".1s" }}>
              <BadgeHero />
            </div>
          </div>
        </div>
        <MarqueeSection />
      </section>

      {/* ── PEEK INSIDE ──────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "84px 32px 40px" }}>
        <div className="peek-grid" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "center" }}>
          <Reveal>
            <div className="label-xs" style={{ marginBottom: 14 }}>{tp("eyebrow")}</div>
            <h2 className="display" style={{ fontSize: "clamp(28px,3.4vw,42px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 14px", lineHeight: 1.08 }}>
              {tp("title")}
            </h2>
            <p style={{ fontSize: 16.5, color: "var(--muted-foreground)", lineHeight: 1.6, margin: "0 0 22px", maxWidth: 440 }}>
              {tp("body")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {([["trendUp", tp("metric1")], ["receipt", tp("metric2")], ["splits", tp("metric3")]] as const).map(([ic, tx], i) => {
                const Ico = Icons[ic as keyof typeof Icons];
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15 }}>
                    <span style={{ width: 32, height: 32, borderRadius: 9, background: "var(--paper)", border: "1.5px solid var(--border)", color: "var(--primary)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <Ico size={16} />
                    </span>
                    {tx}
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={120} style={{ position: "relative" }}>
            <ConsolePanel />
          </Reveal>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────── */}
      <section id="features" style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 32px 40px" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Star size={16} twinkle />
            <div className="label-xs">{tf("eyebrow")}</div>
          </div>
          <h2 className="display" style={{ fontSize: "clamp(28px,3.4vw,42px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 12px", maxWidth: 620, lineHeight: 1.08 }}>
            {tf("title")}
          </h2>
          <p style={{ fontSize: 16.5, color: "var(--muted-foreground)", maxWidth: 540, margin: "0 0 40px", lineHeight: 1.6 }}>
            {tf("body")}
          </p>
        </Reveal>
        <div className="feat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          <Reveal delay={0}>
            <FeatureCard icon="users" tone="primary" title={tf("card1Title")} body={tf("card1Body")} points={[tf("card1p1"), tf("card1p2"), tf("card1p3")]} />
          </Reveal>
          <Reveal delay={90}>
            <FeatureCard icon="receipt" tone="accent" title={tf("card2Title")} body={tf("card2Body")} points={[tf("card2p1"), tf("card2p2"), tf("card2p3")]} />
          </Reveal>
          <Reveal delay={180}>
            <FeatureCard icon="splits" tone="gold" title={tf("card3Title")} body={tf("card3Body")} points={[tf("card3p1"), tf("card3p2"), tf("card3p3")]} />
          </Reveal>
        </div>
      </section>

      {/* ── FLOW ─────────────────────────────────── */}
      <section id="flow" style={{ position: "relative", overflow: "hidden", marginTop: 40 }}>
        <div style={{ position: "absolute", inset: 0, background: "var(--paper)", borderTop: "1.5px solid var(--border)", borderBottom: "1.5px solid var(--border)", zIndex: 0 }} />
        <Halftone />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: "0 auto", padding: "80px 32px" }}>
          <div className="flow-head" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
            <Reveal>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <Star size={16} twinkle style={{ color: "var(--seafoam)" }} />
                <div className="label-xs">{tfl("eyebrow")}</div>
              </div>
              <h2 className="display" style={{ fontSize: "clamp(26px,3vw,38px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 14px", lineHeight: 1.1 }}>
                {tfl("title1")}<br />
                <span className="script" style={{ color: "var(--primary)" }}>{tfl("title2")}</span>
              </h2>
              <p style={{ fontSize: 16, color: "var(--muted-foreground)", lineHeight: 1.6, margin: "0 0 22px", maxWidth: 420 }}>
                {tfl("body")}
              </p>
              <div style={{ position: "relative" }}><FlowDiagram /></div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card card-pop" style={{ padding: 30 }}>
                <SplitShowcase />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "80px 32px" }}>
        <Reveal>
          <div
            className="grain"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 22,
              padding: "60px 48px",
              textAlign: "center",
              background: "var(--primary)",
              color: "#fdf8ec",
              border: "1.5px solid var(--charcoal)",
              boxShadow: "var(--shadow-hard)",
            }}
          >
            <Halftone style={{ opacity: 0.8 }} />
            <Star size={28} twinkle delay="0.4s" style={{ position: "absolute", top: 26, left: 40, color: "#fdf8ec", opacity: 0.5 }} />
            <Star size={20} twinkle style={{ position: "absolute", bottom: 30, right: 56, color: "var(--mustard)" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <h2 className="display" style={{ fontSize: "clamp(28px,3.6vw,46px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 14px" }}>
                {tc("title")}
              </h2>
              <p style={{ fontSize: 17, opacity: 0.92, maxWidth: 460, margin: "0 auto 28px", lineHeight: 1.6 }}>
                {tc("body")}
              </p>
              <a
                href={`/${locale}/auth/login`}
                className="btn"
                style={{ height: 52, padding: "0 30px", fontSize: 16, background: "#fdf8ec", color: "var(--primary)", border: "1.5px solid var(--charcoal)", boxShadow: "3px 3px 0 var(--charcoal)", display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                {tc("signIn")} <Icons.arrowRight size={18} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ───────────────────────────────── */}
      <footer style={{ borderTop: "1.5px solid var(--border)", background: "var(--paper)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "26px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <Logo size={20} sub="" />
          <span style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{tft("copyright")}</span>
          <span className="mono" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>panel v1.0.0</span>
        </div>
      </footer>
    </div>
  );
}
