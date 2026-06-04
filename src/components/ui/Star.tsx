"use client";

import { CSSProperties } from "react";

export default function Star({
  size = 18,
  style,
  twinkle,
  delay,
}: {
  size?: number;
  style?: CSSProperties;
  twinkle?: boolean;
  delay?: string;
}) {
  return (
    <svg
      className={"star" + (twinkle ? " twinkle" : "")}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ animationDelay: delay ?? "0s", flexShrink: 0, ...style }}
    >
      <path d="M12 0 C 13 7, 17 11, 24 12 C 17 13, 13 17, 12 24 C 11 17, 7 13, 0 12 C 7 11, 11 7, 12 0 Z" />
    </svg>
  );
}
