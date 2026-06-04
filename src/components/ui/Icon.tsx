"use client";

import { ReactNode } from "react";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

function Svg({
  children,
  size = 18,
  sw = 1.75,
  ...rest
}: {
  children: ReactNode;
  size?: number;
  sw?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, ...(rest.style ?? {}) }}
      className={rest.className}
    >
      {children}
    </svg>
  );
}

export const Icons = {
  dashboard: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </Svg>
  ),
  users: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.2a3 3 0 0 1 0 5.6" />
      <path d="M17 19a5.2 5.2 0 0 0-3-4.7" />
    </Svg>
  ),
  splits: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="12" r="2.4" />
      <path d="M8.2 7.2 15.8 11" />
      <path d="M8.2 16.8 15.8 13" />
    </Svg>
  ),
  settings: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 12a7.4 7.4 0 0 0-.1-1.2l1.6-1.2-1.6-2.8-1.9.7a7.4 7.4 0 0 0-2-1.2L15.1 4h-3.2l-.3 2.1a7.4 7.4 0 0 0-2 1.2l-1.9-.7-1.6 2.8 1.6 1.2A7.4 7.4 0 0 0 7.6 12c0 .4 0 .8.1 1.2l-1.6 1.2 1.6 2.8 1.9-.7c.6.5 1.3.9 2 1.2l.3 2.1h3.2l.3-2.1c.7-.3 1.4-.7 2-1.2l1.9.7 1.6-2.8-1.6-1.2c.1-.4.1-.8.1-1.2Z" />
    </Svg>
  ),
  logout: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 17l-5-5 5-5" />
      <path d="M5 12h11" />
    </Svg>
  ),
  sun: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Svg>
  ),
  moon: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </Svg>
  ),
  search: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.5-3.5" />
    </Svg>
  ),
  eye: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </Svg>
  ),
  eyeOff: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M10.7 6.2A9.9 9.9 0 0 1 12 5.5C18.4 5.5 22 12 22 12a16 16 0 0 1-3 3.6" />
      <path d="M6.4 7.3A15.6 15.6 0 0 0 2 12s3.6 6.5 10 6.5a9.9 9.9 0 0 0 4-.8" />
      <path d="m3 3 18 18" />
      <path d="M9.7 9.9a2.6 2.6 0 0 0 3.6 3.6" />
    </Svg>
  ),
  bell: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z" />
      <path d="M10.5 20a2 2 0 0 0 3 0" />
    </Svg>
  ),
  arrowRight: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
  arrowUpRight: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M7 17 17 7M9 7h8v8" />
    </Svg>
  ),
  chevronRight: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  ),
  menu: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </Svg>
  ),
  x: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M6 6 18 18M18 6 6 18" />
    </Svg>
  ),
  trendUp: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M3 17 9 11l4 4 8-8" />
      <path d="M15 7h6v6" />
    </Svg>
  ),
  layers: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </Svg>
  ),
  receipt: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M5 3v18l2-1.2L9 21l2-1.2L13 21l2-1.2L17 21l2-1.2V3l-2 1.2L15 3l-2 1.2L11 3 9 4.2 7 3 5 4.2Z" />
      <path d="M8 8h8M8 12h8" />
    </Svg>
  ),
  check: (p: IconProps) => (
    <Svg size={p.size} className={p.className} style={p.style}>
      <path d="M20 6 9 17l-5-5" />
    </Svg>
  ),
};
