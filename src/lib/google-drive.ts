import type { ProjectImage } from "@/lib/cms/types";

interface DriveEntry {
  id: string;
  title: string;
  isFolder: boolean;
}

const IMAGE_FILE_REGEX = /\.(jpe?g|png|webp|avif|gif)$/i;

/**
 * Normalizes any Google Drive share URL or file ID into a direct lh3 image URL.
 * Local paths and non-Drive URLs are returned unchanged.
 */
export function normalizeDriveImageUrl(src: string): string {
  const trimmed = (src || "").trim();
  if (!trimmed || trimmed.startsWith("/")) {
    return trimmed;
  }

  const filePathMatch = trimmed.match(
    /^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/
  );
  if (filePathMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${filePathMatch[1]}`;
  }

  if (/^https?:\/\/drive\.google\.com\/(open|uc)\b/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const id = parsed.searchParams.get("id");
      if (id) {
        return `https://lh3.googleusercontent.com/d/${id}`;
      }
    } catch {
      return trimmed;
    }
  }

  return trimmed;
}

/**
 * Extracts a Google Drive folder ID from either a raw ID or a folder share URL.
 */
export function extractDriveFolderId(input?: string): string {
  const trimmed = (input || "").trim();
  if (!trimmed) return "";

  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch?.[1]) return folderMatch[1];

  try {
    const url = new URL(trimmed);
    const idParam = url.searchParams.get("id");
    if (idParam) return idParam;
  } catch {
    // Plain folder ID passed directly
  }

  return trimmed;
}

/**
 * Normalizes "ProjectName_LocationName" or "Project Name" into a matching key.
 */
