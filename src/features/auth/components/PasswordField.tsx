"use client";

import { useState } from "react";
import { Icons } from "@/components/ui/Icon";

interface Props {
  id: string;
  value: string;
  onChange: (v: string) => void;
  label: string;
  placeholder: string;
  autoComplete?: string;
  ariaDescribedBy?: string;
  showLabel: string;
  hideLabel: string;
}

export default function PasswordField({
  id,
  value,
  onChange,
  label,
  placeholder,
  autoComplete = "current-password",
  ariaDescribedBy,
  showLabel,
  hideLabel,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ marginBottom: 8 }}>
      <label
        htmlFor={id}
        style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={ariaDescribedBy}
          autoComplete={autoComplete}
          className="dm-input"
          placeholder={placeholder}
          style={{ paddingRight: 44 }}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? hideLabel : showLabel}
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
  );
}
