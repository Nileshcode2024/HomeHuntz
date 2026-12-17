import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPin,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildBuilderProfiles } from "@/lib/builders";
import { buildPageMetadata } from "@/lib/seo";
import { HomeSearchBox } from "@/components/HomeSearchBox";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqSection } from "@/components/FaqSection";
import { SponsoredBanner } from "@/components/SponsoredBanner";
import type { FaqItem } from "@/lib/cms/types";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title:
    "HomeHuntz | Find a Home That Feels Right — Pune Residential Projects",
  description:
    "Discover Projects. Compare Locations. Find Your Future. Browse MahaRERA-registered new launch, trending, under-construction, and ready-to-move apartments across Pune.",
  path: "/",
});

const HOME_FAQS: FaqItem[] = [
  {
    question: "How do I verify a new-launch project in Pune under MahaRERA?",
    answer:
      "Every residential project over 500 sq.m or 8 units must display a MahaRERA registration number. Click the MahaRERA verification link on any HomeHuntz project page or search the registration ID on maharera.maharashtra.gov.in.",
  },
  {
    question: "Which localities in Pune are seeing the best new residential launches?",
    answer:
      "Pune West corridors like Hinjewadi, Mahalunge, Balewadi, Wakad, Baner, Punawale, Tathawade, and Ravet lead IT-driven demand along Metro Line 3 and the Mumbai–Pune Expressway.",
  },
  {
    question: "Do I need to create an account or login to browse HomeHuntz?",
    answer:
      "No. Public visitors can browse all projects, compare carpet areas, inspect MahaRERA numbers, and submit builder or site-visit enquiries without creating an account.",
  },
  {
    question: "What is the typical price range for new-launch 1, 2 & 3 BHK flats in Pune?",
    answer:
      "Entry-level new launches in Punawale and Tathawade start around ₹51–79 Lakhs, Hinjewadi and Mahalunge range from ₹64 Lakhs to ₹2.3+ Cr, and luxury 3 & 4 BHK residences in Balewadi and Pimple Nilakh start from ₹1.20 Cr onwards.",
  },
];

const WHY_PILLARS = [
  {
    icon: FileCheck2,
    title: "MahaRERA Transparency",
    description:
      "Every project highlights its MahaRERA registration status, validity timeline, and direct verification link upfront.",
  },
  {
    icon: Building2,
    title: "Carpet Area & Configs",
    description:
      "Compare exact RERA carpet areas (sq.ft), 1/2/3/4 BHK layouts, and indicative price bands clearly before shortlisting.",
  },
  {
    icon: Compass,
    title: "Location Comparison",
    description:
      "Evaluate Pune micro-markets with connectivity tables covering IT hubs, Metro stations, schools, and hospitals.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Login Required",
    description:
      "Browse freely without signups. Contact builders or request a site visit in seconds with one simple enquiry form.",
  },
];

