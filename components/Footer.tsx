import { Logo } from "./Logo";
import { GMAIL_DEMO, PHONE_TEL, PHONE_DISPLAY } from "@/lib/contact";

export default function Footer() {
  const year = 2026;
  return (
    <footer style={{ borderTop: "1px solid var(--panel-border)", paddingTop: 64, paddingBottom: 40 }}>
      <div className="container">
        <div className="footer-grid">
          <div style={{ maxWidth: 340 }}>
            <Logo size={34} />
            <p className="muted" style={{ marginTop: 18, fontSize: "0.95rem", lineHeight: 1.7 }}>
              A solo cloud software studio. Build. Scale. Elevate.
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h4 className="footer-h">ClinicOS</h4>
              <a href="#product" className="footer-link">Product tour</a>
              <a href="#capabilities" className="footer-link">Why ClinicOS</a>
            </div>
            <div>
              <h4 className="footer-h">Studio</h4>
              <a href="#about" className="footer-link">About</a>
              <a href={GMAIL_DEMO} target="_blank" rel="noopener noreferrer" className="footer-link">Book a demo</a>
            </div>
            <div>
              <h4 className="footer-h">Contact</h4>
              <a href={GMAIL_DEMO} target="_blank" rel="noopener noreferrer" className="footer-link">Email us</a>
              <a href={PHONE_TEL} className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 5c0 8.3 6.7 15 15 15 .9 0 1.7-.6 1.9-1.5l.6-2.3a1.4 1.4 0 0 0-.8-1.6l-3-1.3a1.4 1.4 0 0 0-1.6.4l-.8 1a11.6 11.6 0 0 1-5-5l1-.8a1.4 1.4 0 0 0 .4-1.6L9.9 3.2a1.4 1.4 0 0 0-1.6-.8L6 3A1.9 1.9 0 0 0 4.5 5H4Z" fill="currentColor" /></svg>
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        <div className="rule" style={{ margin: "44px 0 24px" }} />

        <div className="footer-bottom">
          <span className="muted" style={{ fontSize: "0.85rem" }}>
            © {year} dishacloud.com — All rights reserved.
          </span>
          <span className="muted" style={{ fontSize: "0.85rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Build · Scale · Elevate
          </span>
        </div>
      </div>
    </footer>
  );
}
