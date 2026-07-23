"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../Reveal";
import { GMAIL_TRAINING } from "@/lib/contact";

type Course = {
  no: string;
  title: string;
  level: string;
  body: string;
  learn: string[];
  icon: React.ReactNode;
};

const courses: Course[] = [
  {
    no: "01",
    title: "Full-Stack Web — MERN",
    level: "Beginner → Job-ready",
    body: "Build complete web apps with MongoDB, Express, React and Node — the industry-favourite JavaScript stack.",
    learn: ["React & hooks, routing, state", "Node / Express REST APIs", "MongoDB, auth & JWT", "A real deployed capstone app"],
    icon: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
  {
    no: "02",
    title: "Full-Stack Web — MEAN",
    level: "Beginner → Job-ready",
    body: "The Angular route to full-stack: MongoDB, Express, Angular and Node — typed, structured and enterprise-friendly.",
    learn: ["Angular components & services", "TypeScript & RxJS basics", "Express APIs + MongoDB", "End-to-end MEAN project"],
    icon: <><path d="M12 3 4 6l1.2 10L12 21l6.8-5L20 6 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8.5 15 12 7l3.5 8M9.6 13h4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
  {
    no: "03",
    title: "Mobile Apps — React Native",
    level: "Intermediate",
    body: "Ship real iOS & Android apps from one codebase — navigation, native modules, and store publishing.",
    learn: ["React Native & Expo", "Navigation & native APIs", "Offline, push & storage", "Publish to the app stores"],
    icon: <><rect x="7" y="2" width="10" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></>,
  },
  {
    no: "04",
    title: "Generative AI with Node",
    level: "Intermediate",
    body: "Add real AI to your apps — chatbots, copilots and RAG — using Node and modern LLM APIs, from prompt to product.",
    learn: ["LLM APIs & prompt design", "Embeddings & RAG search", "Build a working AI copilot", "Ship AI features safely"],
    icon: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></>,
  },
  {
    no: "05",
    title: "AWS Deployment & CI/CD",
    level: "Intermediate",
    body: "Take any app live and keep it live — containers, cloud servers and automated pipelines that deploy on every push.",
    learn: ["Docker & containers", "Deploy to AWS (EC2 · S3)", "CI/CD with GitHub Actions", "Zero-downtime releases"],
    icon: <><path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 21h6M9.5 14.5 12 12l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
  {
    no: "06",
    title: "Git & GitHub",
    level: "Foundation",
    body: "The version-control every engineer needs — branches, merges, pull requests and clean collaboration workflows.",
    learn: ["Git basics & branching", "Merges & conflict fixing", "Pull requests & reviews", "Team GitHub workflow"],
    icon: <><circle cx="6" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" /><circle cx="6" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" /><circle cx="18" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.6" /><path d="M6 8.4v7.2M18 10.4c0 3-2 4-5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>,
  },
];

function Card({ c, i }: { c: Course; i: number }) {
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
      <span className="course-card__level">{c.level}</span>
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

export default function Training() {
  return (
    <section id="training" className="section-pad">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "30ch", margin: "0 auto 18px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>Learn with dishacloud</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">Become a <span className="grad-text">full-stack engineer.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 20px", maxWidth: "60ch" }}>
            Hands-on, project-based training taught by a working engineer — not just theory.
            You&apos;ll build real apps and deploy them the way the industry actually does.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="train-facts">
            <span>Live &amp; mentor-led</span>
            <span>Build real projects</span>
            <span>Deploy to the cloud</span>
            <span>Portfolio-ready</span>
          </div>
        </Reveal>

        <div className="course-grid">
          {courses.map((c, i) => (
            <Card key={c.no} c={c} i={i} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="train-cta">
            <div>
              <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>Ready to start building?</h3>
              <p className="muted" style={{ fontSize: "0.96rem" }}>Tell us your background and the track you want — we&apos;ll help you pick.</p>
            </div>
            <a href={GMAIL_TRAINING} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Enquire about courses <Arrow />
            </a>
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
