import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Platform from "@/components/Platform";
import FeatureCarousel from "@/components/FeatureCarousel";
import AISection from "@/components/AISection";
import Features from "@/components/Features";
import About from "@/components/About";
import CTA from "@/components/CTA";

export default function Home() {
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
