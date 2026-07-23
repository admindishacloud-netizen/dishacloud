"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Reveal from "../Reveal";

export default function Products() {
  const reduce = useReducedMotion();
  return (
    <section id="products" className="section-pad" style={{ background: "linear-gradient(180deg, transparent, rgba(46,123,255,0.05) 45%, transparent)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "26ch", margin: "0 auto 18px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>Our products</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">Software we&nbsp;<span className="grad-text">shipped.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 56px", maxWidth: "56ch" }}>
            We don&apos;t just build for clients — we build and run our own products.
            Here&apos;s what real, in-production dishacloud software looks like.
          </p>
        </Reveal>

        {/* Featured — ClinicOS */}
        <div className="prod-feature">
          <div>
            <Reveal>
              <span className="prod-badge prod-badge--live"><span className="prod-badge__dot" /> Live product</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="prod-title">
                <span className="clinic-grad-text">ClinicOS</span> — the OS for modern clinics
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="muted" style={{ fontSize: "1.02rem", lineHeight: 1.7, marginBottom: 22, maxWidth: "52ch" }}>
                One platform to run a whole healthcare facility — front desk, OPD, IPD, laboratory,
                pharmacy, HRMS and insights — beautifully, on web and mobile. Eight modules,
                one login, one source of truth.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <ul className="prod-tags">
                {["OPD & EMR", "IPD & Wards", "Laboratory", "Pharmacy POS", "HRMS", "Insights"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.18}>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 26 }}>
                <a href="/clinicos" className="btn btn-primary">Explore ClinicOS <Arrow /></a>
              </div>
            </Reveal>
          </div>

          <motion.a
            href="/clinicos"
            className="prod-shot"
            aria-label="Open the ClinicOS product page"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
          >
            <div className="holo-glow" />
            <div className="laptop">
              <div className="laptop__screen">
                <div className="shot">
                  <Image src="/screens/web-dashboard.png" alt="ClinicOS dashboard" fill sizes="(max-width: 980px) 90vw, 560px" style={{ objectFit: "cover", objectPosition: "top center" }} />
                </div>
              </div>
              <div className="laptop__notch" />
              <div className="laptop__base" />
            </div>
          </motion.a>
        </div>

        {/* Upcoming */}
        <Reveal delay={0.05}>
          <div className="prod-upcoming">
            <div className="prod-upcoming__icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 16l1.5-4L11 9l3 3-3 4.5L7 18l-2-2Zm9-9 3-2 2 3-2 3-3-3ZM4 20l3-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <span className="prod-badge prod-badge--soon">Coming soon</span>
              <h3 style={{ fontSize: "1.3rem", margin: "10px 0 6px" }}>MR FUEL</h3>
              <p className="muted" style={{ fontSize: "0.96rem", lineHeight: 1.6, maxWidth: "50ch" }}>
                A next fuel-retail & fleet management platform in the works — same dishacloud
                DNA: one connected system, web and mobile, built to scale.
              </p>
            </div>
            <span className="prod-upcoming__tag">In development</span>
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
