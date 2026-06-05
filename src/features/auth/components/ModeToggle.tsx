import type { AuthMode } from "../types";

interface Props {
  mode: AuthMode;
  onChange: (mode: AuthMode) => void;
  labels: Record<AuthMode, string>;
  disabledModes?: AuthMode[];
}

export default function ModeToggle({ mode, onChange, labels, disabledModes = [] }: Props) {
  return (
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
      {(["email", "phone"] as const).map((m) => {
        const isDisabled = disabledModes.includes(m);
        const isActive = mode === m;
        return (
          <button
            key={m}
            type="button"
            disabled={isDisabled}
            onClick={() => !isDisabled && onChange(m)}
            style={{
              flex: 1,
              height: 34,
              borderRadius: 999,
              border: "1.5px solid " + (isActive ? "var(--charcoal)" : "transparent"),
              fontSize: 13.5,
              fontWeight: 700,
              textTransform: "capitalize",
              transition: "all .14s ease",
              background: isActive ? "var(--paper)" : "transparent",
              color: isDisabled ? "var(--border-soft)" : isActive ? "var(--foreground)" : "var(--muted-foreground)",
              boxShadow: isActive ? "2px 2px 0 var(--charcoal)" : "none",
              cursor: isDisabled ? "not-allowed" : "pointer",
            }}
          >
            {labels[m]}
          </button>
        );
      })}
    </div>
  );
}
