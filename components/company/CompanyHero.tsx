"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import FlowField from "../FlowField";
import { GMAIL_CONTACT } from "@/lib/contact";
import HeroOrbit from "./HeroOrbit";

const line1 = ["Build.", "Scale.", "Elevate."];

const stat = [
  { n: "Web + Mobile", l: "Full-stack products" },
  { n: "Gen AI", l: "Built into the stack" },
  { n: "AWS · CI/CD", l: "Shipped & scaled" },
];

export default function CompanyHero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const yContent = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const yMedia = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0]);

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
  const word = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } };

  return (
    <section id="top" ref={ref} style={{ minHeight: "100svh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 96 }}>
      <div className="flow-sheen" />
      <FlowField />
      <div className="orb orb-cyan" style={{ width: 480, height: 480, top: "-10%", left: "-8%" }} />
      <div className="orb orb-green" style={{ width: 420, height: 420, bottom: "-16%", right: "-10%" }} />

      <motion.div className="container" style={{ opacity }}>
        <div className="hero-grid">
          <motion.div style={{ y: yContent }}>
            <motion.span
              className="badge-ai"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: 22 }}
            >
              <svg className="spark" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" fill="currentColor" /></svg>
              A cloud software studio · dishacloud
            </motion.span>

            <motion.h1 className="display" variants={container} initial="hidden" animate="show" style={{ marginBottom: 26 }}>
              <span style={{ display: "block", overflow: "hidden" }}>
                {line1.map((w, i) => (
                  <motion.span
                    key={i}
                    variants={word}
                    style={{ display: "inline-block", marginRight: "0.28em" }}
                    className={i === 2 ? "grad-text" : undefined}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }} style={{ marginBottom: 34 }}>
              We design and build cloud software end to end — web apps, mobile apps and
              AI-powered products — then deploy and scale them on AWS. And we teach the next
              generation of engineers to do the same.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.66, ease: [0.16, 1, 0.3, 1] }} style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#products" className="btn btn-primary">Explore our work <Arrow /></a>
              <a href="#training" className="btn btn-ghost">Learn with us</a>
            </motion.div>

            <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}>
              {stat.map((s) => (
                <div key={s.l}>
                  <div className="hero-stat__n grad-text">{s.n}</div>
                  <div className="hero-stat__l">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="chapter__media" style={{ y: yMedia }}>
            <HeroOrbit />
          </motion.div>
        </div>
      </motion.div>

      <motion.div className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }}>
        <span>Scroll</span>
        <span className="scroll-cue__line" />
      </motion.div>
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
