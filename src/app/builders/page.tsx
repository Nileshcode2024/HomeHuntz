import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildBuilderProfiles } from "@/lib/builders";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Top Real Estate Builders & Developers in Pune | HomeHuntz",
  description:
    "Browse Pune real estate developers including Godrej Properties, Mahindra Lifespaces, Rohan Builders, Shapoorji Pallonji, Lodha Group, Gera Developments, and more.",
  path: "/builders",
});

export default async function BuildersDirectoryPage() {
  const projects = await cmsClient.getAllProjects();
  const builders = buildBuilderProfiles(projects);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Builders", path: "/builders" },
        ]}
      />

      <header className="mb-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Pune Residential Builders &amp; Developers
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[var(--color-muted)]">
          Explore active new-launch projects across Pune grouped by developer.
          Inspect each builder&apos;s ongoing communities, configurations, and
          MahaRERA listings.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {builders.map((b) => (
          <Link
            key={b.slug}
            href={`/builders/${b.slug}`}
            className="guava-card group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[#292929]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[var(--color-background)] px-3 py-1 text-xs font-bold text-[var(--color-text)]">
                  {b.projects.length} Project{b.projects.length > 1 ? "s" : ""}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                {b.name}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                {b.localities.join(" • ")}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">
              <span className="font-bold text-[var(--color-accent)]">
                Starting {b.minPriceDisplay}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                View Profile
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
