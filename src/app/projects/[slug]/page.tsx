import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Baby,
  Building,
  CheckCircle2,
  Clock,
  Dumbbell,
  ExternalLink,
  HeartPulse,
  Hospital,
  Landmark,
  Layers,
  Leaf,
  MapPin,
  Plane,
  School,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { slugifyBuilder } from "@/lib/builders";
import { SITE_CONFIG } from "@/lib/config";
import { fetchGoogleReviewsServer } from "@/lib/google-places";
import { buildPageMetadata, buildProjectSchema } from "@/lib/seo";
import { formatIsoDateReadable, getBhkSummary } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectGallery } from "@/components/ProjectGallery";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ProjectEnquiryMobileBar,
  ProjectEnquirySideCard,
} from "@/components/ProjectEnquirySticky";
import { ProjectStickyNavBar } from "@/components/ProjectStickyNavBar";
import { ProjectShareButton } from "@/components/ProjectShareButton";
import { JsonLd } from "@/components/JsonLd";
import type { AmenityCategory, LandmarkDistance } from "@/lib/cms/types";

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await cmsClient.getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await cmsClient.getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found | HomeHuntz",
      description: "Explore new residential projects in Pune.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  const bhkLabel = getBhkSummary(
    project.configurations.map((c) => c.bhkCount)
  );
  const pricePlain = project.startingPriceDisplay.replace("*", "");

  return buildPageMetadata({
    title: `${project.name} ${project.locality} Pune | ${bhkLabel} from ${pricePlain} | RERA ${project.rera.number} | HomeHuntz`,
    description: project.geoSummary,
    path: `/projects/${project.slug}`,
    ogImage: project.images[0]?.src,
  });
}

const AMENITY_ICONS: Record<AmenityCategory, typeof Dumbbell> = {
  Sports: Dumbbell,
  Wellness: HeartPulse,
  Kids: Baby,
  Security: ShieldCheck,
  "Green/Eco": Leaf,
  Clubhouse: Sparkles,
};

