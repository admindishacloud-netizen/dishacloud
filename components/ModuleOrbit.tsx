"use client";

import { motion, useReducedMotion } from "framer-motion";

const SIZE = 380;
const C = SIZE / 2;
const R = 138;

const mods = [
  { label: "OPD", icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /> },
  { label: "IPD", icon: <><path d="M3 18v-6h14a4 4 0 0 1 4 4v2M3 12V8M7 12v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></> },
  { label: "Lab", icon: <path d="M9 3v6l-4 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-4-8V3M8 3h8M7 15h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /> },
  { label: "Pharmacy", icon: <><rect x="3" y="8" width="10" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h10M8 3v5M13 14l6-6a3 3 0 0 1 4 4l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></> },
  { label: "HRMS", icon: <><circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" /><path d="M3 20c1-3.3 3.4-5 6-5s5 1.7 6 5M17 11l2 2 3-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></> },
  { label: "Insights", icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /> },
];

export default function ModuleOrbit() {
  const reduce = useReducedMotion();
  const pts = mods.map((_, i) => {
    const a = (-90 + i * (360 / mods.length)) * (Math.PI / 180);
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  });

  return (
    <div className="orbit" style={{ width: SIZE, height: SIZE }} aria-hidden>
      <svg className="orbit-lines" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <defs>
          <linearGradient id="ol" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--panel-border)" strokeDasharray="2 6" />
        {pts.map((p, i) => (
          <line key={i} x1={C} y1={C} x2={p.x} y2={p.y} stroke="url(#ol)" strokeWidth="1.5" />
        ))}
      </svg>

      <motion.div
        className="orbit-rotor"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        {mods.map((m, i) => (
          <motion.div
            key={m.label}
            className="orbit-chip"
            style={{ left: pts[i].x, top: pts[i].y }}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="orbit-chip__inner"
              animate={reduce ? undefined : { rotate: -360, y: [0, -6, 0] }}
              transition={{
                rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                y: { duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <span className="orbit-chip__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">{m.icon}</svg>
              </span>
              <span className="orbit-chip__label">{m.label}</span>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="orbit-core"
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="orbit-core__ring"
          animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.5, 0.15, 0.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="orbit-core__badge">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M12 8v8M8 12h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>ClinicOS</span>
        </div>
      </motion.div>
    </div>
  );
}
