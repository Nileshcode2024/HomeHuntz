import { TrendingUp } from "lucide-react";
import { cmsClient } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectCard } from "@/components/ProjectCard";
import { SponsoredBanner } from "@/components/SponsoredBanner";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Trending Residential Projects in Pune | HomeHuntz",
  description:
    "Discover the most-searched new launch residential projects in Pune West across Hinjewadi, Mahalunge, Punawale, Tathawade, and Balewadi.",
  path: "/trending",
});

export default async function TrendingPage() {
  const projects = await cmsClient.getAllProjects();
  const trending = projects.slice(0, 9);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Trending", path: "/trending" },
        ]}
      />

      <header className="mb-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-highlight)] px-3 py-1 text-xs font-bold text-white">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          Trending in Pune
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Trending New-Launch Projects in Pune
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[var(--color-muted)]">
          High-interest residential communities with verified MahaRERA details,
          transparent carpet areas, and upcoming possession schedules.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {trending.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={idx < 3}
            isTrending
          />
        ))}
      </div>

      <div className="mt-12">
        <SponsoredBanner variant="berry" />
      </div>
    </div>
  );
}
