function resolveSiteUrl(): string {
  const configured = (
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    ""
  ).trim();
  const hosted = (
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "")
  ).trim();

  const isLocalConfigured = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(
    configured
  );

  const chosen =
    (configured && (!isLocalConfigured || !hosted) ? configured : hosted) ||
    "https://homehuntz.in";

  return chosen.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  name: "HomeHuntz",
  legalName: "HomeHuntz Pune Real Estate Discovery",
  tagline: "Discover Projects. Compare Locations. Find Your Future.",
  description:
    "Discover MahaRERA-registered new-launch, trending, under-construction, and ready-to-move residential projects across Pune — Hinjewadi, Mahalunge, Balewadi, Wakad, Baner, Punawale, Tathawade, and Ravet.",
  url: resolveSiteUrl(),
  locale: "en-IN",
  country: "IN",
  city: "Pune",
  state: "Maharashtra",
  contact: {
    addressLine: "Baner",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "411045",
    country: "India",
    fullAddress: "Baner, Pune 411045",
    email: "hello@homehuntz.in",
    whatsappNumber: (
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
      process.env.WHATSAPP_NUMBER ||
      "919697221196"
    ).replace(/\D/g, ""),
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || process.env.GA4_ID || "",
    googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION || "",
  },
  mahareraPortal: "https://maharera.maharashtra.gov.in/",
} as const;
