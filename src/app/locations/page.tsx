import Link from "next/link";
import { ArrowRight, MapPin, TrendingUp } from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Pune Real Estate Locations | Compare Localities | HomeHuntz",
  description:
    "Compare Pune residential micro-markets including Hinjewadi, Mahalunge, Balewadi, Wakad, Baner, Punawale, Tathawade, Ravet, Kharadi, Hadapsar, and PCMC.",
  path: "/locations",
});

export default async function LocationsDirectoryPage() {
  const [localities, projects] = await Promise.all([
    cmsClient.getAllLocalities(),
    cmsClient.getAllProjects(),
  ]);

  const countByLocality = new Map<string, number>();
  for (const p of projects) {
    countByLocality.set(
      p.localitySlug,
      (countByLocality.get(p.localitySlug) ?? 0) + 1
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ]}
      />

      <header className="mb-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Explore Pune &amp; PCMC Locations
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[var(--color-muted)]">
          Compare per-sq.ft prices, connectivity highlights, and active new
          launches across {localities.length} residential corridors in Pune.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {localities.map((loc) => {
          const count = countByLocality.get(loc.slug) ?? 0;
          return (
            <Link
              key={loc.slug}
              href={`/new-projects-in-pune/${loc.slug}`}
              className="guava-card group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-background)] px-3 py-1 text-xs font-bold text-[var(--color-text)]">
                    {loc.zone}
                  </span>
                  <span className="rounded-full bg-[var(--color-secondary)]/45 px-2.5 py-0.5 text-xs font-bold text-[var(--color-text)]">
                    {count} {count === 1 ? "Launch" : "Launches"}
                  </span>
                </div>

                <h2 className="mt-4 flex items-center gap-2 text-xl font-extrabold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                  <MapPin
                    className="h-5 w-5 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  {loc.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {loc.tagline}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--color-muted)]">
                    Avg. Rate:{" "}
                    <strong className="text-[var(--color-text)]">
                      {loc.priceRangePerSqFt}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[var(--color-accent)]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    {loc.avgStartingPrice}
                  </span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                  View {loc.name} Projects
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