export function normalizeProjectFolderKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function formatImageCaption(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  const withoutPrefix = withoutExt.replace(/^\d+[-_\s]*/, "");
  return withoutPrefix
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function buildDriveProjectImage(
  entry: DriveEntry,
  projectName?: string,
  locality?: string
): ProjectImage {
  const label = formatImageCaption(entry.title) || "Project View";
  const prefix =
    projectName && locality
      ? `${projectName} ${locality} Pune`
      : projectName || "Pune New Launch";
  return {
    src: `https://lh3.googleusercontent.com/d/${entry.id}`,
    alt: `${prefix} — ${label}`,
    caption: projectName ? `${projectName} — ${label}` : label,
    width: 1200,
    height: 800,
  };
}

async function listPublicDriveFolderOnce(
  folderId: string,
  timeoutMs = 15000
): Promise<{ entries: DriveEntry[]; ok: boolean }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(
        folderId
      )}`,
      {
        signal: controller.signal,
        next: { revalidate: 300 },
      }
    );
    if (!res.ok) return { entries: [], ok: false };

    const html = await res.text();
    const entryRegex =
      /id="entry-([^"]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;
    const items: DriveEntry[] = [];

    for (const m of html.matchAll(entryRegex)) {
      const id = (m[1] || "").trim();
      const href = (m[2] || "").trim();
      const title = (m[3] || "").trim();
      if (!id || !title) continue;

      items.push({
        id,
        title,
        isFolder: href.includes("/folders/"),
      });
    }

    return { entries: items, ok: true };
  } catch {
    return { entries: [], ok: false };
  } finally {
    clearTimeout(timeout);
  }
}

async function listPublicDriveFolder(
  folderId: string
): Promise<{ entries: DriveEntry[]; ok: boolean }> {
  const first = await listPublicDriveFolderOnce(folderId, 15000);
  if (first.ok) return first;
  return listPublicDriveFolderOnce(folderId, 15000);
}

function toSortedProjectImages(entries: DriveEntry[]): DriveEntry[] {
  return entries
    .filter((entry) => !entry.isFolder && IMAGE_FILE_REGEX.test(entry.title))
    .sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { numeric: true })
    );
}

function registerProjectDriveEntries(
  map: Map<string, DriveEntry[]>,
  folderTitle: string,
  images: DriveEntry[]
) {
  if (images.length === 0) return;
  map.set(normalizeProjectFolderKey(folderTitle), images);
  const projectPrefix = folderTitle.split("_")[0]?.trim();
  if (projectPrefix) {
    const prefixKey = normalizeProjectFolderKey(projectPrefix);
    if (prefixKey && !map.has(prefixKey)) {
      map.set(prefixKey, images);
    }
  }
}

const DRIVE_CACHE_TTL_MS = 5 * 60 * 1000;
const DRIVE_RETRY_TTL_MS = 15 * 1000;
let cachedDrivePromise: {
  rootId: string;
  expiresAt: number;
  promise: Promise<Map<string, DriveEntry[]>>;
} | null = null;
let lastSuccessfulDriveMap: {
  rootId: string;
  map: Map<string, DriveEntry[]>;
} | null = null;

/**
 * Discovers project photos inside a shared Google Drive Pune folder.
 * Uses a 10m in-process promise cache so parallel SSG/ISR builds reuse one scan,
 * with automatic retry and stale-while-error fallback if Drive times out.
 * Supports both:
 *   - Pune / <Location> / <ProjectName>_<LocationName> / images...
 *   - Pune / <ProjectName>_<LocationName> / images...
 */
export async function fetchDriveFolderImagesByProject(): Promise<
  Map<string, DriveEntry[]>
> {
  const rootId = extractDriveFolderId(
    process.env.GOOGLE_DRIVE_PUNE_FOLDER_ID
  );
  if (!rootId) return new Map();

  const now = Date.now();
  if (
    cachedDrivePromise &&
    cachedDrivePromise.rootId === rootId &&
    cachedDrivePromise.expiresAt > now
  ) {
    return cachedDrivePromise.promise;
  }

  const promise = (async () => {
    const result = new Map<string, DriveEntry[]>();
    let hadFailure = false;

    const rootRes = await listPublicDriveFolder(rootId);
    if (!rootRes.ok) hadFailure = true;

    let topFolders = rootRes.entries.filter((entry) => entry.isFolder);
    if (topFolders.length === 0) {
      if (lastSuccessfulDriveMap?.rootId === rootId) {
        return lastSuccessfulDriveMap.map;
      }
      return result;
    }

    // If root is the parent "HomeHuntz" folder containing a "Pune" folder, descend into "Pune"
    const puneRoot =
      topFolders.length === 1 &&
      topFolders[0].title.trim().toLowerCase() === "pune"
        ? topFolders[0]
        : topFolders.find((f) => f.title.trim().toLowerCase() === "pune");

    if (puneRoot && !topFolders.some((f) => f.title.includes("_"))) {
      const puneRes = await listPublicDriveFolder(puneRoot.id);
      if (!puneRes.ok) hadFailure = true;
      const puneFolders = puneRes.entries.filter((entry) => entry.isFolder);
      if (puneFolders.length > 0) {
        topFolders = puneFolders;
      }
    }

    await Promise.all(
      topFolders.map(async (folder) => {
        const childRes = await listPublicDriveFolder(folder.id);
        if (!childRes.ok) hadFailure = true;

        const directImages = toSortedProjectImages(childRes.entries);
        if (directImages.length > 0 && folder.title.includes("_")) {
          registerProjectDriveEntries(result, folder.title, directImages);
        }

        const subFolders = childRes.entries.filter((child) => child.isFolder);
        await Promise.all(
          subFolders.map(async (projectFolder) => {
            const filesRes = await listPublicDriveFolder(projectFolder.id);
            if (!filesRes.ok) hadFailure = true;

            const imgs = toSortedProjectImages(filesRes.entries);
            registerProjectDriveEntries(result, projectFolder.title, imgs);
          })
        );
      })
    );

    if (result.size > 0 && !hadFailure) {
      lastSuccessfulDriveMap = { rootId, map: result };
    } else if (hadFailure && cachedDrivePromise?.rootId === rootId) {
      // Shorten TTL so incomplete Drive scans retry soon instead of sticking for 10 mins
      cachedDrivePromise.expiresAt = Date.now() + DRIVE_RETRY_TTL_MS;
      if (lastSuccessfulDriveMap?.rootId === rootId) {
        // Merge any newly found folders on top of last known complete map
        const merged = new Map(lastSuccessfulDriveMap.map);
        for (const [k, v] of result.entries()) merged.set(k, v);
        return merged;
      }
    }

    return result;
  })();

  cachedDrivePromise = {
    rootId,
    expiresAt: now + DRIVE_CACHE_TTL_MS,
    promise,
  };

  return promise;
}

/**
 * Resolves Drive photos for a given project if a matching folder exists under
 * GOOGLE_DRIVE_PUNE_FOLDER_ID, otherwise returns normalized fallback images.
 */
export function resolveProjectImagesWithDrive(
  projectName: string,
  locality: string,
  slug: string,
  fallbackImages: ProjectImage[],
  driveMap: Map<string, DriveEntry[]>
): ProjectImage[] {
  const candidateKeys = [
    normalizeProjectFolderKey(`${projectName}_${locality}`),
    normalizeProjectFolderKey(`${projectName} ${locality}`),
    normalizeProjectFolderKey(slug),
    normalizeProjectFolderKey(projectName),
  ];

  for (const key of candidateKeys) {
    const entries = driveMap.get(key);
    if (entries && entries.length > 0) {
      return entries.map((entry) =>
        buildDriveProjectImage(entry, projectName, locality)
      );
    }
  }

  return fallbackImages.map((img) => ({
    ...img,
    src: normalizeDriveImageUrl(img.src),
  }));
}
