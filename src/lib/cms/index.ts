import { cache } from "react";
import { SupabaseProjectRepository } from "./supabase-repository";
import type { Project, ProjectRepository } from "./types";

const repo = new SupabaseProjectRepository();

const getAllProjectsCached = cache(() => repo.getAllProjects());
const getProjectBySlugCached = cache((slug: string) =>
  repo.getProjectBySlug(slug)
);
const getProjectsByLocalityCached = cache((localitySlug: string) =>
  repo.getProjectsByLocality(localitySlug)
);
const getRelatedProjectsCached = cache((project: Project, limit = 3) =>
  repo.getRelatedProjects(project, limit)
);
const getAllLocalitiesCached = cache(() => repo.getAllLocalities());
const getLocalityBySlugCached = cache((slug: string) =>
  repo.getLocalityBySlug(slug)
);

/**
 * Active CMS repository instance (reads from HomeHuntz Supabase with local JSON fallback).
 * Per-request memoized via React cache() so generateMetadata and page renders share results.
 */
export const cmsClient: ProjectRepository = {
  getAllProjects: getAllProjectsCached,
  getProjectBySlug: getProjectBySlugCached,
  getProjectsByLocality: getProjectsByLocalityCached,
  getRelatedProjects: getRelatedProjectsCached,
  getAllLocalities: getAllLocalitiesCached,
  getLocalityBySlug: getLocalityBySlugCached,
};

export * from "./types";
