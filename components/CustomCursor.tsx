"use client";

import { useEffect, useRef } from "react";

/**
 * Full-page cloud cursor — a small brand cloud tracks the pointer and
 * continuously rains from its base. Grows over interactive elements,
 * squishes on click. Only on fine pointers with motion allowed.
 */
const DROPS = [
  { left: 12, delay: "0s", dur: "0.9s" },
  { left: 18, delay: "0.28s", dur: "1.05s" },
  { left: 24, delay: "0.52s", dur: "0.95s" },
  { left: 30, delay: "0.16s", dur: "1.12s" },
  { left: 36, delay: "0.4s", dur: "1s" },
];

export default function CustomCursor() {
  const cloud = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.body.classList.add("has-custom-cursor");

    const HOVER = "a, button, [role='button'], input, textarea, select, label, .fcar-card";

    const move = (e: MouseEvent) => {
      const el = cloud.current;
      if (el) el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      const t = e.target as Element | null;
      el?.classList.toggle("is-hover", !!(t && t.closest && t.closest(HOVER)));
    };
    const down = () => cloud.current?.classList.add("is-down");
    const up = () => cloud.current?.classList.remove("is-down");
    const leave = () => document.body.classList.add("cursor-out");
    const enter = () => document.body.classList.remove("cursor-out");

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div ref={cloud} className="cursor-cloud" aria-hidden style={{ transform: "translate(-100px, -100px)" }}>
      <svg viewBox="0 0 24 24" fill="none" className="cursor-cloud__ico">
        <path
          d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96Z"
          fill="currentColor"
        />
      </svg>
      {DROPS.map((d, i) => (
        <span key={i} className="rain" style={{ left: d.left, animationDelay: d.delay, animationDuration: d.dur }} />
      ))}
    </div>
  );
}
