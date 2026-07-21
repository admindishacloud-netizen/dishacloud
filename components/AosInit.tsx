"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/** Initialises AOS (Animate On Scroll) once on the client. */
export default function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return null;
}
