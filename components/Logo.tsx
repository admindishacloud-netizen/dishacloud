import React from "react";

/**
 * The real dishacloud logo mark (D + cloud + speed lines).
 * Uses the exact brand raster asset at /public/logo-icon.png.
 */
export function LogoMark({
  size = 44,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/logo-icon.png"
      alt="dishacloud logo"
      width={Math.round(size * 1.55)}
      height={size}
      className={className}
      style={{ height: size, width: "auto", objectFit: "contain", display: "block" }}
    />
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
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--ink)" }}>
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
