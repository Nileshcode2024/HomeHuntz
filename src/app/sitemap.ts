import type { MetadataRoute } from "next";
import { cmsClient } from "@/lib/cms";
import { buildBuilderProfiles } from "@/lib/builders";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, localities] = await Promise.all([
    cmsClient.getAllProjects(),
    cmsClient.getAllLocalities(),
  ]);
  const builders = buildBuilderProfiles(projects);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/new-projects-in-pune"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/trending"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/locations"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/builders"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/advertise"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/rera-disclaimer"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const localityRoutes: MetadataRoute.Sitemap = localities.map((loc) => ({
    url: absoluteUrl(`/new-projects-in-pune/${loc.slug}`),
    lastModified: new Date(loc.lastUpdated),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const builderRoutes: MetadataRoute.Sitemap = builders.map((b) => ({
    url: absoluteUrl(`/builders/${b.slug}`),
    lastModified: new Date("2026-12-08"),
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date(project.lastUpdated),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...localityRoutes,
    ...builderRoutes,
    ...projectRoutes,
  ];
}
