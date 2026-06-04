"use client";

import { useEffect, useRef, useState, CSSProperties } from "react";
import { useInView } from "./Reveal";

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setVal(target); return; }

    const t0 = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(() => setVal(target), duration + 250);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); };
  }, [active, target, duration]);

  return val;
}

export default function CountNum({
  value,
  format,
  className,
  style,
}: {
  value: number;
  format?: (n: number) => string;
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, seen] = useInView({ threshold: 0.4 });
  const n = useCountUp(value, seen);
  const text = format ? format(n) : n.toLocaleString("en-US");
  return (
    <span ref={ref as React.Ref<HTMLSpanElement>} className={className} style={style}>
      {text}
    </span>
  );
}
