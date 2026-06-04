"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Icons } from "@/components/ui/Icon";
import GlowField from "@/components/GlowField";
import Halftone from "@/components/Halftone";
import { sendOtp, register } from "../api";
import axios from "axios";

export default function RegisterForm({ locale }: { locale: string }) {
  const t = useTranslations("auth.register");
  const router = useRouter();

  const [mode, setMode] = useState<"email" | "phone">("email");
  const [target, setTarget] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [step, setStep] = useState<"id" | "verify">("id");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");

  const isRtl = locale === "fa";

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOtpSuccess("");
    if (!target.trim()) return;
    setLoading(true);
    try {
      await sendOtp(target, mode);
      setOtpSuccess(t("errorOtpSent"));
      setStep("verify");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error ?? "Failed to send OTP.");
      } else {
        setError("Failed to send OTP.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError(t("errorPassword"));
      return;
    }
    setLoading(true);
    try {
      await register({ method: mode, target, password, otp });
      // Auto-login after register
      const result = await signIn("credentials", {
        method: mode,
        target,
        password,
        redirect: false,
      });
      if (result?.error) {
        router.push(`/${locale}/auth/login`);
        return;
      }
      router.push(`/${locale}/dashboard`);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg = err.response?.data?.error ?? "";
        if (msg.includes("already")) {
          setError(mode === "email" ? t("errorEmailTaken") : t("errorPhoneTaken"));
        } else if (msg.includes("OTP") || msg.includes("otp")) {
          setError(t("errorInvalidOtp"));
        } else {
          setError(msg || "Registration failed.");
        }
      } else {
        setError("Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  function switchMode(m: "email" | "phone") {
    setMode(m);
    setTarget("");
    setOtp("");
    setStep("id");
    setError("");
    setOtpSuccess("");
  }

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
        <a href={`/${locale}/auth/login`} className="btn btn-ghost" style={{ height: 40 }}>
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
          {/* Mascot */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: -34, position: "relative", zIndex: 3 }}>
            <div
              className="floaty"
              style={{ width: 76, height: 76, borderRadius: 999, border: "2.5px solid var(--charcoal)", overflow: "hidden", background: "var(--teal)", boxShadow: "var(--shadow-hard-sm)" }}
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

          <div className="card card-pop" style={{ padding: "46px 34px 30px" }}>
            <h1 className="display" style={{ fontSize: 26, fontWeight: 600, textAlign: "center", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
              {t("title")}
            </h1>
            <p style={{ textAlign: "center", color: "var(--muted-foreground)", fontSize: 14, margin: "0 0 24px" }}>
              {t("sub")}
            </p>

            {/* Mode toggle */}
            <div style={{ display: "flex", gap: 5, padding: 5, background: "var(--muted)", borderRadius: 999, marginBottom: 18, border: "1.5px solid var(--border-soft)" }}>
              {(["email", "phone"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  style={{
                    flex: 1, height: 34, borderRadius: 999,
                    border: "1.5px solid " + (mode === m ? "var(--charcoal)" : "transparent"),
                    fontSize: 13.5, fontWeight: 700, textTransform: "capitalize", transition: "all .14s ease",
                    background: mode === m ? "var(--paper)" : "transparent",
                    color: mode === m ? "var(--foreground)" : "var(--muted-foreground)",
                    boxShadow: mode === m ? "2px 2px 0 var(--charcoal)" : "none",
                  }}
                >
                  {t(m)}
                </button>
              ))}
            </div>

            {step === "id" ? (
              <form onSubmit={handleSendOtp} noValidate>
                <div style={{ marginBottom: 14 }}>
                  <label htmlFor="target" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    {mode === "email" ? t("emailLabel") : t("phoneLabel")}
                  </label>
                  <input
                    id="target"
                    type={mode === "email" ? "email" : "tel"}
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="dm-input"
                    placeholder={mode === "email" ? t("emailPlaceholder") : t("phonePlaceholder")}
                    autoComplete={mode === "email" ? "email" : "tel"}
                  />
                </div>
                {error && (
                  <div role="alert" style={{ background: "var(--neg-soft)", color: "var(--neg)", border: "1.5px solid var(--neg)", borderRadius: 10, padding: "10px 12px", fontSize: 13, margin: "12px 0 2px" }}>
                    {error}
                  </div>
                )}
                <button type="submit" className="btn btn-primary" disabled={loading}
                  style={{ width: "100%", height: 46, marginTop: 18, fontSize: 15 }}>
                  {loading ? t("sendingOtp") : t("sendOtp")} {!loading && <Icons.arrowRight size={17} />}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} noValidate>
                {otpSuccess && (
                  <div style={{ background: "var(--pos-soft)", color: "var(--pos)", border: "1.5px solid var(--pos)", borderRadius: 10, padding: "10px 12px", fontSize: 13, marginBottom: 14 }}>
                    {otpSuccess}
                  </div>
                )}
                <div style={{ marginBottom: 14 }}>
                  <label htmlFor="otp" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    {t("otpLabel")}
                  </label>
                  <input id="otp" type="text" value={otp} onChange={(e) => setOtp(e.target.value)}
                    className="dm-input mono" placeholder={t("otpPlaceholder")} maxLength={6} autoComplete="one-time-code" />
                </div>
                <div style={{ marginBottom: 8 }}>
                  <label htmlFor="reg-password" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    {t("passwordLabel")}
                  </label>
                  <div style={{ position: "relative" }}>
                    <input id="reg-password" type={show ? "text" : "password"} value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="dm-input" placeholder={t("passwordPlaceholder")} style={{ paddingRight: 44 }} autoComplete="new-password" />
                    <button type="button" onClick={() => setShow((s) => !s)}
                      style={{ position: "absolute", right: 7, top: 7, width: 34, height: 34, border: "none", background: "transparent", color: "var(--muted-foreground)", display: "grid", placeItems: "center", borderRadius: 8 }}>
                      {show ? <Icons.eyeOff size={17} /> : <Icons.eye size={17} />}
                    </button>
                  </div>
                </div>
                {error && (
                  <div role="alert" style={{ background: "var(--neg-soft)", color: "var(--neg)", border: "1.5px solid var(--neg)", borderRadius: 10, padding: "10px 12px", fontSize: 13, margin: "12px 0 2px" }}>
                    {error}
                  </div>
                )}
                <button type="submit" className="btn btn-primary" disabled={loading}
                  style={{ width: "100%", height: 46, marginTop: 18, fontSize: 15 }}>
                  {loading ? t("registering") : t("register")} {!loading && <Icons.arrowRight size={17} />}
                </button>
                <button type="button" onClick={() => { setStep("id"); setError(""); }}
                  style={{ width: "100%", height: 38, marginTop: 8, background: "transparent", border: "none", color: "var(--muted-foreground)", fontSize: 12.5 }}>
                  ← {t("back")}
                </button>
              </form>
            )}

            <p style={{ textAlign: "center", color: "var(--muted-foreground)", fontSize: 12, margin: "16px 0 0" }}>
              {t("haveAccount")}{" "}
              <a href={`/${locale}/auth/login`} style={{ color: "var(--primary)", fontWeight: 700 }}>
                {t("signIn")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
