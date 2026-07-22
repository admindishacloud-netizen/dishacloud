import React from "react";

export function LogoMark({
  size = 44,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * (96 / 118)}
      viewBox="0 0 118 96"
      fill="none"
      className={className}
      role="img"
      aria-label="dishacloud logo mark"
    >
      <defs>
        <linearGradient id="dc-grad" x1="20" y1="20" x2="112" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00B8FF" />
          <stop offset="1" stopColor="#00D084" />
        </linearGradient>
      </defs>

      {/* speed lines — cyan, blue, green (brand palette) */}
      <g strokeLinecap="round">
        <line x1="10" y1="34" x2="36" y2="34" stroke="#00B8FF" strokeWidth="6" />
        <line x1="3" y1="49" x2="32" y2="49" stroke="#2E7BFF" strokeWidth="6" />
        <line x1="12" y1="64" x2="34" y2="64" stroke="#00D084" strokeWidth="6" />
        <circle cx="10" cy="34" r="4.4" fill="#00B8FF" />
        <circle cx="3.5" cy="49" r="4.4" fill="#2E7BFF" />
        <circle cx="12" cy="64" r="4.4" fill="#00D084" />
      </g>

      {/* cloud (gradient) hugging the top-right */}
      <path
        d="M69 30c3.2-7.5 10.6-12.6 19-12.6 11.3 0 20.5 9.1 20.5 20.4 0 .8 0 1.5-.1 2.3 4.6 1.7 7.8 6.1 7.8 11.2 0 6.6-5.4 12-12 12H74"
        stroke="url(#dc-grad)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* bold D in brand ink / adapts via currentColor */}
      <path
        d="M46 16v64M46 16h16c17.7 0 32 14.3 32 32S79.7 80 62 80H46"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  size = 40,
  showText = true,
}: {
  size?: number;
  showText?: boolean;
}) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12, color: "var(--ink)" }}>
      <LogoMark size={size} />
      {showText && (
        <span
          style={{
            fontWeight: 800,
            fontSize: size * 0.5,
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          <span>disha</span>
          <span style={{ color: "#00B8FF" }}>cloud</span>
          <span style={{ color: "#00D084", fontWeight: 700 }}>.com</span>
        </span>
      )}
    </span>
  );
}