const LANDMARK_ICONS: Record<LandmarkDistance["category"], typeof MapPin> = {
  "IT Park": Building,
  Metro: TrainFront,
  Airport: Plane,
  School: School,
  Hospital: Hospital,
  "Highway/Mall": Landmark,
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await cmsClient.getProjectBySlug(slug);
  if (!project) notFound();

  const [relatedProjects, reviewsData] = await Promise.all([
    cmsClient.getRelatedProjects(project, 3),
    fetchGoogleReviewsServer({
      placeId: project.googlePlaceId,
      fallbackUrl: project.googleMapsReviewUrl,
      projectName: project.name,
    }),
  ]);

  const projectSchemas = buildProjectSchema(project, reviewsData);
  const bhkSummary = getBhkSummary(
    project.configurations.map((c) => c.bhkCount)
  );
  const firstConfig = project.configurations[0];
  const builderSlug = slugifyBuilder(project.builder);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    project.location.googleMapsQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const uniqueCarpetRanges = new Set(
    project.configurations.map((c) => c.carpetAreaSqFt)
  );
  const sharedRangeNote =
    project.configurations.length > 1 && uniqueCarpetRanges.size === 1;

  const stickySections = [
    { id: "overview-section", label: "About the Project" },
    { id: "rera-section", label: "RERA & Possession" },
    { id: "floor-plans-section", label: "Floor Plans & Pricing" },
    { id: "specs-section", label: "Specifications" },
    { id: "amenities-section", label: "Amenities" },
    { id: "reviews-section", label: "Google Reviews" },
    { id: "location-section", label: "Location & Connectivity" },
    { id: "faqs-section", label: "FAQs" },
    ...(relatedProjects.length > 0
      ? [{ id: "similar-section", label: "Similar Projects" }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-7xl overflow-x-clip px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:pb-14">
      <JsonLd data={projectSchemas} />
      <ProjectStickyNavBar
        projectName={project.name}
        locality={project.locality}
        localitySlug={project.localitySlug}
        startingPriceDisplay={project.startingPriceDisplay}
        sections={stickySections}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "New Launch Projects", path: "/new-projects-in-pune" },
          {
            name: project.locality,
            path: `/new-projects-in-pune/${project.localitySlug}`,
          },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-8 lg:col-span-8">
          {/* Header Block */}
          <header id="overview-section" className="scroll-mt-44 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-[#292929]">
                  {project.status}
                </span>
                <span className="rounded-full bg-[var(--color-success)] px-3 py-1 font-mono text-xs font-semibold text-white">
                  MahaRERA: {project.rera.number}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Last updated: {formatIsoDateReadable(project.lastUpdated)}
                </span>
                <ProjectShareButton
                  projectName={project.name}
                  locality={project.locality}
                  startingPriceDisplay={project.startingPriceDisplay}
                  slug={project.slug}
                />
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
                {project.name} — {project.locality}, Pune
              </h1>
              <p className="mt-1.5 text-sm font-medium text-[var(--color-muted)]">
                By{" "}
                <Link
                  href={`/builders/${builderSlug}`}
                  className="font-bold text-[var(--color-text)] hover:text-[var(--color-accent)] hover:underline"
                >
                  {project.builder}
                </Link>
                {" • "}
                <Link
                  href={`/new-projects-in-pune/${project.localitySlug}`}
                  className="font-semibold text-[var(--color-accent)] hover:underline"
                >
                  {project.microLocation}
                </Link>
              </p>
              <p className="mt-2 text-base font-medium text-[var(--color-text)]">
                {project.usp}
              </p>
            </div>
          </header>

          {/* Image Gallery */}
          <ProjectGallery images={project.images} projectName={project.name} />

          {/* Key Metrics */}
          <section
            aria-label="Launch and possession summary"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            <div className="guava-card rounded-2xl p-4">
              <p className="text-xs text-[var(--color-muted)]">Starting Price</p>
              <p className="mt-1 text-lg font-extrabold text-[var(--color-accent)]">
                {project.startingPriceDisplay}
              </p>
            </div>
            <div className="guava-card rounded-2xl p-4">
              <p className="text-xs text-[var(--color-muted)]">Configurations</p>
              <p className="mt-1 text-lg font-extrabold text-[var(--color-text)]">
                {bhkSummary}
              </p>
            </div>
            <div className="guava-card rounded-2xl p-4">
              <p className="text-xs text-[var(--color-muted)]">Status</p>
              <p className="mt-1 text-lg font-extrabold text-[var(--color-text)]">
                {project.status}
              </p>
            </div>
            <div className="guava-card rounded-2xl p-4">
              <p className="text-xs text-[var(--color-muted)]">
                Possession Date
              </p>
              <p className="mt-1 text-lg font-extrabold text-[var(--color-accent)]">
                {project.possessionDate}
              </p>
            </div>
          </section>

          {/* GEO Answer Block */}
          <div
            aria-label="Quick factual summary"
            className="rounded-2xl border-l-4 border-[var(--color-accent)] bg-[var(--color-background)] p-4"
          >
            <p className="text-sm leading-relaxed text-[var(--color-text)]">
              {project.geoSummary}
            </p>
          </div>

          {/* MahaRERA & Possession */}
          <section
            id="rera-section"
            aria-labelledby="rera-possession-heading"
            className="guava-card scroll-mt-44 rounded-2xl p-6"
          >
            <h2
              id="rera-possession-heading"
              className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
            >
              Is {project.name} RERA Registered &amp; What Is the Possession Date?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
              {project.name} in {project.locality} is listed with MahaRERA
              reference{" "}
              <strong className="font-mono text-[var(--color-text)]">
                {project.rera.number}
              </strong>{" "}
              ({project.rera.status}). Construction status is{" "}
              <strong>{project.status}</strong> with committed possession in{" "}
              <strong>{project.possessionDate}</strong>.
            </p>

            <div className="mt-4 space-y-4">
              {project.reraDetails && project.reraDetails.length > 0 ? (
                project.reraDetails.map((detail) => {
                  const hasCompletionDates =
                    Boolean(detail.proposedCompletionDate) ||
                    Boolean(detail.revisedCompletionDate);
                  const hasInventory =
                    detail.totalUnitsForSale !== undefined ||
                    detail.totalUnitsSold !== undefined ||
                    detail.totalUnitsRemaining !== undefined;

                  return (
                    <div
                      key={detail.id}
                      className="rounded-xl border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-mono text-sm font-bold text-[var(--color-text)] sm:text-base">
                              {detail.reraNumber}
                            </p>
                            <span className="inline-flex items-center rounded-full bg-[var(--color-success)] px-2.5 py-0.5 text-[11px] font-bold text-white">
                              {detail.authorityName} · {detail.reraStatus}
                            </span>
                          </div>
                          {detail.promoterName && (
                            <p className="text-xs text-[var(--color-muted)] sm:text-sm">
                              Promoter:{" "}
                              <strong className="text-[var(--color-text)]">
                                {detail.promoterName}
                              </strong>
                              {detail.promoterType
                                ? ` (${detail.promoterType})`
                                : ""}
                            </p>
                          )}
                        </div>
                        <a
                          href={project.rera.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-success)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          Verify on Official MahaRERA
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      {(hasCompletionDates ||
                        detail.projectPhase ||
                        detail.uniqueConfiguration ||
                        hasInventory) && (
                        <dl className="mt-4 grid gap-3 border-t border-[var(--color-success)]/20 pt-4 text-xs sm:grid-cols-2 sm:text-sm lg:grid-cols-4">
                          {hasCompletionDates && (
                            <div className="rounded-lg bg-white/80 p-3">
                              <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                                Proposed / Revised Completion
                              </dt>
                              <dd className="mt-1 font-bold text-[var(--color-text)]">
                                {detail.proposedCompletionDate
                                  ? formatIsoDateReadable(
                                      detail.proposedCompletionDate
                                    )
                                  : "N/A"}
                                {detail.revisedCompletionDate
                                  ? ` / ${formatIsoDateReadable(
                                      detail.revisedCompletionDate
                                    )}`
                                  : ""}
                              </dd>
                            </div>
                          )}

                          {detail.projectPhase && (
                            <div className="rounded-lg bg-white/80 p-3">
                              <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                                Phase / Wings
                              </dt>
                              <dd className="mt-1 font-bold text-[var(--color-text)]">
                                {detail.projectPhase}
                              </dd>
                            </div>
                          )}

                          {detail.uniqueConfiguration && (
                            <div className="rounded-lg bg-white/80 p-3">
                              <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                                Registered Configurations
                              </dt>
                              <dd className="mt-1 font-bold text-[var(--color-text)]">
                                {detail.uniqueConfiguration}
                              </dd>
                            </div>
                          )}

                          {hasInventory && (
                            <div className="rounded-lg bg-white/80 p-3">
                              <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                                MahaRERA Unit Inventory
                              </dt>
                              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-bold text-[var(--color-text)]">
                                {detail.totalUnitsForSale !== undefined && (
                                  <span>
                                    For Sale: {detail.totalUnitsForSale}
                                  </span>
                                )}
                                {detail.totalUnitsSold !== undefined && (
                                  <span className="text-[var(--color-success)]">
                                    Sold: {detail.totalUnitsSold}
                                  </span>
                                )}
                                {detail.totalUnitsRemaining !== undefined && (
                                  <span className="text-[var(--color-accent)]">
                                    Remaining: {detail.totalUnitsRemaining}
                                  </span>
                                )}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 p-4">
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="font-bold text-[var(--color-text)]">
                      MahaRERA Registration: {project.rera.number}
                    </p>
                    {project.rera.validTill && (
                      <p className="text-[var(--color-muted)]">
                        Expected Completion: {project.rera.validTill}
                      </p>
                    )}
                  </div>
                  <a
                    href={project.rera.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-success)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                  >
                    Verify on Official MahaRERA
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* Flat Configurations & Carpet Area */}
          <section
            id="floor-plans-section"
            aria-labelledby="configs-heading"
            className="guava-card scroll-mt-44 rounded-2xl p-6"
          >
            <h2
              id="configs-heading"
              className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
            >
              What Is the Price &amp; Carpet Area of {bhkSummary} Flats in{" "}
              {project.name}?
            </h2>
            {firstConfig && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {project.name} offers {bhkSummary} residences starting at{" "}
                <strong className="text-[var(--color-accent)]">
                  {project.startingPriceDisplay}
                </strong>{" "}
                ({firstConfig.carpetAreaSqFt} carpet area range
                {sharedRangeNote
                  ? " across project configurations"
                  : ""}
                ). Compare configurations below.
              </p>
            )}

            <div className="mt-5 hidden overflow-hidden rounded-xl border border-[var(--color-border)] sm:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--color-background)] text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
                  <tr>
                    <th className="px-4 py-3">Configuration</th>
                    <th className="px-4 py-3">Carpet Area</th>
                    <th className="px-4 py-3">Indicative Price Range</th>
                    <th className="px-4 py-3">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {project.configurations.map((cfg) => (
                    <tr key={cfg.bhkType} className="bg-[var(--color-white)]">
                      <td className="px-4 py-3.5 font-bold text-[var(--color-text)]">
                        {cfg.bhkType}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-text)]">
                        {cfg.carpetAreaSqFt}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-[var(--color-accent)]">
                        {cfg.priceDisplay}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-muted)]">
                        {typeof cfg.availableUnits === "number"
                          ? `${cfg.availableUnits} units left`
                          : "Available (Enquire)"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid gap-3 sm:hidden">
              {project.configurations.map((cfg) => (
                <div
                  key={cfg.bhkType}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--color-text)]">
                      {cfg.bhkType}
                    </span>
                    <span className="font-bold text-[var(--color-accent)]">
                      {cfg.priceDisplay}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-[var(--color-muted)]">
                    <span>Carpet: {cfg.carpetAreaSqFt}</span>
                    <span>
                      {typeof cfg.availableUnits === "number"
                        ? `${cfg.availableUnits} units left`
                        : "Available"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Overview & Specifications */}
          <section
            id="specs-section"
            aria-labelledby="specs-heading"
            className="guava-card scroll-mt-44 rounded-2xl p-6"
          >
            <h2
              id="specs-heading"
              className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
            >
              Project Overview &amp; Key Specifications
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {project.overview.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[var(--color-text)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 overflow-hidden rounded-xl border border-[var(--color-border)]">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[var(--color-border)]">
                  <tr>
                    <th className="w-1/3 bg-[var(--color-background)] px-4 py-2.5 font-semibold text-[var(--color-text)]">
                      Developer
                    </th>
                    <td className="px-4 py-2.5 text-[var(--color-text)]">
                      <Link
                        href={`/builders/${builderSlug}`}
                        className="font-semibold text-[var(--color-accent)] hover:underline"
                      >
                        {project.builder}
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-[var(--color-background)] px-4 py-2.5 font-semibold text-[var(--color-text)]">
                      Land Parcel
                    </th>
                    <td className="px-4 py-2.5 text-[var(--color-text)]">
                      {project.totalLandArea}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-[var(--color-background)] px-4 py-2.5 font-semibold text-[var(--color-text)]">
                      Elevation
                    </th>
                    <td className="px-4 py-2.5 text-[var(--color-text)]">
                      {project.totalTowers
                        .toLowerCase()
                        .includes("high-rise") &&
                      project.floors.toLowerCase().includes("high-rise")
                        ? project.floors
                        : `${project.totalTowers} • ${project.floors}`}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-[var(--color-background)] px-4 py-2.5 font-semibold text-[var(--color-text)]">
                      Total Units
                    </th>
                    <td className="px-4 py-2.5 text-[var(--color-text)]">
                      {project.totalUnits > 0
                        ? `${project.totalUnits} Apartments`
                        : "On Request"}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-[var(--color-background)] px-4 py-2.5 font-semibold text-[var(--color-text)]">
                      Project Address
                    </th>
                    <td className="px-4 py-2.5 text-[var(--color-text)]">
                      {project.location.address}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Grouped Amenities */}
          <section
            id="amenities-section"
            aria-labelledby="amenities-heading"
            className="guava-card scroll-mt-44 rounded-2xl p-6"
          >
            <h2
              id="amenities-heading"
              className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
            >
              What Amenities Are Offered at {project.name}?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Lifestyle facilities grouped across Sports, Wellness, Kids,
              Security, Eco-Design, and Clubhouse zones.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.amenities.map((group) => {
                const Icon = AMENITY_ICONS[group.category] || Layers;
                return (
                  <div
                    key={group.category}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-text)]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[#292929]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {group.category}
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--color-muted)]">
                      {group.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Google Reviews */}
          <div id="reviews-section" className="scroll-mt-44">
            <GoogleReviewsSection
              projectName={project.name}
              reviewsData={reviewsData}
            />
          </div>

          {/* Connectivity & Map */}
          <section
            id="location-section"
            aria-labelledby="location-heading"
            className="guava-card scroll-mt-44 rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="location-heading"
                  className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
                >
                  Location &amp; Connectivity Near {project.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  {project.location.address}
                </p>
              </div>
              <a
                href={project.googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="guava-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative z-0 isolate mt-5 overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <iframe
                title={`Map of ${project.name} in ${project.locality}, Pune`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>

            <h3 className="mt-6 text-base font-bold text-[var(--color-text)]">
              Nearby Landmarks &amp; Commute Distances
            </h3>
            {/* Mobile Landmark Cards (prevents horizontal table overflow) */}
            <div className="mt-3 grid gap-2.5 sm:hidden">
              {project.location.nearbyLandmarks.map((lm) => {
                const Icon = LANDMARK_ICONS[lm.category] || MapPin;
                return (
                  <div
                    key={lm.name}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-text)]">
                        <Icon
                          className="h-3.5 w-3.5 text-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        {lm.category}
                      </span>
                      <span className="font-bold text-[var(--color-success)]">
                        {lm.distance} • {lm.driveTime}
                      </span>
                    </div>
                    <p className="mt-1 font-bold text-[var(--color-text)]">
                      {lm.name}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Desktop Landmarks Table */}
            <div className="mt-3 hidden overflow-x-auto rounded-xl border border-[var(--color-border)] sm:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--color-background)] text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
                  <tr>
                    <th className="px-4 py-2.5">Category</th>
                    <th className="px-4 py-2.5">Landmark</th>
                    <th className="px-4 py-2.5">Distance</th>
                    <th className="px-4 py-2.5">Est. Drive Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {project.location.nearbyLandmarks.map((lm) => {
                    const Icon = LANDMARK_ICONS[lm.category] || MapPin;
                    return (
                      <tr key={lm.name} className="bg-[var(--color-white)]">
                        <td className="px-4 py-3 font-medium text-[var(--color-text)]">
                          <span className="inline-flex items-center gap-1.5">
                            <Icon
                              className="h-4 w-4 text-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                            {lm.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-semibold text-[var(--color-text)]">
                          {lm.name}
                        </td>
                        <td className="px-4 py-3 text-[var(--color-muted)]">
                          {lm.distance}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[var(--color-success)]">
                          {lm.driveTime}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <div id="faqs-section" className="scroll-mt-44">
            <FaqSection
              title={`Frequently Asked Questions About ${project.name}`}
              faqs={project.faqs}
            />
          </div>
        </div>

        {/* Sticky Desktop Side Card */}
        <div className="min-w-0 lg:col-span-4">
          <ProjectEnquirySideCard
            project={project}
            whatsappNumber={SITE_CONFIG.contact.whatsappNumber}
            projectUrl={`${SITE_CONFIG.url}/projects/${project.slug}`}
          />
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section
          id="similar-section"
          aria-labelledby="related-projects-heading"
          className="mt-14 scroll-mt-44 border-t border-[var(--color-border)] pt-10"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="related-projects-heading"
              className="text-2xl font-extrabold text-[var(--color-text)]"
            >
              Similar Residential Projects in Pune
            </h2>
            <Link
              href={`/new-projects-in-pune/${project.localitySlug}`}
              className="text-sm font-bold text-[var(--color-accent)] hover:underline"
            >
              More in {project.locality} →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </section>
      )}

      <ProjectEnquiryMobileBar project={project} />
    </div>
  );
}
