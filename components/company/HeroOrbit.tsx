"use client";

import { motion, useReducedMotion } from "framer-motion";

type Node = {
  label: string;
  a: number; // base angle (deg) — also the static position under reduced motion
  ring: "out" | "mid";
  dur: number; // seconds per revolution
  icon: React.ReactNode;
};

const nodes: Node[] = [
  {
    label: "Web",
    a: 0,
    ring: "out",
    dur: 34,
    icon: <><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M3 9h18M9 21h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>,
  },
  {
    label: "Cloud",
    a: 180,
    ring: "out",
    dur: 34,
    icon: <path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />,
  },
  {
    label: "Mobile",
    a: 95,
    ring: "mid",
    dur: 26,
    icon: <><rect x="7" y="2" width="10" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.7" /><path d="M11 18h2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></>,
  },
  {
    label: "AI",
    a: 275,
    ring: "mid",
    dur: 26,
    icon: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />,
  },
];

export default function HeroOrbit() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="horb"
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="horb-glow" />
      <div className="horb-grid" />

      <div className="horb-rings" aria-hidden>
        <span className="horb-ring horb-ring--out" />
        <span className="horb-ring horb-ring--mid" />
        <span className="horb-ring horb-ring--in" />
      </div>

      {/* Orbiting capability nodes */}
      {nodes.map((n) => (
        <div
          key={n.label}
          className="horb-sat"
          style={{ "--a": `${n.a}deg`, animationDuration: `${n.dur}s` } as React.CSSProperties}
        >
          <div
            className={`horb-chip horb-chip--${n.ring}`}
            style={{ "--a": `${n.a}deg`, animationDuration: `${n.dur}s` } as React.CSSProperties}
          >
            <span className="horb-chip__ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">{n.icon}</svg>
            </span>
            <span className="horb-chip__lbl">{n.label}</span>
          </div>
        </div>
      ))}

      {/* Core */}
      <div className="horb-core">
        <span className="horb-core__pulse" />
        <span className="horb-core__pulse horb-core__pulse--2" />
        <div className="horb-core__badge">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M12 21v-6m0 0-2.2 2.2M12 15l2.2 2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>dishacloud</span>
        </div>
      </div>

      {/* Floating status ticks */}
      <div className="horb-tick horb-tick--a">99.9% uptime</div>
      <div className="horb-tick horb-tick--b">Auto-scaling</div>
    </motion.div>
  );
}
