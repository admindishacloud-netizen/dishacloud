"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { GMAIL_CONTACT, PHONE_TEL, PHONE_DISPLAY } from "@/lib/contact";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/#training", label: "Training" },
  { href: "/clinicos", label: "ClinicOS" },
  { href: "/#about", label: "Studio" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "#ffffff",
        borderBottom: "1px solid var(--panel-border)",
        boxShadow: "0 1px 0 rgba(11,29,58,0.04)",
      }}
    >
      <nav
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}
      >
        <a href="/" aria-label="dishacloud home">
          <Logo size={34} />
        </a>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 34 }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
          <a href={PHONE_TEL} className="nav-call" aria-label={`Call ${PHONE_DISPLAY}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 5c0 8.3 6.7 15 15 15 .9 0 1.7-.6 1.9-1.5l.6-2.3a1.4 1.4 0 0 0-.8-1.6l-3-1.3a1.4 1.4 0 0 0-1.6.4l-.8 1a11.6 11.6 0 0 1-5-5l1-.8a1.4 1.4 0 0 0 .4-1.6L9.9 3.2a1.4 1.4 0 0 0-1.6-.8L6 3A1.9 1.9 0 0 0 4.5 5H4Z" fill="currentColor" /></svg>
            {PHONE_DISPLAY}
          </a>
          <a href={GMAIL_CONTACT} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: "11px 22px", fontSize: "0.9rem" }}>
            Start a project
          </a>
        </div>

        <button
          className="nav-burger"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          style={{ display: "none" }}
        >
          <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 2, transition: "0.3s", transform: open ? "translateY(6px) rotate(45deg)" : "none" }} />
          <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 2, margin: "5px 0", opacity: open ? 0 : 1, transition: "0.3s" }} />
          <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 2, transition: "0.3s", transform: open ? "translateY(-6px) rotate(-45deg)" : "none" }} />
        </button>
      </nav>

      {open && (
        <div className="mobile-menu" style={{ padding: "8px 24px 24px" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="mobile-link">
              {l.label}
            </a>
          ))}
          <a href={PHONE_TEL} onClick={() => setOpen(false)} className="mobile-link" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 5c0 8.3 6.7 15 15 15 .9 0 1.7-.6 1.9-1.5l.6-2.3a1.4 1.4 0 0 0-.8-1.6l-3-1.3a1.4 1.4 0 0 0-1.6.4l-.8 1a11.6 11.6 0 0 1-5-5l1-.8a1.4 1.4 0 0 0 .4-1.6L9.9 3.2a1.4 1.4 0 0 0-1.6-.8L6 3A1.9 1.9 0 0 0 4.5 5H4Z" fill="currentColor" /></svg>
            {PHONE_DISPLAY}
          </a>
          <a href={GMAIL_CONTACT} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 12, width: "100%" }}>
            Start a project
          </a>
        </div>
      )}
    </header>
  );
}
