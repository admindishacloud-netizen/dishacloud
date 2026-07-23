const stack = [
  "React", "Next.js", "Node.js", "Express", "MongoDB", "Angular",
  "React Native", "TypeScript", "Tailwind", "Redux", "REST & GraphQL",
  "AWS", "Docker", "GitHub Actions", "CI/CD", "Nginx", "Redis", "OpenAI · LLMs",
];

export default function TechStack() {
  return (
    <div className="tech-band">
      <div className="container" style={{ textAlign: "center", marginBottom: 26 }}>
        <p className="tech-band__label">The stack we build & teach on</p>
      </div>
      <div className="marquee">
        {[0, 1].map((k) => (
          <div className="marquee__track tech-track" key={k} aria-hidden={k === 1}>
            {stack.map((it) => (
              <span className="marquee__item tech-item" key={it}>
                {it}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
