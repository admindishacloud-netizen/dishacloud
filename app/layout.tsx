import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AosInit from "@/components/AosInit";
import CustomCursor from "@/components/CustomCursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE = "https://dishacloud.com";
const DESC =
  "ClinicOS by dishacloud is a complete operating system for modern clinics and hospitals — front desk, OPD, IPD, laboratory, pharmacy, HRMS and insights, on web and mobile.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "ClinicOS by dishacloud — The OS for Modern Clinics & Hospitals",
    template: "%s | ClinicOS by dishacloud",
  },
  description: DESC,
  keywords: [
    "ClinicOS",
    "clinic management software",
    "hospital management system",
    "HMS",
    "OPD software",
    "IPD software",
    "laboratory information system",
    "LIS",
    "pharmacy POS",
    "HRMS for hospitals",
    "NABH software",
    "dishacloud",
    "clinic software India",
  ],
  authors: [{ name: "dishacloud" }],
  creator: "dishacloud",
  publisher: "dishacloud",
  applicationName: "dishacloud",
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "ClinicOS by dishacloud",
    title: "ClinicOS — The OS for Modern Clinics & Hospitals",
    description: DESC,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClinicOS — The OS for Modern Clinics & Hospitals",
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
  "@type": "SoftwareApplication",
  name: "ClinicOS",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web, iOS, Android",
  url: SITE,
  description: DESC,
  offers: { "@type": "Offer", category: "SaaS" },
  featureList: [
    "OPD / EMR & Appointments",
    "IPD, Wards & Bedside Nursing",
    "Laboratory (LIS) & NABL QA",
    "Pharmacy POS & Cashier",
    "HRMS, Payroll & Attendance",
    "Insights, Reports & Accounting",
  ],
  publisher: { "@type": "Organization", name: "dishacloud", url: SITE, email: "admindishacloud@gmail.com", telephone: "+91-63828-30617", slogan: "Build. Scale. Elevate." },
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
