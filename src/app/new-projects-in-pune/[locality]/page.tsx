import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin, TrendingUp } from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildLocalitySchema, buildPageMetadata } from "@/lib/seo";
import { formatIsoDateReadable } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const revalidate = 300;

export async function generateStaticParams() {
  const localities = await cmsClient.getAllLocalities();
  return localities.map((loc) => ({ locality: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locality: string }>;
}) {
  const { locality: slug } = await params;
  const locality = await cmsClient.getLocalityBySlug(slug);
  if (!locality) {
    return buildPageMetadata({
      title: "Location Not Found | HomeHuntz",
      description: "Explore new residential projects across Pune.",
      path: `/new-projects-in-pune/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `New Projects in ${locality.name}, Pune | Flats from ${locality.avgStartingPrice} | HomeHuntz`,
    description: locality.geoSummary,
    path: `/new-projects-in-pune/${locality.slug}`,
  });
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ locality: string }>;
}) {
  const { locality: slug } = await params;
  const locality = await cmsClient.getLocalityBySlug(slug);
  if (!locality) notFound();

  const [localityProjects, allProjects, allLocalities] = await Promise.all([
    cmsClient.getProjectsByLocality(locality.slug),
    cmsClient.getAllProjects(),
    cmsClient.getAllLocalities(),
  ]);

  const fallbackNearby =
    localityProjects.length === 0 ? allProjects.slice(0, 3) : [];

  const schema = buildLocalitySchema(
    locality,
    localityProjects.length > 0 ? localityProjects : fallbackNearby
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          {
            name: locality.name,
            path: `/new-projects-in-pune/${locality.slug}`,
          },
        ]}
      />

      <header className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
          <span className="inline-flex items-center gap-1.5 font-bold text-[var(--color-accent)]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {locality.zone}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Last updated: {formatIsoDateReadable(locality.lastUpdated)}
          </span>
        </div>

        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
          New Residential Projects in {locality.name}, Pune
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[var(--color-muted)]">
          {locality.tagline}
        </p>

        <div className="mt-5 rounded-2xl border-l-4 border-[var(--color-accent)] bg-[var(--color-white)] p-4">
          <p className="text-sm font-medium leading-relaxed text-[var(--color-text)]">
            {locality.geoSummary}
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="guava-card rounded-xl p-4">
            <p className="text-xs text-[var(--color-muted)]">
              Average New-Launch Rate
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-lg font-extrabold text-[var(--color-text)]">
              <TrendingUp
                className="h-4 w-4 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              {locality.priceRangePerSqFt}
            </p>
          </div>
          <div className="guava-card rounded-xl p-4">
            <p className="text-xs text-[var(--color-muted)]">
              Typical Starting Ticket
            </p>
            <p className="mt-1 text-lg font-extrabold text-[var(--color-accent)]">
              {locality.avgStartingPrice}
            </p>
          </div>
          <div className="guava-card rounded-xl p-4">
            <p className="text-xs text-[var(--color-muted)]">
              Active Launches Listed
            </p>
            <p className="mt-1 text-lg font-extrabold text-[var(--color-text)]">
              {localityProjects.length > 0
                ? `${localityProjects.length} Active Project${
                    localityProjects.length > 1 ? "s" : ""
                  }`
                : "Nearby Pune West Options"}
            </p>
          </div>
        </div>
      </header>

      <section aria-labelledby="locality-projects-heading" className="mt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="locality-projects-heading"
            className="text-2xl font-extrabold text-[var(--color-text)]"
          >
            {localityProjects.length > 0
              ? `Featured Projects in ${locality.name}`
              : `No Direct Launch in ${locality.name} Listed Yet — Nearby Pune Projects`}
          </h2>
          <EnquiryTriggerButton
            label={`Get ${locality.name} Launch Alerts`}
            projectName={`${locality.name} New Launches`}
            locality={locality.name}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(localityProjects.length > 0
            ? localityProjects
            : fallbackNearby
          ).map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={idx < 3}
            />
          ))}
        </div>
      </section>

      <section className="guava-card mt-12 grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
            Why Buy a New Home in {locality.name}, Pune?
          </h2>
          {locality.introParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base"
            >
              {para}
            </p>
          ))}
        </div>

        <div className="space-y-5 rounded-2xl bg-[var(--color-background)] p-5">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text)]">
              Key Growth Drivers
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-[var(--color-text)]">
              {locality.keyDrivers.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]"
                    aria-hidden="true"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--color-border)] pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text)]">
              Connectivity Snapshot
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--color-muted)]">
              {locality.connectivityHighlights.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <FaqSection
          title={`Frequently Asked Questions About ${locality.name}`}
          faqs={locality.faqs}
        />
      </div>

      <section className="guava-card mt-6 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-[var(--color-text)]">
          Explore Other Pune Locations
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {allLocalities
            .filter((l) => l.slug !== locality.slug)
            .map((loc) => (
              <Link
                key={loc.slug}
                href={`/new-projects-in-pune/${loc.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-accent)]"
              >
                {loc.name}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
