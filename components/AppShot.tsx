"use client";

import { useState } from "react";

/**
 * A real-screenshot slot inside a device frame.
 * Drop the matching PNG into /public/screens/ and it renders automatically.
 * Until then it shows a clean, honest placeholder (no fake UI).
 */
export default function AppShot({ src, label, eager }: { src: string; label: string; eager?: boolean }) {
  const [ok, setOk] = useState(true);

  return (
    <div className="shot">
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${label} — ClinicOS screen`} onError={() => setOk(false)} loading={eager ? "eager" : "lazy"} decoding="async" />
      ) : (
        <div className="shot-ph">
          <span className="shot-ph__brand">ClinicOS</span>
          <span className="shot-ph__label">{label}</span>
          <span className="shot-ph__hint">{src}</span>
        </div>
      )}
    </div>
  );
}
