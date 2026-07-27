import type { Metadata } from "next";
import Link from "next/link";
import { modules, roadmap, plans, weeklyPlan, internshipPlan } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Full-Stack Program — roadmap & plans",
  description:
    "One complete full-stack program: MERN, MEAN, React Native, Gen AI, AWS & CI/CD, Git — plus a real internship. Two plans: 4+2 or 6+6 months.",
};

export default function ProgramPage() {
  return (
    <div className="course-page">
      {/* Hero */}
      <section className="course-hero">
        <div className="orb orb-cyan" style={{ width: 460, height: 460, top: -160, right: -120 }} aria-hidden />
        <div className="container">
          <Link href="/#training" className="course-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Back to home
          </Link>

          <div className="course-hero__badges">
            <span className="course-hero__level">One complete package</span>
          </div>
          <h1 className="course-hero__title">The dishacloud Full-Stack Program</h1>
          <p className="course-hero__tagline" style={{ maxWidth: "56ch" }}>
            Everything in one package — web (MERN &amp; MEAN), mobile, Generative AI, cloud &amp; CI/CD,
            and Git — taught live and finished with a real internship. Choose one of two plans.
          </p>

          <div className="course-hero__cta" style={{ marginTop: 28 }}>
            <a href="#plans" className="btn btn-primary">
              See the two plans
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <Link href="/register" className="btn btn-ghost">Enroll now</Link>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="section-pad" style={{ paddingTop: "clamp(30px,4vw,56px)" }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 16 }}>Inside the package</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>
            Six areas, <span className="grad-text">one journey</span>
          </h2>
          <p className="lede" style={{ marginBottom: 40 }}>
            You don&apos;t pick a course — you get all of it, in the right order.
          </p>
          <div className="course-grid">
            {modules.map((m) => (
              <div key={m.no} className="course-card" style={{ paddingBottom: 26 }}>
                <div className="course-card__top">
                  <span className="course-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{m.icon}</svg>
                  </span>
                  <span className="course-card__no">{m.no}</span>
                </div>
                <h3 className="course-card__title">{m.title}</h3>
                <p className="course-card__body" style={{ marginBottom: 0 }}>{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="course-roadmap-sec section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 16 }}>Learning roadmap</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>
            What you&apos;ll <span className="grad-text">learn, step by step</span>
          </h2>
          <p className="lede" style={{ marginBottom: 44 }}>
            A guided path from your first commit to a deployed project and a real internship.
          </p>

          <ol className="roadmap">
            {roadmap.map((phase, i) => (
              <li key={phase.title} className="roadmap__step">
                <div className="roadmap__marker">
                  <span className="roadmap__num">{i + 1}</span>
                </div>
                <div className="roadmap__body panel">
                  <div className="roadmap__head">
                    <h3 className="roadmap__title">{phase.title}</h3>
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
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Week-by-week plan */}
      <section id="weekly" className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 16 }}>Week-by-week plan</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>
            The full <span className="grad-text">weekly schedule</span>
          </h2>
          <p className="lede" style={{ marginBottom: 40 }}>
            24 weeks of live classes, week by week (Career Pro pace). Accelerate covers the same
            core in an intensive 16 weeks — then everyone moves into the internship.
          </p>

          <div className="weekly">
            {weeklyPlan.map((block) => (
              <div key={block.phase} className="weekly-block">
                <div className="weekly-block__head">
                  <span className="weekly-block__range">{block.range}</span>
                  <h3 className="weekly-block__phase">{block.phase}</h3>
                </div>
                <div className="weekly-grid">
                  {block.weeks.map((w) => (
                    <div key={w.week} className="week-card panel">
                      <span className="week-card__no">{w.week}</span>
                      <h4 className="week-card__title">{w.title}</h4>
                      <ul className="week-card__topics">
                        {w.topics.map((t) => (
                          <li key={t}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Internship phase */}
            <div className="weekly-block">
              <div className="weekly-block__head">
                <span className="weekly-block__range">After classes</span>
                <h3 className="weekly-block__phase">Internship — real-world projects</h3>
              </div>
              <div className="weekly-grid weekly-grid--intern">
                <div className="week-card week-card--intern panel">
                  <span className="week-card__no">{internshipPlan.accelerate.range}</span>
                  <h4 className="week-card__title">{internshipPlan.accelerate.label}</h4>
                  <p className="week-card__note">{internshipPlan.accelerate.note}</p>
                </div>
                <div className="week-card week-card--intern week-card--featured panel">
                  <span className="week-card__no">{internshipPlan.careerPro.range}</span>
                  <h4 className="week-card__title">{internshipPlan.careerPro.label}</h4>
                  <p className="week-card__note">{internshipPlan.careerPro.note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "40ch", margin: "0 auto 40px" }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>Choose your plan</p>
            <h2 className="h2">Two plans. <span className="grad-text">Same package.</span></h2>
          </div>
          <div className="plan-grid">
            {plans.map((p) => (
              <div key={p.id} className={`plan-card ${p.featured ? "plan-card--featured" : ""}`}>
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
