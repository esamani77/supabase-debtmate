"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Icons } from "@/components/ui/Icon";
import AuthShell from "./AuthShell";
import ModeToggle from "./ModeToggle";
import FormAlert from "./FormAlert";
import PasswordField from "./PasswordField";
import { useSignIn } from "../hooks";
import type { AuthMode } from "../types";

export default function LoginForm({ locale }: { locale: string }) {
  const t = useTranslations("auth.login");
  const router = useRouter();
  const signIn = useSignIn();

  const [mode, setMode] = useState<AuthMode>("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [burst, setBurst] = useState(false);

  function switchMode(m: AuthMode) {
    setMode(m);
    setIdentifier("");
    setError("");
  }

  function submit(e: React.SubmitEvent<HTMLFormElement>) {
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
    signIn.mutate(
      { mode, identifier, password },
      {
        onSuccess: () => {
          setBurst(true);
          setTimeout(() => router.push(`/${locale}/dashboard/tracker`), 850);
        },
        onError: () => setError(t("errorInvalid")),
      }
    );
  }

  return (
    <AuthShell locale={locale} backHref={`/${locale}`} backLabel={t("back")} burst={burst}>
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
          />
        </div>

        <PasswordField
          id="password"
          value={password}
          onChange={setPassword}
          label={t("passwordLabel")}
          placeholder={t("passwordPlaceholder")}
          autoComplete="current-password"
          ariaDescribedBy={error ? "login-error" : undefined}
          showLabel={t("showPassword")}
          hideLabel={t("hidePassword")}
        />

        {error && <FormAlert id="login-error">{error}</FormAlert>}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={signIn.isPending}
          style={{
            width: "100%",
            height: 46,
            marginTop: 18,
            fontSize: 15,
            opacity: signIn.isPending ? 0.85 : 1,
          }}
        >
          {signIn.isPending ? t("signingIn") : t("signIn")}
          {!signIn.isPending && <Icons.arrowRight size={17} />}
        </button>
      </form>

      <p
        style={{
          textAlign: "center",
          color: "var(--muted-foreground)",
          fontSize: 12,
          margin: "20px 0 0",
          lineHeight: 1.5,
        }}
      >
        {t("noAccount")}{" "}
        <a
          href={`/${locale}/auth/register`}
          style={{ color: "var(--primary)", fontWeight: 700 }}
        >
          {t("register")}
        </a>
      </p>
    </AuthShell>
  );
}