export default async function HomePage() {
  const [projects, localities] = await Promise.all([
    cmsClient.getAllProjects(),
    cmsClient.getAllLocalities(),
  ]);

  const builders = buildBuilderProfiles(projects).slice(0, 8);
  const newLaunchProjects = projects.slice(0, 6);
  const trendingProjects = projects.slice(0, 3);
  const searchableProjects = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    builder: project.builder,
    locality: project.locality,
    localitySlug: project.localitySlug,
    startingPriceDisplay: project.startingPriceDisplay,
    reraNumber: project.rera.number,
    status: project.status,
  }));

  return (
    <div>
      {/* Warm Ivory Hero Section */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              Find a Home That Feels Right.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Discover Projects. Compare Locations. Find Your Future Home Here{" "}
              <span aria-hidden="true">🤞</span>
            </p>
          </div>

          <div className="mt-8">
            <HomeSearchBox
              localities={localities}
              projects={searchableProjects}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--color-text)]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 text-[var(--color-success)]"
                aria-hidden="true"
              />
              MahaRERA Verified Info
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 text-[var(--color-success)]"
                aria-hidden="true"
              />
              No Login or Registration
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-4 w-4 text-[var(--color-success)]"
                aria-hidden="true"
              />
              {projects.length} Active New Launches in Pune
            </span>
          </div>
        </div>
      </section>

      {/* New Launch Projects Grid (Pure White Surface) */}
      <section
        aria-labelledby="latest-launches-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Fresh Releases Across Pune
            </p>
            <h2
              id="latest-launches-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
            >
              New Launch Projects in Pune
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Compare configurations, carpet area ranges, possession timelines,
              and verified MahaRERA numbers.
            </p>
          </div>
          <Link
            href="/new-projects-in-pune"
            className="guava-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm"
          >
            View All {projects.length} Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newLaunchProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={idx < 3}
            />
          ))}
        </div>
      </section>

      {/* Trending Projects Section (Warm Ivory Surface) */}
      <section
        aria-labelledby="trending-heading"
        className="border-y border-[var(--color-border)] bg-[var(--color-background)] py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--color-highlight)]">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                High Buyer Interest
              </p>
              <h2
                id="trending-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
              >
                Trending Residential Projects
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">
                Most-searched developments across Hinjewadi, Punawale, and
                Mahalunge.
              </p>
            </div>
            <Link
              href="/trending"
              className="guava-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm"
            >
              See All Trending
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {trendingProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                isTrending
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sponsored Placement (Berry Pink) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <SponsoredBanner variant="berry" />
      </section>

      {/* Popular Locations */}
      <section
        aria-labelledby="localities-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Compare Locations
            </p>
            <h2
              id="localities-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
            >
              Top Growth Locations in Pune
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Explore per-sq.ft rates, connectivity drivers, and active projects
              by Pune micro-market.
            </p>
          </div>
          <Link
            href="/locations"
            className="guava-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm"
          >
            All {localities.length} Locations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {localities.slice(0, 10).map((loc) => (
            <Link
              key={loc.slug}
              href={`/new-projects-in-pune/${loc.slug}`}
              className="guava-card group rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                  <MapPin
                    className="h-4 w-4 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  {loc.name}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--color-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                {loc.zone}
              </p>
              <p className="mt-3 text-xs font-extrabold text-[var(--color-accent)]">
                {loc.avgStartingPrice}
              </p>
              <p className="text-[11px] text-[var(--color-muted)]">
                {loc.priceRangePerSqFt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Builders */}
      <section
        aria-labelledby="builders-heading"
        className="border-y border-[var(--color-border)] bg-[var(--color-background)] py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Trusted Developers
              </p>
              <h2
                id="builders-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
              >
                Explore Projects by Builder
              </h2>
            </div>
            <Link
              href="/builders"
              className="guava-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm"
            >
              View All Builders
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {builders.map((b) => (
              <Link
                key={b.slug}
                href={`/builders/${b.slug}`}
                className="guava-card group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-background)] text-[var(--color-accent)]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[var(--color-secondary)]/45 px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-text)]">
                    {b.projects.length} Project
                    {b.projects.length > 1 ? "s" : ""}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                  {b.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {b.localities.join(" • ")}
                </p>
                <p className="mt-2 text-xs font-bold text-[var(--color-accent)]">
                  From {b.minPriceDisplay}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why HomeHuntz */}
      <section
        aria-labelledby="why-choose-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
            Built For Clarity
          </p>
          <h2
            id="why-choose-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
          >
            Why Pune Buyers Trust HomeHuntz
          </h2>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="guava-card rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[#292929]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FaqSection
          title="Frequently Asked Questions About Pune Projects"
          subtitle="Clear answers on MahaRERA verification, Pune pricing, and browsing without registration."
          faqs={HOME_FAQS}
        />
      </div>

      {/* Promotional Coral Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <SponsoredBanner
          variant="coral"
          projectName="Godrej Elanor — Mahalunge, Pune West"
          projectHref="/projects/godrej-elanor-mahalunge"
          description="Riverside 3 BHK residences across 5 acres of open space starting at ₹1.74 Cr* with MahaRERA ID PR1260002602617."
        />
      </section>
    </div>
  );
}
