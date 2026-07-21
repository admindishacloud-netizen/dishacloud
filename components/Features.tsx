import Reveal from "./Reveal";

const caps = [
  {
    title: "Cloud Infrastructure",
    body: "Multi-tenant architecture with database-per-tenant isolation, built to run reliably in the cloud from day one.",
    icon: (
      <>
        <path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 21h6M8 15h.01M12 15h.01M16 15h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Developer First",
    body: "Clean APIs, typed codebases, and maintainable systems — engineered by a developer, for real-world operations.",
    icon: (
      <>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Scalable Solutions",
    body: "From a single clinic to a network of stations — modules and tenants scale independently without a rebuild.",
    icon: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 10l6-6 6 7 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      </>
    ),
  },
  {
    title: "Secure & Reliable",
    body: "PII encryption at rest, role-based access, audit trails and blind-indexed search — compliance built in.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section id="capabilities" className="section-pad">
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 20 }}>Why ClinicOS</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="h2" style={{ maxWidth: 16 + "ch", marginBottom: 18 }}>
            Built to run in the <span className="grad-text">real world.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede" style={{ marginBottom: 60 }}>
            Four foundations that keep ClinicOS reliable on a busy clinic day — not just in a demo.
          </p>
        </Reveal>

        <div className="cap-grid">
          {caps.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="panel cap-card">
                <div className="cap-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    {c.icon}
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.3rem", margin: "22px 0 10px" }}>{c.title}</h3>
                <p className="muted" style={{ fontSize: "0.98rem", lineHeight: 1.65 }}>{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
