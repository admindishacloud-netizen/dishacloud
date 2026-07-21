const items = [
  "OPD & EMR",
  "IPD & Wards",
  "Laboratory (LIS)",
  "Pharmacy POS",
  "HRMS & Payroll",
  "NABH Quality",
  "Insights & Reports",
  "Web & Mobile",
];

export default function Marquee() {
  return (
    <div style={{ padding: "36px 0", borderTop: "1px solid var(--panel-border)", borderBottom: "1px solid var(--panel-border)", background: "#fff" }}>
      <div className="marquee">
        {[0, 1].map((k) => (
          <div className="marquee__track" key={k} aria-hidden={k === 1}>
            {items.map((it) => (
              <span className="marquee__item" key={it}>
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
