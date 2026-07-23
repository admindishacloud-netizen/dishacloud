import Reveal from "../Reveal";

type Svc = {
  tag: string;
  title: string;
  body: string;
  points: string[];
  icon: React.ReactNode;
};

const services: Svc[] = [
  {
    tag: "Web",
    title: "Web Application Development",
    body: "Fast, SEO-ready web apps on the MERN & MEAN stacks — from dashboards and portals to full SaaS platforms.",
    points: ["React & Next.js front-ends", "Node / Express & REST APIs", "MongoDB / SQL data layers"],
    icon: <><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3 9h18M8 21h8M12 18v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>,
  },
  {
    tag: "Mobile",
    title: "Mobile App Development",
    body: "Cross-platform iOS & Android apps from a single React Native codebase — native feel, offline-ready, store-published.",
    points: ["React Native / Expo", "Push, auth & offline sync", "Play Store & App Store ship"],
    icon: <><rect x="7" y="2" width="10" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></>,
  },
  {
    tag: "Gen AI",
    title: "Generative AI Products",
    body: "AI woven into real products — copilots, chat, RAG and automation — built on Node with modern LLM APIs.",
    points: ["LLM & RAG pipelines", "Chatbots & copilots", "Doc & workflow automation"],
    icon: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M19 15l.9 2.4M5 15l-.9 2.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>,
  },
  {
    tag: "Cloud · DevOps",
    title: "Cloud, DevOps & CI/CD",
    body: "We take it live and keep it live — containerised, deployed to AWS, with automated CI/CD pipelines and Git workflows.",
    points: ["AWS deploy & scaling", "Docker & CI/CD pipelines", "Git / GitHub workflows"],
    icon: <><path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 21h6M9.5 14.5 12 12l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
];

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "28ch", margin: "0 auto 18px" }}>
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 20 }}>What we deliver</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2">From idea to <span className="grad-text">production.</span></h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="lede" style={{ textAlign: "center", margin: "0 auto 60px", maxWidth: "58ch" }}>
            One studio for the whole build — design, front-end, back-end, mobile, AI and cloud.
            No hand-offs, no bloat, shipped end to end.
          </p>
        </Reveal>

        <div className="cap-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="glow-card" style={{ height: "100%" }}>
                <div className="glow-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{s.icon}</svg>
                </div>
                <span className="svc-tag">{s.tag}</span>
                <h3 style={{ fontSize: "1.24rem", margin: "10px 0 9px" }}>{s.title}</h3>
                <p className="muted" style={{ fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 16 }}>{s.body}</p>
                <ul className="svc-list">
                  {s.points.map((p) => (
                    <li key={p}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
