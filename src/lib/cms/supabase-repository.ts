import { getSupabasePublicClient } from "@/lib/supabase/client";
import {
  fetchDriveFolderImagesByProject,
  resolveProjectImagesWithDrive,
} from "@/lib/google-drive";
import { LocalProjectRepository } from "./local-repository";
import type {
  AmenityGroup,
  FaqItem,
  FlatConfiguration,
  Locality,
  Project,
  ProjectImage,
  ProjectRepository,
  ProjectStatus,
  ReraDetailRecord,
} from "./types";

interface LocalityRow {
  slug: string;
  name: string;
  zone: string;
  tagline: string;
  geo_summary: string;
  intro_paragraphs: string[];
  price_range_per_sq_ft: string;
  avg_starting_price: string;
  key_drivers: string[];
  connectivity_highlights: string[];
  faqs: FaqItem[];
  last_updated: string;
}

interface ReraDetailRow {
  id: string;
  rera_number: string;
  authority_name: string;
  proposed_completion_date: string | null;
  revised_completion_date: string | null;
  rera_status: string;
  project_phase: string | null;
  promoter_name: string | null;
  promoter_type: string | null;
  unique_configuration: string | null;
  total_units_for_sale: number | null;
  total_units_sold: number | null;
  total_units_remaining: number | null;
  updated_at: string | null;
}

interface ProjectRow {
  slug: string;
  is_dummy_sample: boolean;
  name: string;
  builder: string;
  builder_experience: string | null;
  locality: string;
  locality_slug: string;
  micro_location: string;
  city: string;
  starting_price_lakhs: number | string;
  starting_price_display: string;
  price_per_sq_ft: string | null;
  usp: string;
  badge: string | null;
  status: ProjectStatus;
  launch_date: string;
  launch_date_iso: string;
  possession_date: string;
  possession_year: number;
  rera: Project["rera"];
  total_land_area: string;
  total_towers: string;
  total_units: number;
  floors: string;
  last_updated: string;
  geo_summary: string;
  overview: string[];
  highlights: string[];
  configurations: FlatConfiguration[];
  amenities: AmenityGroup[];
  images: ProjectImage[];
  location: Project["location"];
  google_place_id: string | null;
  google_maps_review_url: string;
  faqs: FaqItem[];
  rera_details?: ReraDetailRow[] | null;
}

function mapLocalityRow(row: LocalityRow): Locality {
  return {
    slug: row.slug,
    name: row.name,
    zone: row.zone,
    tagline: row.tagline,
    geoSummary: row.geo_summary,
    introParagraphs: row.intro_paragraphs ?? [],
    priceRangePerSqFt: row.price_range_per_sq_ft,
    avgStartingPrice: row.avg_starting_price,
    keyDrivers: row.key_drivers ?? [],
    connectivityHighlights: row.connectivity_highlights ?? [],
    faqs: row.faqs ?? [],
    lastUpdated: row.last_updated,
  };
}

function mapReraDetailRow(row: ReraDetailRow): ReraDetailRecord {
  return {
    id: row.id,
    reraNumber: row.rera_number,
    authorityName: row.authority_name,
    proposedCompletionDate: row.proposed_completion_date ?? undefined,
    revisedCompletionDate: row.revised_completion_date ?? undefined,
    reraStatus: row.rera_status,
    projectPhase: row.project_phase ?? undefined,
    promoterName: row.promoter_name ?? undefined,
    promoterType: row.promoter_type ?? undefined,
    uniqueConfiguration: row.unique_configuration ?? undefined,
    totalUnitsForSale:
      row.total_units_for_sale !== null
        ? Number(row.total_units_for_sale)
        : undefined,
    totalUnitsSold:
      row.total_units_sold !== null ? Number(row.total_units_sold) : undefined,
    totalUnitsRemaining:
      row.total_units_remaining !== null
        ? Number(row.total_units_remaining)
        : undefined,
    updatedAt: row.updated_at ?? undefined,
  };
}

function mapProjectRow(
  row: ProjectRow,
  driveMap: Awaited<ReturnType<typeof fetchDriveFolderImagesByProject>>
): Project {
  const images = resolveProjectImagesWithDrive(
    row.name,
    row.locality,
    row.slug,
    row.images ?? [],
    driveMap
  );

  return {
    slug: row.slug,
    isDummySample: Boolean(row.is_dummy_sample),
    name: row.name,
    builder: row.builder,
    builderExperience: row.builder_experience ?? undefined,
    locality: row.locality,
    localitySlug: row.locality_slug,
    microLocation: row.micro_location,
    city: row.city,
    startingPriceLakhs: Number(row.starting_price_lakhs),
    startingPriceDisplay: row.starting_price_display,
    pricePerSqFt: row.price_per_sq_ft ?? undefined,
    usp: row.usp,
    badge: row.badge ?? undefined,
    status: row.status,
    launchDate: row.launch_date,
    launchDateISO: row.launch_date_iso,
    possessionDate: row.possession_date,
    possessionYear: Number(row.possession_year),
    rera: row.rera,
    reraDetails:
      row.rera_details && row.rera_details.length > 0
        ? row.rera_details.map(mapReraDetailRow)
        : undefined,
    totalLandArea: row.total_land_area,
    totalTowers: row.total_towers,
    totalUnits: Number(row.total_units ?? 0),
    floors: row.floors,
    lastUpdated: row.last_updated,
    geoSummary: row.geo_summary,
    overview: row.overview ?? [],
    highlights: row.highlights ?? [],
    configurations: row.configurations ?? [],
    amenities: row.amenities ?? [],
    images,
    location: row.location,
    googlePlaceId: row.google_place_id ?? undefined,
    googleMapsReviewUrl: row.google_maps_review_url,
    faqs: row.faqs ?? [],
  };
}

