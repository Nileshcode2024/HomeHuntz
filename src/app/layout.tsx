import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import { cmsClient } from "@/lib/cms";
import { buildOrganizationAndSiteSchema } from "@/lib/seo";
import { ThemeProvider } from "@/components/ThemeProvider";
import { EnquiryProvider } from "@/components/EnquiryContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryModal } from "@/components/EnquiryModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { AnalyticsAndConsent } from "@/components/AnalyticsAndConsent";
import { NavigationProgress } from "@/components/NavigationProgress";
import { JsonLd } from "@/components/JsonLd";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default:
      "HomeHuntz | Discover Projects. Compare Locations. Find Your Future.",
    template: "%s",
  },
  description: SITE_CONFIG.description,
  verification: SITE_CONFIG.analytics.googleSiteVerification
    ? { google: SITE_CONFIG.analytics.googleSiteVerification }
    : undefined,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [globalSchemas, projects] = await Promise.all([
    Promise.resolve(buildOrganizationAndSiteSchema()),
    cmsClient.getAllProjects(),
  ]);

  const headerProjects = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    locality: project.locality,
    startingPriceDisplay: project.startingPriceDisplay,
  }));

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preconnect"
          href="https://lh3.googleusercontent.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[var(--color-white)] text-[var(--color-text)]">
        <JsonLd data={globalSchemas} />
        <ThemeProvider>
          <EnquiryProvider>
            <Suspense fallback={null}>
              <NavigationProgress />
            </Suspense>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--color-text)] focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to main content
            </a>
            <Header projects={headerProjects} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <EnquiryModal whatsappNumber={SITE_CONFIG.contact.whatsappNumber} />
            <FloatingWhatsApp
              whatsappNumber={SITE_CONFIG.contact.whatsappNumber}
              projects={headerProjects}
              siteUrl={SITE_CONFIG.url}
            />
            <AnalyticsAndConsent ga4Id={SITE_CONFIG.analytics.ga4Id} />
          </EnquiryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
