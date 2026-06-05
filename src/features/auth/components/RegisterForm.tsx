"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Icons } from "@/components/ui/Icon";
import AuthShell from "./AuthShell";
import ModeToggle from "./ModeToggle";
import FormAlert from "./FormAlert";
import PasswordField from "./PasswordField";
import { useSendOtp, useVerifyAndRegister } from "../hooks";
import type { AuthMode } from "../types";

export default function RegisterForm({ locale }: { locale: string }) {
  const t = useTranslations("auth.register");
  const router = useRouter();
  const sendOtp = useSendOtp();
  const verifyAndRegister = useVerifyAndRegister();

  const [mode, setMode] = useState<AuthMode>("email");
  const [target, setTarget] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<"id" | "verify">("id");
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  function switchMode(m: AuthMode) {
    setMode(m);
    setTarget("");
    setOtp("");
    setStep("id");
    setError("");
    setOtpSent(false);
  }

  function handleSendOtp(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!target.trim()) return;
    setError("");
    sendOtp.mutate(
      { target, mode },
      {
        onSuccess: () => {
          setOtpSent(true);
          setStep("verify");
        },
        onError: (err) =>
          setError(err instanceof Error ? err.message : "Failed to send OTP."),
      }
    );
  }

  function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (password.length < 8) {
      setError(t("errorPassword"));
      return;
    }
    setError("");
    verifyAndRegister.mutate(
      { method: mode, target, password, otp },
      {
        onSuccess: () => router.push(`/${locale}/dashboard`),
        onError: (err) => {
          const msg = err instanceof Error ? err.message : "";
          if (msg.includes("already")) {
            setError(mode === "email" ? t("errorEmailTaken") : t("errorPhoneTaken"));
          } else if (
            msg.toLowerCase().includes("otp") ||
            msg.toLowerCase().includes("token")
          ) {
            setError(t("errorInvalidOtp"));
          } else {
            setError(msg || "Registration failed.");
          }
        },
      }
    );
  }

  return (
    <AuthShell
      locale={locale}
      backHref={`/${locale}/auth/login`}
      backLabel={t("back")}
    >
      <h1
        className="display"
        style={{
          fontSize: 26,
          fontWeight: 600,
          textAlign: "center",
          margin: "0 0 4px",
          letterSpacing: "-0.01em",
        }}
      >
        {t("title")}
      </h1>
      <p
        style={{
          textAlign: "center",
          color: "var(--muted-foreground)",
          fontSize: 14,
          margin: "0 0 24px",
        }}
      >
        {t("sub")}
      </p>

      <ModeToggle
        mode={mode}
        onChange={switchMode}
        labels={{ email: t("email"), phone: t("phone") }}
        disabledModes={["phone"]}
      />

      {step === "id" ? (
        <form onSubmit={handleSendOtp} noValidate>
          <div style={{ marginBottom: 14 }}>
            <label
              htmlFor="target"
              style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}
            >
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
          {error && <FormAlert>{error}</FormAlert>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={sendOtp.isPending}
            style={{ width: "100%", height: 46, marginTop: 18, fontSize: 15 }}
          >
            {sendOtp.isPending ? t("sendingOtp") : t("sendOtp")}
            {!sendOtp.isPending && <Icons.arrowRight size={17} />}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} noValidate>
          {otpSent && (
            <FormAlert variant="success">{t("errorOtpSent")}</FormAlert>
          )}
          <div style={{ marginBottom: 14 }}>
            <label
              htmlFor="otp"
              style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}
            >
              {t("otpLabel")}
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="dm-input mono"
              placeholder={t("otpPlaceholder")}
              maxLength={6}
              autoComplete="one-time-code"
            />
          </div>
          <PasswordField
            id="reg-password"
            value={password}
            onChange={setPassword}
            label={t("passwordLabel")}
            placeholder={t("passwordPlaceholder")}
            autoComplete="new-password"
            showLabel={t("showPassword")}
            hideLabel={t("hidePassword")}
          />
          {error && <FormAlert>{error}</FormAlert>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={verifyAndRegister.isPending}
            style={{ width: "100%", height: 46, marginTop: 18, fontSize: 15 }}
          >
            {verifyAndRegister.isPending ? t("registering") : t("register")}
            {!verifyAndRegister.isPending && <Icons.arrowRight size={17} />}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("id");
              setError("");
            }}
            style={{
              width: "100%",
              height: 38,
              marginTop: 8,
              background: "transparent",
              border: "none",
              color: "var(--muted-foreground)",
              fontSize: 12.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
              <Icons.arrowRight size={13} />
            </span>
            {t("back")}
          </button>
        </form>
      )}

      <p
        style={{
          textAlign: "center",
          color: "var(--muted-foreground)",
          fontSize: 12,
          margin: "16px 0 0",
        }}
      >
        {t("haveAccount")}{" "}
        <a
          href={`/${locale}/auth/login`}
          style={{ color: "var(--primary)", fontWeight: 700 }}
        >
          {t("signIn")}
        </a>
      </p>
    </AuthShell>
  );
}
