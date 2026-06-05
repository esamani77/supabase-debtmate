interface Props {
  id?: string;
  variant?: "error" | "success";
  children: React.ReactNode;
}

export default function FormAlert({ id, variant = "error", children }: Props) {
  const isError = variant === "error";
  return (
    <div
      id={id}
      role="alert"
      style={{
        background: isError ? "var(--neg-soft)" : "var(--pos-soft)",
        color: isError ? "var(--neg)" : "var(--pos)",
        border: `1.5px solid ${isError ? "var(--neg)" : "var(--pos)"}`,
        borderRadius: 10,
        padding: "10px 12px",
        fontSize: 13,
        margin: isError ? "12px 0 2px" : "0 0 14px",
        lineHeight: 1.45,
      }}
    >
      {children}
    </div>
  );
}
