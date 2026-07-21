"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const convo = [
  {
    q: "Which departments drove revenue this week?",
    a: "Cardiology led at ₹1.4L — up 18% week-on-week — followed by Orthopedics and Laboratory. OPD footfall is trending up on Tue–Thu.",
    metrics: [
      { l: "Top dept", v: "Cardiology" },
      { l: "Growth", v: "+18%" },
      { l: "Patients", v: "1,284" },
    ],
  },
  {
    q: "Anything about to run out of stock?",
    a: "6 items have hit reorder level. Azithromycin 250mg runs out in ~2 days at the current dispensing rate, and 3 batches expire this month.",
    metrics: [
      { l: "Low stock", v: "6 items" },
      { l: "Expiring", v: "3 batches" },
      { l: "Runout ETA", v: "2 days" },
    ],
  },
  {
    q: "Flag anything unusual in billing today.",
    a: "2 refunds above threshold and 1 discount outlier on Bill #B-2043. Counter cash variance is ₹120 — within tolerance, but worth a glance.",
    metrics: [
      { l: "Flags", v: "3" },
      { l: "Cash variance", v: "₹120" },
      { l: "Risk", v: "Low" },
    ],
  },
];

const suggestions = [
  "Show today's collection",
  "Who's on duty tonight?",
  "Draft the OPD register",
  "Beds free in ICU?",
];

const features = [
  {
    title: "Ask in plain language",
    body: "Query the whole clinic in natural language — revenue, footfall, rosters, stock — and get an answer, not a spreadsheet.",
    icon: <path d="M4 5h16v10H9l-5 4V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
  },
  {
    title: "Predictive stock & expiry",
    body: "Forecast reorder points and flag near-expiry batches before they cost you — across pharmacy and lab reagents.",
    icon: <><path d="M4 19V5M20 19H4M8 19v-6M12 19V8M16 19v-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><path d="M8 10l4-4 4 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" /></>,
  },
  {
    title: "Smart triage & queues",
    body: "Prioritise and route patients intelligently, keeping wait times down and the busiest departments balanced.",
    icon: <><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" /><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>,
  },
  {
    title: "Anomaly & fraud alerts",
    body: "Spot billing outliers, cash variance and unusual discounts automatically — quiet guardrails on every transaction.",
    icon: <><path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M12 8v4M12 15.5v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></>,
  },
];

export default function AISection() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = convo[i];
    if (reduce) {
      setTyped(current.a);
      setDone(true);
      return;
    }
    setTyped("");
    setDone(false);
    let pos = 0;
    const typer = setInterval(() => {
      pos += 1;
      setTyped(current.a.slice(0, pos));
      if (pos >= current.a.length) {
        clearInterval(typer);
        setDone(true);
      }
    }, 20);
    const next = setTimeout(() => setI((p) => (p + 1) % convo.length), current.a.length * 20 + 3000);
    return () => {
      clearInterval(typer);
      clearTimeout(next);
    };
  }, [i]);

  const current = convo[i];

  return (
    <section id="ai" className="section-pad" style={{ overflow: "hidden" }}>
      <div className="aurora" />
      <div className="grid-overlay" />
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "24ch", margin: "0 auto 18px" }}>
          <Reveal>
            <span className="badge-ai" style={{ marginBottom: 22 }}>
              <Spark /> ClinicOS Intelligence
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">Your clinic, <span className="grad-text">answered.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 46px" }}>
            An intelligence layer over every module — ask a question, get a decision.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="ai-shell">
            <div className="ai-shell__bar">
              <span className="ai-orb" />
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>ClinicOS Copilot</div>
                <div style={{ fontSize: "0.75rem", color: "var(--ink-faint)" }}>Live · reading your clinic data</div>
              </div>
              <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 7, fontSize: "0.72rem", color: "var(--clinic)", fontWeight: 700 }}>
                <span style={{ width: 7, height: 7, borderRadius: 50, background: "var(--blue)", boxShadow: "0 0 0 3px rgba(46,123,255,0.2)" }} /> Online
              </span>
            </div>

            <div className="ai-shell__body">
              <div className="ai-q">{current.q}</div>
              <div className="ai-a">
                {typed}
                {!done && <span className="ai-caret" />}
                {done && (
                  <div className="ai-metrics">
                    {current.metrics.map((m) => (
                      <div className="ai-metric" key={m.l}>
                        <span>{m.l}</span>
                        <b>{m.v}</b>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="ai-prompt">
              <Spark />
              <div className="ai-prompt__input">Ask ClinicOS anything…</div>
              <button className="ai-send" aria-label="Send">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 12h14M12 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="ai-suggest">
          {suggestions.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="ai-grid">
          {features.map((f, idx) => (
            <Reveal key={f.title} delay={idx * 0.08}>
              <article className="glow-card" style={{ height: "100%" }}>
                <div className="glow-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{f.icon}</svg>
                </div>
                <h3 style={{ fontSize: "1.18rem", margin: "18px 0 9px" }}>{f.title}</h3>
                <p className="muted" style={{ fontSize: "0.95rem", lineHeight: 1.62 }}>{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p style={{ textAlign: "center", marginTop: 34, fontSize: "0.82rem", color: "var(--ink-faint)" }}>
            AI features are on the ClinicOS roadmap — assistive by design, always with a human in the loop.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Spark() {
  return (
    <svg className="spark" width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" fill="currentColor" />
      <path d="M19 4l.7 1.8L21.5 6.5l-1.8.7L19 9l-.7-1.8L16.5 6.5l1.8-.7L19 4Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
