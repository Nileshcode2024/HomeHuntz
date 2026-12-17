import type { Project } from "./cms/types";

export interface BuilderProfile {
  slug: string;
  name: string;
  projects: Project[];
  localities: string[];
  minPriceLakhs: number;
  minPriceDisplay: string;
}

export function slugifyBuilder(name: string): string {
  return name
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildBuilderProfiles(projects: Project[]): BuilderProfile[] {
  const map = new Map<string, BuilderProfile>();

  for (const project of projects) {
    const slug = slugifyBuilder(project.builder);
    const existing = map.get(slug);
    if (!existing) {
      map.set(slug, {
        slug,
        name: project.builder,
        projects: [project],
        localities: [project.locality],
        minPriceLakhs: project.startingPriceLakhs,
        minPriceDisplay: project.startingPriceDisplay,
      });
    } else {
      existing.projects.push(project);
      if (!existing.localities.includes(project.locality)) {
        existing.localities.push(project.locality);
      }
      if (project.startingPriceLakhs < existing.minPriceLakhs) {
        existing.minPriceLakhs = project.startingPriceLakhs;
        existing.minPriceDisplay = project.startingPriceDisplay;
      }
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name)
  );
}
