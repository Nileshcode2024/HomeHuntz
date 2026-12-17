import { notFound } from "next/navigation";
import { Building2, MapPin } from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildBuilderProfiles } from "@/lib/builders";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await cmsClient.getAllProjects();
  return buildBuilderProfiles(projects).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await cmsClient.getAllProjects();
  const builder = buildBuilderProfiles(projects).find((b) => b.slug === slug);
  if (!builder) {
    return buildPageMetadata({
      title: "Builder Not Found | HomeHuntz",
      description: "Explore residential builders in Pune.",
      path: `/builders/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${builder.name} Projects in Pune | New Launches from ${builder.minPriceDisplay} | HomeHuntz`,
    description: `Explore ${builder.projects.length} residential project(s) by ${builder.name} in Pune (${builder.localities.join(", ")}). Compare configurations, carpet areas, and MahaRERA details.`,
    path: `/builders/${builder.slug}`,
  });
}

export default async function BuilderProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await cmsClient.getAllProjects();
  const builder = buildBuilderProfiles(projects).find((b) => b.slug === slug);
  if (!builder) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Builders", path: "/builders" },
          { name: builder.name, path: `/builders/${builder.slug}` },
        ]}
      />

      <header className="mb-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-[#292929]">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Builder Profile
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
              {builder.name}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[var(--color-muted)]">
              <MapPin
                className="h-4 w-4 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              Active Pune Locations: {builder.localities.join(", ")} • Starting{" "}
              <strong className="text-[var(--color-accent)]">
                {builder.minPriceDisplay}
              </strong>
            </p>
          </div>
          <EnquiryTriggerButton
            label={`Contact ${builder.name} Desk`}
            projectName={`${builder.name} Projects`}
            intentLabel="Contact Builder"
          />
        </div>
      </header>

      <section aria-labelledby="builder-projects-heading">
        <h2
          id="builder-projects-heading"
          className="mb-6 text-2xl font-extrabold text-[var(--color-text)]"
        >
          New Launch Projects by {builder.name} ({builder.projects.length})
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {builder.projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={idx < 3}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
