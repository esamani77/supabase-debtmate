"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/components/animations/Reveal";

export default function AreaChart({
  data,
  height = 210,
}: {
  data: number[];
  height?: number;
}) {
  const [ref, seen] = useInView({ threshold: 0.3 });
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);

  const w = 760,
    pad = { l: 6, r: 6, t: 16, b: 8 };
  const iw = w - pad.l - pad.r,
    ih = height - pad.t - pad.b;
  const max = Math.max(...data),
    min = Math.min(...data);
  const x = (i: number) => pad.l + (i / (data.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min || 1)) * ih;

  let d = `M ${x(0)} ${y(data[0])}`;
  for (let i = 1; i < data.length; i++) {
    const xc = (x(i - 1) + x(i)) / 2;
    d += ` C ${xc} ${y(data[i - 1])} ${xc} ${y(data[i])} ${x(i)} ${y(data[i])}`;
  }
  const area = d + ` L ${x(data.length - 1)} ${pad.t + ih} L ${x(0)} ${pad.t + ih} Z`;
  const last = data.length - 1;

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  return (
    <svg
      ref={ref as React.Ref<SVGSVGElement>}
      viewBox={`0 0 ${w} ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="dm-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g, i) => (
        <line key={i} x1={pad.l} x2={w - pad.r} y1={pad.t + ih * g} y2={pad.t + ih * g}
          stroke="var(--border)" strokeWidth="1" strokeDasharray="2 6" />
      ))}
      <path d={area} fill="url(#dm-area)" style={{ opacity: seen ? 1 : 0, transition: "opacity 1s ease .5s" }} />
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.25"
        vectorEffect="non-scaling-stroke"
        strokeDasharray={len}
        strokeDashoffset={seen ? 0 : len}
        style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)" }}
      />
      <circle cx={x(last)} cy={y(data[last])} r="4" fill="var(--primary)" stroke="var(--card)" strokeWidth="2.5"
        style={{ opacity: seen ? 1 : 0, transition: "opacity .4s ease 1.6s" }} />
    </svg>
  );
}
