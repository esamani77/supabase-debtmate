"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Icons } from "@/components/ui/Icon";
import GlowField from "@/components/GlowField";
import Halftone from "@/components/Halftone";
import CoinBurst from "./CoinBurst";

export default function LoginForm({ locale }: { locale: string }) {
  const t = useTranslations("auth.login");
  const router = useRouter();

  const [mode, setMode] = useState<"email" | "phone">("email");
  const [identifier, setIdentifier] = useState("admin@debtmate.app");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [burst, setBurst] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!identifier.trim()) {
      setError(mode === "email" ? t("errorEmail") : t("errorPhone"));
      return;
    }
    if (password.length < 6) {
      setError(t("errorPassword"));
      return;
    }
    setSubmitting(true);
    const result = await signIn("credentials", {
      method: mode,
      target: identifier,
      password,
      redirect: false,
    });
    setSubmitting(false);
    if (result?.error) {
      setError(t("errorInvalid"));
      return;
    }
    setBurst(true);
    setTimeout(() => router.push(`/${locale}/dashboard`), 850);
  }

  function switchMode(m: "email" | "phone") {
    setMode(m);
    setIdentifier(m === "email" ? "admin@debtmate.app" : "+98 912 000 0000");
    setError("");
  }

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
        background: "radial-gradient(120% 120% at 50% -10%, var(--canvas-top), var(--canvas-bot))",
      }}
    >
      <GlowField />
      <Halftone />

      <div style={{ position: "relative", zIndex: 2, padding: "20px 24px" }}>
        <a href={`/${locale}`} className="btn btn-ghost" style={{ height: 40 }}>
          <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
            <Icons.arrowRight size={15} />
          </span>{" "}
          {t("back")}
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
          {/* Mascot above card */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: -34, position: "relative", zIndex: 3 }}>
            <div style={{ position: "relative" }}>
              {burst && <CoinBurst />}
              <div
                className={burst ? "" : "floaty"}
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
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </div>

          <div className="card card-pop" style={{ padding: "46px 34px 30px" }}>
            <h1 className="display" style={{ fontSize: 26, fontWeight: 600, textAlign: "center", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
              {t("title")}
            </h1>
            <p style={{ textAlign: "center", color: "var(--muted-foreground)", fontSize: 14, margin: "0 0 24px" }}>
              {t("sub").split("DebtMate")[0]}
              <span className="script" style={{ color: "var(--primary)", fontSize: "1.15em" }}>DebtMate</span>
              {t("sub").split("DebtMate")[1]}
            </p>

            {/* Mode toggle */}
            <div
              style={{
                display: "flex",
                gap: 5,
                padding: 5,
                background: "var(--muted)",
                borderRadius: 999,
                marginBottom: 18,
                border: "1.5px solid var(--border-soft)",
              }}
            >
              {(["email", "phone"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  style={{
                    flex: 1,
                    height: 34,
                    borderRadius: 999,
                    border: "1.5px solid " + (mode === m ? "var(--charcoal)" : "transparent"),
                    fontSize: 13.5,
                    fontWeight: 700,
                    textTransform: "capitalize",
                    transition: "all .14s ease",
                    background: mode === m ? "var(--paper)" : "transparent",
                    color: mode === m ? "var(--foreground)" : "var(--muted-foreground)",
                    boxShadow: mode === m ? "2px 2px 0 var(--charcoal)" : "none",
                  }}
                >
                  {t(m)}
                </button>
              ))}
            </div>

            <form onSubmit={submit} noValidate>
              <div style={{ marginBottom: 14 }}>
                <label
                  htmlFor="identifier"
                  style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}
                >
                  {mode === "email" ? t("emailLabel") : t("phoneLabel")}
                </label>
                <input
                  id="identifier"
                  type={mode === "email" ? "email" : "tel"}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  aria-describedby={error ? "login-error" : undefined}
                  autoComplete={mode === "email" ? "email" : "tel"}
                  className="dm-input"
                  placeholder={mode === "email" ? t("emailPlaceholder") : t("phonePlaceholder")}
                  style={{ paddingRight: undefined }}
                />
              </div>

              <div style={{ marginBottom: 8 }}>
                <label
                  htmlFor="password"
                  style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}
                >
                  {t("passwordLabel")}
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="password"
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-describedby={error ? "login-error" : undefined}
                    autoComplete="current-password"
                    className="dm-input"
                    placeholder={t("passwordPlaceholder")}
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? t("hidePassword") : t("showPassword")}
                    style={{
                      position: "absolute",
                      right: 7,
                      top: 7,
                      width: 34,
                      height: 34,
                      border: "none",
                      background: "transparent",
                      color: "var(--muted-foreground)",
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 8,
                    }}
                  >
                    {show ? <Icons.eyeOff size={17} /> : <Icons.eye size={17} />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  id="login-error"
                  role="alert"
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                    background: "var(--neg-soft)",
                    color: "var(--neg)",
                    border: "1.5px solid var(--neg)",
                    borderRadius: 10,
                    padding: "10px 12px",
                    fontSize: 13,
                    margin: "12px 0 2px",
                    lineHeight: 1.45,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ width: "100%", height: 46, marginTop: 18, fontSize: 15, opacity: submitting ? 0.85 : 1 }}
              >
                {submitting ? t("signingIn") : t("signIn")}
                {!submitting && <Icons.arrowRight size={17} />}
              </button>
            </form>

            <p style={{ textAlign: "center", color: "var(--muted-foreground)", fontSize: 12, margin: "20px 0 0", lineHeight: 1.5 }}>
              {t("noAccount")}{" "}
              <a href={`/${locale}/auth/register`} style={{ color: "var(--primary)", fontWeight: 700 }}>
                {t("register")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
