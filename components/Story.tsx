"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import { Laptop } from "./Devices";
import AppShot from "./AppShot";

function Tick() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" fill="var(--clinic-soft)" />
      <path d="M8 12l2.5 2.5L16 9" stroke="var(--clinic)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Chapter = {
  num: string;
  title: React.ReactNode;
  body: string;
  points: string[];
  media: React.ReactNode;
  flip?: boolean;
};

const chapters: Chapter[] = [
  {
    num: "01 — Front Desk",
    title: <>It starts the moment they <span className="clinic-text">walk in.</span></>,
    body: "Tokens, appointments and patient registration in one fast, queue-aware front desk. Nobody waits in the dark.",
    points: ["Token queue & live status", "Appointments with slot booking", "Patient records & visit history"],
    media: <Laptop><AppShot src="/screens/web-frontdesk.png" label="Front Desk" /></Laptop>,
  },
  {
    num: "02 — Clinical · OPD & IPD",
    title: <>Care, <span className="clinic-text">recorded in real time.</span></>,
    body: "From consultation notes to the ward console — the full clinical journey, including a bedside nursing station for in-patients.",
    points: ["OPD / EMR & prescriptions", "IPD admissions & ward console", "Vitals, rounds, MAR & nursing notes"],
    media: <Laptop><AppShot src="/screens/web-ipd.png" label="IPD Ward Console" /></Laptop>,
    flip: true,
  },
  {
    num: "03 — Laboratory (LIS)",
    title: <>From sample to <span className="clinic-text">signed report.</span></>,
    body: "The whole lab workflow — order, collect, enter results, verify and report — with NABL-ready quality registers behind it.",
    points: ["Order → collect → result → verify", "Per-parameter results & flags", "QC, reagents, instruments & CAPA"],
    media: <Laptop><AppShot src="/screens/web-lab.png" label="Laboratory (LIS)" /></Laptop>,
  },
  {
    num: "04 — Pharmacy",
    title: <>The counter, <span className="clinic-text">handled.</span></>,
    body: "A fast point-of-sale with prescription dispensing, cashier day-close and full stock control — nothing slips.",
    points: ["POS billing & prescription queue", "Cashier sessions & Z-report", "Inventory, purchase & stock audit"],
    media: <Laptop><AppShot src="/screens/web-pharmacy.png" label="Pharmacy POS" /></Laptop>,
    flip: true,
  },
  {
    num: "05 — Workforce & HR",
    title: <>Your whole team, <span className="clinic-text">handled.</span></>,
    body: "Attendance, payroll, rosters and leave in one place — with self-service attendance and payslips for every employee.",
    points: ["Staff attendance & regularisation", "Payroll run, salary & payslips", "Leave, roster & approvals"],
    media: <Laptop><AppShot src="/screens/web-hrms.png" label="HRMS" /></Laptop>,
  },
  {
    num: "06 — Insight",
    title: <>See the whole clinic, <span className="clinic-text">at a glance.</span></>,
    body: "Live dashboards, an owner cockpit and a full report engine — revenue, footfall, GST and accounting, ready to read.",
    points: ["Insights dashboard & KPIs", "Owner cockpit & GST reports", "Accounting — P&L and ledgers"],
    media: <Laptop><AppShot src="/screens/web-reports.png" label="Insights" /></Laptop>,
    flip: true,
  },
];

function ChapterBlock({ c }: { c: Chapter }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 80, reduce ? 0 : -80]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.85, 0.15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [reduce ? 1 : 0.96, 1, reduce ? 1 : 0.96]);

  return (
    <div ref={ref} className={`chapter${c.flip ? " chapter--flip" : ""}`}>
      <div>
        <Reveal>
          <span className="chapter__num">{c.num}</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="chapter__title">{c.title}</h3>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede" style={{ fontSize: "1.1rem" }}>{c.body}</p>
        </Reveal>
        <ul className="chapter__list">
          {c.points.map((p, i) => (
            <Reveal as="li" key={p} delay={0.15 + i * 0.07}>
              <Tick /> {p}
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="chapter__media">
        <motion.div
          className="holo-wrap"
          style={{ y }}
          initial={reduce ? false : { opacity: 0, x: c.flip ? -44 : 44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span className="holo-glow" style={{ opacity: glow }} aria-hidden />
          <motion.div className="holo-inner" style={{ scale }}>
            {c.media}
            <motion.span
              className="scanline"
              aria-hidden
              initial={{ y: "-45%", opacity: 0 }}
              whileInView={{ y: ["-45%", "365%"], opacity: [0, 1, 1, 0] }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 1.7, delay: 0.45, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Story() {
  return (
    <section id="product" className="section-pad" style={{ background: "linear-gradient(180deg, transparent, rgba(46,123,255,0.05) 45%, transparent)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "22ch", margin: "0 auto 24px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>The Product · ClinicOS</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">One platform, every corner of your <span className="grad-text">clinic.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 20px" }}>
            Follow a day inside ClinicOS — front desk to insight, on web and mobile.
          </p>
        </Reveal>

        {chapters.map((c) => (
          <ChapterBlock key={c.num} c={c} />
        ))}
      </div>
    </section>
  );
}
