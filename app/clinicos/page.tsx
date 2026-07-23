import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Platform from "@/components/Platform";
import FeatureCarousel from "@/components/FeatureCarousel";
import AISection from "@/components/AISection";
import Features from "@/components/Features";
import About from "@/components/About";
import CTA from "@/components/CTA";

const DESC =
  "ClinicOS by dishacloud is a complete operating system for modern clinics and hospitals — front desk, OPD, IPD, laboratory, pharmacy, HRMS and insights, on web and mobile.";

export const metadata: Metadata = {
  title: "ClinicOS — The OS for Modern Clinics & Hospitals",
  description: DESC,
  alternates: { canonical: "https://dishacloud.com/clinicos" },
  openGraph: {
    type: "website",
    url: "https://dishacloud.com/clinicos",
    title: "ClinicOS — The OS for Modern Clinics & Hospitals",
    description: DESC,
  },
};

export default function ClinicOSPage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Platform />
      <FeatureCarousel />
      <AISection />
      <Features />
      <About />
      <CTA />
    </>
  );
}