const PROJECT_SELECT_COLUMNS =
  "slug,is_dummy_sample,name,builder,builder_experience,locality,locality_slug,micro_location,city,starting_price_lakhs,starting_price_display,price_per_sq_ft,usp,badge,status,launch_date,launch_date_iso,possession_date,possession_year,rera,total_land_area,total_towers,total_units,floors,last_updated,geo_summary,overview,highlights,configurations,amenities,images,location,google_place_id,google_maps_review_url,faqs,rera_details(id,rera_number,authority_name,proposed_completion_date,revised_completion_date,rera_status,project_phase,promoter_name,promoter_type,unique_configuration,total_units_for_sale,total_units_sold,total_units_remaining,updated_at)";

const LOCALITY_SELECT_COLUMNS =
  "slug,name,zone,tagline,geo_summary,intro_paragraphs,price_range_per_sq_ft,avg_starting_price,key_drivers,connectivity_highlights,faqs,last_updated";

/**
 * Supabase-backed CMS repository for HomeHuntz projects and localities.
 * Falls back cleanly to LocalProjectRepository when Supabase env vars are missing
 * or if the remote Postgres endpoint is unreachable during local/offline builds.
 */
export class SupabaseProjectRepository implements ProjectRepository {
  private readonly fallback = new LocalProjectRepository();

  async getAllProjects(): Promise<Project[]> {
    const supabase = getSupabasePublicClient();
    if (!supabase) {
      return this.fallback.getAllProjects();
    }

    try {
      const [{ data, error }, driveMap] = await Promise.all([
        supabase
          .from("projects")
          .select(PROJECT_SELECT_COLUMNS)
          .order("launch_date_iso", { ascending: false }),
        fetchDriveFolderImagesByProject(),
      ]);

      if (error || !data || data.length === 0) {
        if (error) {
          console.warn(
            "Supabase getAllProjects fallback to local JSON:",
            error.message
          );
        }
        return this.fallback.getAllProjects();
      }

      return (data as unknown as ProjectRow[]).map((row) =>
        mapProjectRow(row, driveMap)
      );
    } catch (err) {
      console.warn("Supabase getAllProjects exception fallback:", err);
      return this.fallback.getAllProjects();
    }
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const supabase = getSupabasePublicClient();
    if (!supabase) {
      return this.fallback.getProjectBySlug(slug);
    }

    try {
      const [{ data, error }, driveMap] = await Promise.all([
        supabase
          .from("projects")
          .select(PROJECT_SELECT_COLUMNS)
          .eq("slug", slug)
          .maybeSingle(),
        fetchDriveFolderImagesByProject(),
      ]);

      if (error) {
        console.warn(
          "Supabase getProjectBySlug fallback to local JSON:",
          error.message
        );
        return this.fallback.getProjectBySlug(slug);
      }

      return data ? mapProjectRow(data as unknown as ProjectRow, driveMap) : null;
    } catch (err) {
      console.warn("Supabase getProjectBySlug exception fallback:", err);
      return this.fallback.getProjectBySlug(slug);
    }
  }

  async getProjectsByLocality(localitySlug: string): Promise<Project[]> {
    const supabase = getSupabasePublicClient();
    if (!supabase) {
      return this.fallback.getProjectsByLocality(localitySlug);
    }

    try {
      const [{ data, error }, driveMap] = await Promise.all([
        supabase
          .from("projects")
          .select(PROJECT_SELECT_COLUMNS)
          .eq("locality_slug", localitySlug)
          .order("launch_date_iso", { ascending: false }),
        fetchDriveFolderImagesByProject(),
      ]);

      if (error) {
        console.warn(
          "Supabase getProjectsByLocality fallback to local JSON:",
          error.message
        );
        return this.fallback.getProjectsByLocality(localitySlug);
      }

      return ((data ?? []) as unknown as ProjectRow[]).map((row) =>
        mapProjectRow(row, driveMap)
      );
    } catch (err) {
      console.warn("Supabase getProjectsByLocality exception fallback:", err);
      return this.fallback.getProjectsByLocality(localitySlug);
    }
  }

  async getRelatedProjects(
    project: Project,
    limit = 3
  ): Promise<Project[]> {
    const projects = (await this.getAllProjects()).filter(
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
    const supabase = getSupabasePublicClient();
    if (!supabase) {
      return this.fallback.getAllLocalities();
    }

    try {
      const { data, error } = await supabase
        .from("localities")
        .select(LOCALITY_SELECT_COLUMNS)
        .order("id", { ascending: true });

      if (error || !data || data.length === 0) {
        if (error) {
          console.warn(
            "Supabase getAllLocalities fallback to local JSON:",
            error.message
          );
        }
        return this.fallback.getAllLocalities();
      }

      return (data as unknown as LocalityRow[]).map(mapLocalityRow);
    } catch (err) {
      console.warn("Supabase getAllLocalities exception fallback:", err);
      return this.fallback.getAllLocalities();
    }
  }

  async getLocalityBySlug(slug: string): Promise<Locality | null> {
    const supabase = getSupabasePublicClient();
    if (!supabase) {
      return this.fallback.getLocalityBySlug(slug);
    }

    try {
      const { data, error } = await supabase
        .from("localities")
        .select(LOCALITY_SELECT_COLUMNS)
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        console.warn(
          "Supabase getLocalityBySlug fallback to local JSON:",
          error.message
        );
        return this.fallback.getLocalityBySlug(slug);
      }

      return data ? mapLocalityRow(data as unknown as LocalityRow) : null;
    } catch (err) {
      console.warn("Supabase getLocalityBySlug exception fallback:", err);
      return this.fallback.getLocalityBySlug(slug);
    }
  }
}
