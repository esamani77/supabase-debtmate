"use client";

import { useEffect, useRef, useState, ReactNode, ElementType, CSSProperties } from "react";

export function useInView(opts?: { threshold?: number; rootMargin?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setSeen(true); io.disconnect(); }
        });
      },
      { threshold: opts?.threshold ?? 0.18, rootMargin: opts?.rootMargin ?? "0px 0px -8% 0px" }
    );
    io.observe(el);
    const fb = setTimeout(() => setSeen(true), 2500);
    return () => { io.disconnect(); clearTimeout(fb); };
  }, [seen, opts?.threshold, opts?.rootMargin]);

  return [ref, seen] as const;
}

export default function Reveal({
  children,
  delay = 0,
  as,
  style,
  className = "",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
  className?: string;
  [key: string]: unknown;
}) {
  const [ref, seen] = useInView();
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      ref={ref}
      className={"reveal " + (seen ? "in " : "") + className}
      style={{ transitionDelay: delay + "ms", ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
