import type { Metadata } from "next";
import "./globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, buildOrganizationSchema } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AUTOMATEA | B2B Automation, Software Engineering & Growth Partner",
    template: "%s | AUTOMATEA",
  },
  description:
    "Engineered by IIT Alumni. Strategized by CAs & CSs. High-performance Next.js software, autonomous n8n workflows (Project Hermes & Jarvis), Technical SEO, and predictable B2B acquisition.",
  keywords: [
    "B2B automation agency",
    "n8n workflow automation",
    "Fractional CTO India",
    "Next.js SaaS development",
    "IIT alumni software agency",
    "CA CS business automation",
    "Technical SEO & Local SEO",
    "Project Hermes AI",
    "Project Jarvis AI",
  ],
  openGraph: {
    type: "website",
    siteName: "AUTOMATEA",
    title: "AUTOMATEA | B2B Automation, Software Engineering & Growth Partner",
    description:
      "Engineered by IIT Alumni. Strategized by CAs & CSs. Outsourced Fractional CTO & Growth Team for high-growth B2B enterprises.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "AUTOMATEA | Intelligent Automation & Growth Engineering",
    description:
      "We build high-performance software, deploy autonomous n8n workflows, and engineer predictable B2B acquisition.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#1C1E21] text-[#F8F9FA]">
        <JsonLd data={buildOrganizationSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#FFD60A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#1C1E21]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <CurrencyProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </CurrencyProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
