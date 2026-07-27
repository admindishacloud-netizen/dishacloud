"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { plans } from "@/lib/courses";

const experiences = ["Beginner", "Some coding", "Working developer"] as const;

export default function RegisterForm() {
  const params = useSearchParams();
  const presetId = params.get("plan") || "";
  const preset = plans.find((p) => p.id === presetId);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    plan: preset ? preset.label : "",
    experience: "Beginner",
    goal: "",
  });
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.plan) {
      setError("Please choose a plan.");
      setState("error");
      return;
    }
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("done");
    } catch (err: any) {
      setError(err.message);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <section className="auth-wrap">
        <div className="container">
          <div className="auth-card panel auth-card--center">
            <span className="auth-check">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <h1 className="auth-title">You&apos;re registered! 🎉</h1>
            <p className="muted" style={{ marginBottom: 24 }}>
              Thanks, {form.name.split(" ")[0]}. We&apos;ve saved your enrolment for the{" "}
              <strong>{form.plan}</strong> plan and will reach out on {form.email} soon.
            </p>
            <Link href="/" className="btn btn-primary">Back to home</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-wrap">
      <div className="orb orb-cyan" style={{ width: 420, height: 420, top: -140, left: -120 }} aria-hidden />
      <div className="container">
        <div className="auth-grid">
          <div className="auth-intro">
            <p className="eyebrow" style={{ marginBottom: 18 }}>Enroll with dishacloud</p>
            <h1 className="auth-heading">
              One program to <span className="grad-text">job-ready.</span>
            </h1>
            <p className="lede" style={{ marginTop: 16 }}>
              Everything is in one package — pick the plan that fits you. Live, mentor-led classes
              plus a real internship, taught by a working engineer.
            </p>
            <ul className="auth-perks">
              <li><Dot /> Complete full-stack curriculum</li>
              <li><Dot /> Build &amp; deploy real projects</li>
              <li><Dot /> Internship + portfolio included</li>
            </ul>
          </div>

          <form className="auth-card panel" onSubmit={onSubmit}>
            <h2 className="auth-title">Registration</h2>

            <div className="field">
              <label>Choose your plan</label>
              <div className="plan-picker">
                {plans.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    className={`plan-pick ${form.plan === p.label ? "is-active" : ""}`}
                    onClick={() => update("plan", p.label)}
                  >
                    <span className="plan-pick__radio" aria-hidden />
                    <span className="plan-pick__text">
                      <span className="plan-pick__name">{p.name}</span>
                      <span className="plan-pick__meta">{p.label}</span>
                    </span>
                    <span className="plan-pick__total">{p.duration}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" type="text" required value={form.name}
                onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required value={form.email}
                  onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="tel" required value={form.phone}
                  onChange={(e) => update("phone", e.target.value)} placeholder="+91 ..." />
              </div>
            </div>

            <div className="field">
              <label>Your experience</label>
              <div className="seg">
                {experiences.map((x) => (
                  <button type="button" key={x}
                    className={`seg__btn ${form.experience === x ? "is-active" : ""}`}
                    onClick={() => update("experience", x)}>
                    {x}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="goal">What do you want to achieve? <span className="opt">(optional)</span></label>
              <textarea id="goal" rows={3} value={form.goal}
                onChange={(e) => update("goal", e.target.value)}
                placeholder="e.g. switch careers into web development" />
            </div>

            {state === "error" && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary auth-submit" disabled={state === "loading"}>
              {state === "loading" ? "Submitting…" : "Register now"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="perk-dot" aria-hidden />;
}
