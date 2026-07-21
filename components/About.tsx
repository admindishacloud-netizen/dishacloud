import Reveal from "./Reveal";

const values = [
  { k: "Build", d: "Ship real, production-grade systems — typed, tested, and maintainable." },
  { k: "Scale", d: "Architecture that grows from one tenant to a network without a rewrite." },
  { k: "Elevate", d: "Turn everyday operations into a fast, modern, delightful experience." },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="about-grid">
          <div>
            <Reveal>
              <p className="eyebrow" style={{ marginBottom: 20 }}>The Studio</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h2" style={{ marginBottom: 24, maxWidth: "18ch" }}>
                One founder. <span className="grad-text">Full-stack.</span> End to end.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede" style={{ marginBottom: 20 }}>
                dishacloud is a solo software studio. Every product — from the database
                schema to the mobile app to the deployment — is designed and built by one
                developer who owns the whole stack.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="muted" style={{ maxWidth: "52ch", lineHeight: 1.75 }}>
                That means no hand-offs, no bloat, and a direct line between the person using
                the software and the person who wrote it. Focused products, built to last.
              </p>
            </Reveal>
          </div>

          <div className="values">
            {values.map((v, i) => (
              <Reveal key={v.k} delay={i * 0.1}>
                <div className="value-row">
                  <span className="value-k grad-text">{v.k}</span>
                  <span className="value-d muted">{v.d}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
