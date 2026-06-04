import type { ReactNode } from "react";
import "./globals.css";

// Root layout — minimal passthrough. Lang/dir/fonts live in [locale]/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
