"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GMAIL_DEMO } from "@/lib/contact";

type Feat = {
  tag: string;
  title: string;
  blurb: string;
  detail: string;
  points: string[];
  icon: React.ReactNode;
};

const svg = (d: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">{d}</svg>
);

const FEATURES: Feat[] = [
  {
    tag: "Front Desk", title: "Token Queue & Appointments",
    blurb: "Live queue and slot booking that keeps the waiting room calm.",
    detail: "A queue-aware front desk that issues tokens, shows live status on a display, and books appointments into department slots — so every patient knows exactly where they stand.",
    points: ["Live token board & call-next", "Slot-based appointment booking", "Walk-in & pre-registration", "Patient search with history"],
    icon: svg(<><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 9h18M7 14h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "OPD · EMR", title: "EMR & e-Prescriptions",
    blurb: "Structured notes, vitals and prescriptions at the point of care.",
    detail: "Capture consultation notes, vitals and diagnoses on reusable templates, then print or share e-prescriptions — the full ambulatory record, in seconds.",
    points: ["Reusable clinical templates", "Vitals, diagnosis & advice", "Printable e-prescriptions", "Certificates & referrals"],
    icon: svg(<><circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" /><path d="M10.5 12h3M12 10.5v3M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "IPD · Wards", title: "Ward Console & Bedside Nursing",
    blurb: "Beds, rounds, MAR and I/O for the whole in-patient stay.",
    detail: "A live ward console tracks bed occupancy while a bedside nursing station records rounds, medication administration and intake/output — admission to discharge.",
    points: ["Bed & ward occupancy board", "Rounds, MAR & nursing notes", "Intake / output charting", "Deposits, transfers & discharge"],
    icon: svg(<path d="M3 18v-7h13a4 4 0 0 1 4 4v3M3 11V7M7 11v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />),
  },
  {
    tag: "Laboratory · LIS", title: "Order to Signed Report",
    blurb: "Order, collect, result, verify and report — one clean flow.",
    detail: "The complete lab lifecycle: raise orders, track collection, enter per-parameter results with reference flags, verify, and release a signed report.",
    points: ["Order → collect → result → verify", "Per-parameter ranges & flags", "Sign-off & report release", "Barcode-ready sample tracking"],
    icon: svg(<path d="M9 3v6l-4 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-4-8V3M8 3h8M7 15h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />),
  },
  {
    tag: "Laboratory · QA", title: "NABL Quality & QC",
    blurb: "Quality registers that keep the lab accreditation-ready.",
    detail: "Behind every value sits a full quality system — internal QC, reagent and instrument logs, and CAPA — mapped to NABL expectations.",
    points: ["Internal QC & Levey-Jennings", "Reagent & instrument registers", "CAPA & non-conformance", "Turnaround-time tracking"],
    icon: svg(<><path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></>),
  },
  {
    tag: "Pharmacy", title: "Pharmacy POS & Cashier",
    blurb: "Fast counter billing with prescription dispensing and day-close.",
    detail: "A quick point-of-sale pulls the prescription queue, dispenses against stock, and closes the day with a cashier session and Z-report.",
    points: ["POS billing & prescription queue", "Batch & expiry-aware dispensing", "Cashier sessions & Z-report", "Returns & credit notes"],
    icon: svg(<><rect x="3" y="8" width="10" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h10M8 3v5M13 14l6-6a3 3 0 0 1 4 4l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "Pharmacy", title: "Inventory & Purchase",
    blurb: "Stock, purchase orders and audits that never let you run dry.",
    detail: "Full stock control with purchase orders, GRN, batch/expiry tracking and periodic audits — so the shelf and the system always agree.",
    points: ["Purchase orders & GRN", "Batch, expiry & reorder levels", "Stock audit & adjustments", "Supplier ledger"],
    icon: svg(<><path d="M3 7l9-4 9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M3 7v10l9 4 9-4V7M12 11v10" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></>),
  },
  {
    tag: "HRMS", title: "Payroll Run & Payslips",
    blurb: "A payroll engine with structures, runs and self-service payslips.",
    detail: "Define salary structures, run payroll for the month with statutory deductions, and publish payslips employees can download from self-service.",
    points: ["Salary structures & components", "Monthly payroll run", "Statutory deductions", "Self-service payslips"],
    icon: svg(<><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 10h18M7 15h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "HRMS", title: "Attendance & Roster",
    blurb: "Shifts, rosters, leave and regularisation in one place.",
    detail: "Plan shifts and rosters, capture attendance with regularisation, and route leave through approvals — for the whole team.",
    points: ["Shift & roster planning", "Attendance & regularisation", "Leave with approval flow", "Holiday calendar"],
    icon: svg(<><rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 9h18M8 2v4M16 2v4M8 14l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>),
  },
  {
    tag: "Insight", title: "Owner Cockpit & KPIs",
    blurb: "Live dashboards and a cockpit that reads the whole clinic.",
    detail: "Revenue, footfall, occupancy and department KPIs on live dashboards, plus an owner cockpit that surfaces the numbers that matter first.",
    points: ["Live KPI dashboards", "Revenue & footfall trends", "Department-wise drilldowns", "Owner cockpit"],
    icon: svg(<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />),
  },
  {
    tag: "Insight", title: "GST, Accounting & P&L",
    blurb: "Reports, ledgers and GST — the finance layer, built in.",
    detail: "A report engine with GST summaries, accounting ledgers and a profit-and-loss view — ready to read and ready to file.",
    points: ["GST summaries & registers", "Accounting ledgers", "Profit & loss", "Exportable reports"],
    icon: svg(<><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  },
  {
    tag: "Quality · NABH", title: "NABH Registers & CAPA",
    blurb: "Incidents, audits, consent and training — accreditation-ready.",
    detail: "A quality module aligned to NABH: incident reporting with CAPA, KPIs, committee minutes, consent and training registers — compliance from day one.",
    points: ["Incident reporting & CAPA", "Quality KPIs & minutes", "Consent register", "Training & competency logs"],
    icon: svg(<><path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></>),
  },
];

function Card({ f, onClick }: { f: Feat; onClick: () => void }) {
  return (
    <button className="fcar-card" onClick={onClick} type="button" aria-label={`Open ${f.title}`}>
      <span className="fcar-card__glow" aria-hidden />
      <span className="fcar-card__icon">{f.icon}</span>
      <span className="fcar-card__tag">{f.tag}</span>
      <span className="fcar-card__title">{f.title}</span>
      <span className="fcar-card__blurb">{f.blurb}</span>
      <span className="fcar-card__more">Details
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </button>
  );
}

export default function FeatureCarousel() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<Feat | null>(null);
  const [closing, setClosing] = useState(false);
  const [paused, setPaused] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const loop = [...FEATURES, ...FEATURES];

  const open = (f: Feat) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setClosing(false);
    setSelected(f);
  };
  const close = () => {
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      setSelected(null);
      setClosing(false);
    }, 220);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const running = !paused && !selected && !reduce;

  return (
    <section id="features" className="section-pad" style={{ overflow: "hidden" }}>
      <div className="container" data-aos="fade-up">
        <div style={{ textAlign: "center", maxWidth: "30ch", margin: "0 auto 10px" }}>
          <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20, color: "var(--clinic-green-deep)" }}>Capabilities · ClinicOS</p>
          <h2 className="h2">Explore what ClinicOS <span className="clinic-grad-text">can do.</span></h2>
        </div>
        <p className="lede" style={{ textAlign: "center", margin: "0 auto 8px", maxWidth: "56ch" }}>
          Glide through the toolkit — tap any card to open the full story.
        </p>
      </div>

      <div
        className="fcar"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="fcar-fade fcar-fade--l" aria-hidden />
        <div className="fcar-fade fcar-fade--r" aria-hidden />
        <div className="fcar-track" style={{ animationPlayState: running ? "running" : "paused" }}>
          {loop.map((f, i) => (
            <Card key={`${f.title}-${i}`} f={f} onClick={() => open(f)} />
          ))}
        </div>
      </div>

      {selected && (
          <motion.div
            className="fmodal"
            initial={{ opacity: 0 }}
            animate={{ opacity: closing ? 0 : 1 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              className="fmodal__panel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.94 }}
              animate={reduce ? { opacity: closing ? 0 : 1 } : (closing ? { opacity: 0, y: 24, scale: 0.96 } : { opacity: 1, y: 0, scale: 1 })}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="fmodal__close" onClick={close} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>

              <div className="fmodal__glow" aria-hidden />
              <div className="fmodal__head">
                <span className="fmodal__icon">{selected.icon}</span>
                <div>
                  <span className="fmodal__tag">{selected.tag}</span>
                  <h3 className="fmodal__title">{selected.title}</h3>
                </div>
              </div>

              <p className="fmodal__detail">{selected.detail}</p>

              <ul className="fmodal__list">
                {selected.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {p}
                  </motion.li>
                ))}
              </ul>

              <a href={GMAIL_DEMO} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: 4 }} onClick={close}>
                Book a demo
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </motion.div>
          </motion.div>
        )}
    </section>
  );
}
