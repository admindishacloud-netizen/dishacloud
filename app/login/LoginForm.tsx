"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed.");
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <section className="auth-wrap auth-wrap--narrow">
      <div className="orb orb-cyan" style={{ width: 380, height: 380, top: -120, right: -100 }} aria-hidden />
      <div className="container">
        <form className="auth-card panel auth-card--login" onSubmit={onSubmit}>
          <span className="auth-lock">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </span>
          <h1 className="auth-title" style={{ textAlign: "center" }}>Admin sign in</h1>
          <p className="muted" style={{ textAlign: "center", marginBottom: 22, fontSize: "0.92rem" }}>
            Sign in to view registered students.
          </p>

          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" required autoFocus value={form.username}
              onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
              placeholder="admin" autoComplete="username" />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" required value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              placeholder="••••••••" autoComplete="current-password" />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
          <p className="auth-alt">
            Want to enroll instead? <Link href="/register">Register here</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
