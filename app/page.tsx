import CompanyHero from "@/components/company/CompanyHero";
import TechStack from "@/components/company/TechStack";
import Services from "@/components/company/Services";
import Products from "@/components/company/Products";
import Training from "@/components/company/Training";
import About from "@/components/About";
import CompanyCTA from "@/components/company/CompanyCTA";

export default function Home() {
  return (
    <>
      <CompanyHero />
      <TechStack />
      <Services />
      <Products />
      <Training />
      <About />
      <CompanyCTA />
    </>
  );
}
