import type { SplitStatus } from "../types";

const STATUS_CONFIG: Record<SplitStatus, { label: string; bg: string; fg: string; dot: string }> = {
  DRAFT: {
    label: "Draft",
    bg: "var(--gold-soft)",
    fg: "var(--gold)",
    dot: "var(--gold)",
  },
  CALCULATED: {
    label: "Calculated",
    bg: "var(--teal-soft)",
    fg: "var(--teal)",
    dot: "var(--teal)",
  },
  SHARED: {
    label: "Shared",
    bg: "var(--pos-soft)",
    fg: "var(--pos)",
    dot: "var(--pos)",
  },
};

export default function SplitStatusBadge({ status }: { status: SplitStatus }) {
  const { label, bg, fg, dot } = STATUS_CONFIG[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 26,
        padding: "0 10px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        background: bg,
        color: fg,
        border: `1.5px solid ${fg}`,
        flexShrink: 0,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: 99, background: dot, flexShrink: 0 }} />
      {label}
    </span>
  );
}
