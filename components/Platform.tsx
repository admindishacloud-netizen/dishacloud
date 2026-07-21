"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

type Mod = {
  tag: string;
  title: string;
  body: string;
  points: string[];
  icon: React.ReactNode;
  wide?: boolean;
};

const I = (d: React.ReactNode) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{d}</svg>
);

const modules: Mod[] = [
  {
    tag: "Front Desk",
    title: "Every visit starts here",
    body: "Tokens, appointments and registration in one fast, queue-aware desk — so no patient ever waits in the dark.",
    points: ["Live token queue", "Slot-based appointments", "Patient records & history"],
    icon: I(<><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 9h18M7 14h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
    wide: true,
  },
  {
    tag: "OPD · EMR",
    title: "Clinical care, recorded live",
    body: "Consultation notes, prescriptions and vitals captured at the point of care.",
    points: ["EMR & e-prescriptions", "Vitals & templates", "Certificates & referrals"],
    icon: I(<><path d="M12 3v4M12 21v-4M5 12H3M21 12h-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" /><path d="M10.5 12h3M12 10.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "IPD · Wards",
    title: "From admission to discharge",
    body: "A bedside nursing station and ward console for the whole in-patient journey.",
    points: ["Bed & ward console", "Rounds, MAR & I/O", "Deposits & discharge"],
    icon: I(<><path d="M3 18v-7h13a4 4 0 0 1 4 4v3M3 11V7M7 11v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>),
  },
  {
    tag: "Laboratory · LIS",
    title: "Sample to signed report",
    body: "Order, collect, result, verify and report — with NABL-ready quality registers behind every value.",
    points: ["Order → result → verify", "Per-parameter flags", "QC, reagents & CAPA"],
    icon: I(<path d="M9 3v6l-4 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-4-8V3M8 3h8M7 15h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />),
    wide: true,
  },
  {
    tag: "Pharmacy",
    title: "The counter, handled",
    body: "Fast point-of-sale with dispensing, cashier day-close and full stock control.",
    points: ["POS & prescription queue", "Cashier sessions & Z-report", "Inventory & purchase"],
    icon: I(<><rect x="3" y="8" width="10" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h10M8 3v5M13 14l6-6a3 3 0 0 1 4 4l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "HRMS",
    title: "Your whole team, in sync",
    body: "Attendance, payroll, rosters and leave — with self-service payslips for every employee.",
    points: ["Attendance & regularisation", "Payroll run & payslips", "Leave, roster & approvals"],
    icon: I(<><circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" /><path d="M3 20c1-3.3 3.4-5 6-5s5 1.7 6 5M17 11l2 2 3-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>),
  },
  {
    tag: "Insight",
    title: "See the whole clinic at a glance",
    body: "Live dashboards, an owner cockpit and a full report engine — revenue, footfall, GST and accounting, ready to read.",
    points: ["KPI dashboards", "Owner cockpit & GST", "Accounting — P&L & ledgers"],
    icon: I(<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />),
    wide: true,
  },
  {
    tag: "Quality · NABH",
    title: "Compliance, built in",
    body: "Incidents, audits, grievances, consent and training registers aligned to NABH — accreditation-ready from day one.",
    points: ["Incident & CAPA registers", "KPIs & committee minutes", "Consent & training logs"],
    icon: I(<><path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></>),
  },
];

function Card({ m, i }: { m: Mod; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className={`pcard${m.wide ? " pcard--wide" : ""}`}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduce ? undefined : { y: -6 }}
    >
      <div className="pcard__glow" aria-hidden />
      <div className="pcard__head">
        <span className="pcard__icon">{m.icon}</span>
        <span className="pcard__tag">{m.tag}</span>
      </div>
      <h3 className="pcard__title">{m.title}</h3>
      <p className="pcard__body">{m.body}</p>
      <ul className="pcard__list">
        {m.points.map((p) => (
          <li key={p}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {p}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Platform() {
  return (
    <section id="product" className="section-pad" style={{ background: "linear-gradient(180deg, transparent, rgba(46,123,255,0.05) 45%, transparent)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "26ch", margin: "0 auto 18px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20, color: "var(--clinic-green-deep)" }}>The Product · ClinicOS</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">One platform, every corner of your <span className="clinic-grad-text">clinic.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 48px", maxWidth: "60ch" }}>
            ClinicOS runs the whole facility — front desk to insight — as one connected system
            on web and mobile. Eight modules, one login, one source of truth.
          </p>
        </Reveal>

        <div className="pgrid">
          {modules.map((m, i) => (
            <Card key={m.tag} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
