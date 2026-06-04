"use client";

import { CSSProperties } from "react";

export default function Halftone({ style }: { style?: CSSProperties }) {
  return <div className="halftone" aria-hidden="true" style={style} />;
}
