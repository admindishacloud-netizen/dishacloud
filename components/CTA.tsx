"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GMAIL_DEMO, PHONE_TEL, PHONE_DISPLAY } from "@/lib/contact";

export default function CTA() {
  const reduce = useReducedMotion();
  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <motion.div
          className="cta-panel"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="orb orb-cyan" style={{ width: 340, height: 340, top: "-40%", left: "10%" }} />
          <div className="orb orb-green" style={{ width: 300, height: 300, bottom: "-45%", right: "8%" }} />

          <p className="eyebrow" style={{ marginBottom: 22, justifyContent: "center" }}>Get started</p>
          <h2 className="display" style={{ fontSize: "clamp(2.2rem, 6vw, 4.4rem)", marginBottom: 22 }}>
            Run your clinic on <span className="grad-text">ClinicOS.</span>
          </h2>
          <p className="lede" style={{ margin: "0 auto 40px", textAlign: "center" }}>
            Book a walkthrough and see the whole platform — front desk to insight — on web
            and mobile, tailored to your facility.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={GMAIL_DEMO} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a demo
            </a>
            <a href={PHONE_TEL} className="btn btn-ghost" aria-label={`Call ${PHONE_DISPLAY}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 5c0 8.3 6.7 15 15 15 .9 0 1.7-.6 1.9-1.5l.6-2.3a1.4 1.4 0 0 0-.8-1.6l-3-1.3a1.4 1.4 0 0 0-1.6.4l-.8 1a11.6 11.6 0 0 1-5-5l1-.8a1.4 1.4 0 0 0 .4-1.6L9.9 3.2a1.4 1.4 0 0 0-1.6-.8L6 3A1.9 1.9 0 0 0 4.5 5H4Z" fill="currentColor" /></svg>
              {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
