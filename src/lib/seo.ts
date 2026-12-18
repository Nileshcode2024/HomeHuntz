import type { Metadata } from "next";
import { SITE_CONFIG } from "./config";
import type { FaqItem, GoogleReviewsResult, Locality, Project } from "./cms/types";

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${clean === "/" ? "" : clean}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/og-default.png",
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  let imageUrl = ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage);
  if (
    imageUrl.startsWith("https://lh3.googleusercontent.com/d/") &&
    !imageUrl.includes("=")
  ) {
    imageUrl = `${imageUrl}=w1200`;
  }

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
      },
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationAndSiteSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      legalName: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
      email: SITE_CONFIG.contact.email,
      logo: absoluteUrl("/images/og-default.png"),
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.contact.addressLine,
        addressLocality: SITE_CONFIG.contact.city,
        addressRegion: SITE_CONFIG.contact.state,
        postalCode: SITE_CONFIG.contact.postalCode,
        addressCountry: "IN",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      "@id": `${SITE_CONFIG.url}/#localbusiness`,
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.url,
      image: absoluteUrl("/images/og-default.png"),
      email: SITE_CONFIG.contact.email,
      priceRange: "₹55L - ₹3Cr+",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.contact.addressLine,
        addressLocality: SITE_CONFIG.contact.city,
        addressRegion: SITE_CONFIG.contact.state,
        postalCode: SITE_CONFIG.contact.postalCode,
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "City",
        name: "Pune",
        sameAs: "https://en.wikipedia.org/wiki/Pune",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_CONFIG.url}/new-projects-in-pune?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildProjectSchema(
  project: Project,
  googleReviews?: GoogleReviewsResult | null
) {
  const projectUrl = absoluteUrl(`/projects/${project.slug}`);
  const minPriceInr = project.startingPriceLakhs * 100000;
  const maxPriceLakhs = Math.max(
    ...project.configurations.map((c) => c.priceMaxLakhs),
    project.startingPriceLakhs
  );
  const maxPriceInr = maxPriceLakhs * 100000;

  const apartmentComplex: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    "@id": `${projectUrl}#complex`,
    name: project.name,
    description: project.geoSummary,
    url: projectUrl,
    image: project.images.map((img) => absoluteUrl(img.src)),
    address: {
      "@type": "PostalAddress",
      streetAddress: project.location.address,
      addressLocality: project.locality,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: project.location.lat,
      longitude: project.location.lng,
    },
    amenityFeature: project.amenities.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "LocationFeatureSpecification",
        name: item,
        value: true,
      }))
    ),
    identifier: {
      "@type": "PropertyValue",
      name: "MahaRERA Registration Number",
      value: project.rera.number,
    },
  };

  // STRICT SEO RULE: Add AggregateRating ONLY from real Google review data
  if (
    googleReviews?.isLive &&
    typeof googleReviews.rating === "number" &&
    typeof googleReviews.reviewCount === "number" &&
    googleReviews.reviewCount > 0
  ) {
    apartmentComplex.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: googleReviews.rating,
      reviewCount: googleReviews.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  const realEstateListing = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${projectUrl}#listing`,
    name: `${project.name} in ${project.locality}, Pune`,
    description: project.usp,
    url: projectUrl,
    datePosted: project.launchDateISO,
    dateModified: project.lastUpdated,
    about: { "@id": `${projectUrl}#complex` },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: minPriceInr,
      highPrice: maxPriceInr,
      offerCount: project.configurations.length,
      availability:
        project.status === "Ready to Move"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
      url: projectUrl,
    },
  };

  return [apartmentComplex, realEstateListing];
}

export function buildLocalitySchema(
  locality: Locality,
  projects: Project[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `New Residential Projects in ${locality.name}, Pune`,
    description: locality.geoSummary,
    url: absoluteUrl(`/new-projects-in-pune/${locality.slug}`),
    dateModified: locality.lastUpdated,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: absoluteUrl(`/projects/${project.slug}`),
        name: project.name,
      })),
    },
  };
}
