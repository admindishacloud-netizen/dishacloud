"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Reveal from "../Reveal";
import { modules, plans, roadmap, type Module } from "@/lib/courses";

function ModuleCard({ c, i }: { c: Module; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="course-card"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduce ? undefined : { y: -6 }}
    >
      <div className="course-card__glow" aria-hidden />
      <div className="course-card__top">
        <span className="course-card__icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{c.icon}</svg>
        </span>
        <span className="course-card__no">{c.no}</span>
      </div>
      <span className="course-card__level">Included module</span>
      <h3 className="course-card__title">{c.title}</h3>
      <p className="course-card__body">{c.body}</p>
      <ul className="course-card__learn">
        {c.learn.map((l) => (
          <li key={l}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {l}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

function PlanCard({ id }: { id: string }) {
  const p = plans.find((x) => x.id === id)!;
  return (
    <div className={`plan-card ${p.featured ? "plan-card--featured" : ""}`}>
      {p.featured && <span className="plan-card__flag">Most popular</span>}
      <h3 className="plan-card__name">{p.name}</h3>
      <p className="plan-card__tagline">{p.tagline}</p>
      <div className="plan-card__split">
        <div className="plan-card__leg">
          <span className="plan-card__num">{p.classMonths}</span>
          <span className="plan-card__unit">months<br />classes</span>
        </div>
        <span className="plan-card__plus">+</span>
        <div className="plan-card__leg">
          <span className="plan-card__num">{p.internMonths}</span>
          <span className="plan-card__unit">months<br />internship</span>
        </div>
      </div>
      <span className="plan-card__total">{p.duration}</span>
      <ul className="plan-card__perks">
        {p.perks.map((perk) => (
          <li key={perk}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {perk}
          </li>
        ))}
      </ul>
      <Link href={`/register?plan=${p.id}`} className={`btn ${p.featured ? "btn-primary" : "btn-ghost"}`} style={{ width: "100%" }}>
        Enroll — {p.name}
      </Link>
    </div>
  );
}

export default function Training() {
  return (
    <section id="training" className="section-pad">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "34ch", margin: "0 auto 18px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>Learn with dishacloud</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">One program. <span className="grad-text">Become a full-stack engineer.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 20px", maxWidth: "62ch" }}>
            Not scattered courses — a single, complete program that takes you from your first
            line of code to a deployed, portfolio-ready engineer, with a real internship built in.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="train-facts">
            <span>Live &amp; mentor-led</span>
            <span>Build real projects</span>
            <span>Internship included</span>
            <span>Portfolio-ready</span>
          </div>
        </Reveal>

        {/* Two plans */}
        <Reveal delay={0.12}>
          <div className="plan-grid">
            {plans.map((p) => (
              <PlanCard key={p.id} id={p.id} />
            ))}
          </div>
        </Reveal>

        {/* What's inside the one package */}
        <Reveal delay={0.1}>
          <div className="modules-head">
            <h3 className="modules-title">Everything is included in the package</h3>
            <Link href="/program" className="modules-link">
              See full program details
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </Reveal>

        <div className="course-grid">
          {modules.map((c, i) => (
            <ModuleCard key={c.no} c={c} i={i} />
          ))}
        </div>

        {/* Roadmap — the step-by-step learning path */}
        <div className="train-roadmap">
          <Reveal delay={0.05}>
            <div style={{ textAlign: "center", maxWidth: "40ch", margin: "0 auto 40px" }}>
              <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>Your roadmap</p>
              <h3 className="h2" style={{ fontSize: "clamp(1.5rem,3.4vw,2.4rem)" }}>
                From first commit to <span className="grad-text">job-ready</span>
              </h3>
            </div>
          </Reveal>
          <ol className="roadmap">
            {roadmap.map((phase, i) => (
              <motion.li
                key={phase.title}
                className="roadmap__step"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="roadmap__marker">
                  <span className="roadmap__num">{i + 1}</span>
                </div>
                <div className="roadmap__body panel">
                  <div className="roadmap__head">
                    <h4 className="roadmap__title">{phase.title}</h4>
                    <span className="roadmap__dur">{phase.window}</span>
                  </div>
                  <ul className="roadmap__items">
                    {phase.items.map((it) => (
                      <li key={it}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <div className="train-cta">
            <div>
              <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>Ready to start building?</h3>
              <p className="muted" style={{ fontSize: "0.96rem" }}>Pick a plan and enroll — we&apos;ll help you get set up.</p>
            </div>
            <Link href="/register" className="btn btn-primary">
              Enroll now <Arrow />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
