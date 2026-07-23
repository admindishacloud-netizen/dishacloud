import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AosInit from "@/components/AosInit";
import CustomCursor from "@/components/CustomCursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE = "https://dishacloud.com";
const DESC =
  "dishacloud is a cloud software studio. We build web apps, mobile apps and AI products end to end, deploy them on AWS, and train developers in the MERN & MEAN stacks, React Native, Gen AI, and CI/CD. Build. Scale. Elevate.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "dishacloud — Build. Scale. Elevate. | Cloud Software Studio",
    template: "%s | dishacloud",
  },
  description: DESC,
  keywords: [
    "dishacloud",
    "cloud software studio",
    "web application development",
    "mobile app development",
    "MERN stack",
    "MEAN stack",
    "React Native",
    "generative AI development",
    "AWS deployment",
    "CI/CD pipelines",
    "full stack training",
    "coding courses",
    "ClinicOS",
    "software company India",
  ],
  authors: [{ name: "dishacloud" }],
  creator: "dishacloud",
  publisher: "dishacloud",
  applicationName: "dishacloud",
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "dishacloud",
    title: "dishacloud — Build. Scale. Elevate.",
    description: DESC,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "dishacloud — Build. Scale. Elevate.",
    description: DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050b16",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "dishacloud",
  url: SITE,
  email: "admindishacloud@gmail.com",
  telephone: "+91-63828-30617",
  slogan: "Build. Scale. Elevate.",
  description: DESC,
  logo: `${SITE}/logo.png`,
  sameAs: ["https://www.instagram.com/dishacloud"],
  knowsAbout: [
    "Web Application Development",
    "Mobile App Development",
    "MERN Stack",
    "MEAN Stack",
    "React Native",
    "Generative AI",
    "AWS Deployment",
    "CI/CD Pipelines",
    "Git & GitHub",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: "ClinicOS", applicationCategory: "HealthApplication", operatingSystem: "Web, iOS, Android", url: `${SITE}/clinicos` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software development & cloud engineering" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full-stack developer training" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AosInit />
        <CustomCursor />
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
