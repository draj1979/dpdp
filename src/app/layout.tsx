import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { FloatingContact } from "@/components/FloatingContact";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = { themeColor: "#0a1b33", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "DPDP Compliance Services India | Kartavya Technology", template: "%s | Kartavya Technology" },
  description: "Kartavya Technology is a technology partner helping Indian enterprises implement DPDP Act compliance through data governance, privacy engineering, security controls and AI-powered automation.",
  applicationName: SITE.name,
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: SITE.name, legalName: SITE.legalName, url: SITE.url,
          logo: `${SITE.url}/logo.png`, email: SITE.email, telephone: SITE.phone, sameAs: [SITE.linkedin, SITE.twitter],
          address: { "@type": "PostalAddress", streetAddress: "419, Asset Alcazar, Sarjapur Road", addressLocality: "Bangalore", addressRegion: "Karnataka", addressCountry: "IN" },
        }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
