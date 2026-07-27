"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export type StudentRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: string;
  experience: string;
  goal: string;
  status: string;
  createdAt: string;
};

export default function AdminDashboard({
  students,
  dbError,
}: {
  students: StudentRow[];
  dbError: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("All");
  const [selected, setSelected] = useState<StudentRow | null>(null);

  const planOptions = useMemo(
    () => ["All", ...Array.from(new Set(students.map((s) => s.plan)))],
    [students]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q);
      const matchesP = plan === "All" || s.plan === plan;
      return matchesQ && matchesP;
    });
  }, [students, query, plan]);

  const stats = useMemo(() => {
    const total = students.length;
    const now = Date.now();
    const week = students.filter(
      (s) => s.createdAt && now - new Date(s.createdAt).getTime() < 7 * 864e5
    ).length;
    const tracks = new Set(students.map((s) => s.plan)).size;
    return { total, week, tracks };
  }, [students]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="admin">
      {/* Topbar */}
      <header className="admin-top">
        <div className="admin-top__inner">
          <div className="admin-brand">
            <Logo size={30} />
            <span className="admin-tag">Admin</span>
          </div>
          <div className="admin-top__actions">
            <Link href="/" className="admin-link">View site</Link>
            <button onClick={logout} className="btn-logout">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2M10 12h10m0 0-3-3m3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container admin-body">
        <div className="admin-head">
          <div>
            <h1 className="admin-h1">Student registrations</h1>
            <p className="muted">Everyone who has enrolled through the site.</p>
          </div>
        </div>

        {dbError && (
          <div className="admin-alert">
            <strong>Can&apos;t reach the database.</strong> Check that MongoDB is running and{" "}
            <code>MONGODB_URI</code> is set. New registrations won&apos;t appear until it connects.
          </div>
        )}

        {/* Stats */}
        <div className="admin-stats">
          <StatCard label="Total students" value={stats.total} accent />
          <StatCard label="Joined this week" value={stats.week} />
          <StatCard label="Plans chosen" value={stats.tracks} />
        </div>

        {/* Toolbar */}
        <div className="admin-toolbar panel">
          <div className="admin-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" /><path d="m20 20-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email or phone…"
            />
          </div>
          <select value={plan} onChange={(e) => setPlan(e.target.value)} className="admin-filter">
            {planOptions.map((c) => (
              <option key={c} value={c}>{c === "All" ? "All plans" : c}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="admin-table-wrap panel">
          {filtered.length === 0 ? (
            <div className="admin-empty">
              <p style={{ fontWeight: 700, marginBottom: 4 }}>No students yet</p>
              <p className="muted">
                {students.length === 0
                  ? "Registrations submitted from the site will show up here."
                  : "No results match your search."}
              </p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Plan</th>
                  <th>Experience</th>
                  <th>Registered</th>
                  <th>Status</th>
                  <th aria-label="actions" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="cell-student">
                        <span className="cell-avatar">{initials(s.name)}</span>
                        <div>
                          <div className="cell-name">{s.name}</div>
                          <div className="cell-sub">{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="cell-course">{s.plan}</span></td>
                    <td className="cell-muted">{s.experience}</td>
                    <td className="cell-muted">{fmtDate(s.createdAt)}</td>
                    <td><span className={`badge badge--${s.status.toLowerCase()}`}>{s.status}</span></td>
                    <td>
                      <button className="cell-view" onClick={() => setSelected(s)}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <p className="admin-count muted">
          Showing {filtered.length} of {students.length} students
        </p>
      </div>

      {/* Detail drawer */}
      {selected && (
        <div className="drawer-overlay" onClick={() => setSelected(null)}>
          <aside className="drawer panel" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close" onClick={() => setSelected(null)} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <span className="drawer-avatar">{initials(selected.name)}</span>
            <h2 className="drawer-name">{selected.name}</h2>
            <span className={`badge badge--${selected.status.toLowerCase()}`}>{selected.status}</span>
            <dl className="drawer-list">
              <Row label="Email"><a href={`mailto:${selected.email}`}>{selected.email}</a></Row>
              <Row label="Phone"><a href={`tel:${selected.phone}`}>{selected.phone}</a></Row>
              <Row label="Plan">{selected.plan}</Row>
              <Row label="Experience">{selected.experience}</Row>
              <Row label="Registered">{fmtDate(selected.createdAt)}</Row>
              {selected.goal && <Row label="Goal">{selected.goal}</Row>}
            </dl>
            <a href={`mailto:${selected.email}`} className="btn btn-primary" style={{ width: "100%", marginTop: 6 }}>
              Email {selected.name.split(" ")[0]}
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`stat-card panel ${accent ? "stat-card--accent" : ""}`}>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="drawer-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

function fmtDate(iso: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
