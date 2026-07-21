import React from "react";

/** Laptop frame — wrap a real screenshot (AppShot) as its child. */
export function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="laptop">
      <div className="laptop__screen">{children}</div>
      <div className="laptop__notch" />
      <div className="laptop__base" />
    </div>
  );
}

/** Phone frame — wrap a real screenshot (AppShot) as its child. */
export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <span className="phone__notch" />
        {children}
      </div>
    </div>
  );
}
