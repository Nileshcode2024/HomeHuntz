import fs from "fs";
import path from "path";
import type { Locality, Project, ProjectRepository } from "./types";

const PROJECTS_DIR = path.join(process.cwd(), "data", "projects");
const LOCALITIES_FILE = path.join(
  process.cwd(),
  "data",
  "localities",
  "localities.json"
);

function readProjectsFromDisk(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"));

  const projects: Project[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf-8");
    const parsed = JSON.parse(raw) as Project;
    projects.push(parsed);
  }

  // Default order: newest launch first
  return projects.sort((a, b) =>
    b.launchDateISO.localeCompare(a.launchDateISO)
  );
}

function readLocalitiesFromDisk(): Locality[] {
  if (!fs.existsSync(LOCALITIES_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(LOCALITIES_FILE, "utf-8");
  return JSON.parse(raw) as Locality[];
}

export class LocalProjectRepository implements ProjectRepository {
  async getAllProjects(): Promise<Project[]> {
    return readProjectsFromDisk();
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const projects = readProjectsFromDisk();
    return projects.find((p) => p.slug === slug) ?? null;
  }

  async getProjectsByLocality(localitySlug: string): Promise<Project[]> {
    const projects = readProjectsFromDisk();
    return projects.filter((p) => p.localitySlug === localitySlug);
  }

  async getRelatedProjects(
    project: Project,
    limit = 3
  ): Promise<Project[]> {
    const projects = readProjectsFromDisk().filter(
      (p) => p.slug !== project.slug
    );
    const sameLocality = projects.filter(
      (p) => p.localitySlug === project.localitySlug
    );
    const others = projects.filter(
      (p) => p.localitySlug !== project.localitySlug
    );
    return [...sameLocality, ...others].slice(0, limit);
  }

  async getAllLocalities(): Promise<Locality[]> {
    return readLocalitiesFromDisk();
  }

  async getLocalityBySlug(slug: string): Promise<Locality | null> {
    const localities = readLocalitiesFromDisk();
    return localities.find((l) => l.slug === slug) ?? null;
  }
}
