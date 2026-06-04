"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/components/animations/Reveal";

export default function Sparkline({
  data,
  active,
}: {
  data: number[];
  active: boolean;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const w = 460, h = 96;
  const max = Math.max(...data), min = Math.min(...data);
  const x = (i: number) => (i / (data.length - 1)) * w;
  const y = (v: number) => h - ((v - min) / (max - min || 1)) * (h - 10) - 5;

  let d = `M ${x(0)} ${y(data[0])}`;
  for (let i = 1; i < data.length; i++) {
    const xc = (x(i - 1) + x(i)) / 2;
    d += ` C ${xc} ${y(data[i - 1])} ${xc} ${y(data[i])} ${x(i)} ${y(data[i])}`;
  }
  const area = d + ` L ${w} ${h} L 0 ${h} Z`;

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width="100%"
      height={h}
      preserveAspectRatio="none"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="hero-spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <path
        d={area}
        fill="url(#hero-spark)"
        style={{ opacity: active ? 1 : 0, transition: "opacity .9s ease .5s" }}
      />
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        strokeDasharray={len}
        strokeDashoffset={active ? 0 : len}
        style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(.4,0,.2,1)" }}
      />
    </svg>
  );
}
