"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Building2, MapPin, Search, X } from "lucide-react";
import type { Locality } from "@/lib/cms/types";

export interface SearchableProjectSummary {
  slug: string;
  name: string;
  builder: string;
  locality: string;
  localitySlug: string;
  startingPriceDisplay: string;
  reraNumber: string;
  status: string;
}

export const CONFIGURATION_OPTIONS = [
  { value: "1", label: "1 BHK" },
  { value: "2", label: "2 BHK" },
  { value: "3", label: "3 BHK" },
  { value: "4", label: "4 BHK" },
  { value: "5+", label: "5 BHK+" },
  { value: "office", label: "Office" },
  { value: "shop", label: "Shop" },
] as const;

export function HomeSearchBox({
  localities,
  projects = [],
}: {
  localities: Locality[];
  projects?: SearchableProjectSummary[];
}) {
  const router = useRouter();
  const projectContainerRef = useRef<HTMLDivElement>(null);
  const localityContainerRef = useRef<HTMLDivElement>(null);

  const [q, setQ] = useState("");
  const [localityQuery, setLocalityQuery] = useState("");
  const [locality, setLocality] = useState("");
  const [bhk, setBhk] = useState("");

  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [projectActiveIndex, setProjectActiveIndex] = useState(-1);

  const [isLocalityOpen, setIsLocalityOpen] = useState(false);
  const [localityActiveIndex, setLocalityActiveIndex] = useState(-1);

  const matchedProjects = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];

    return projects
      .filter((p) => {
        if (locality && p.localitySlug !== locality) return false;
        return (
          p.name.toLowerCase().includes(query) ||
          p.builder.toLowerCase().includes(query) ||
          p.locality.toLowerCase().includes(query) ||
          p.reraNumber.toLowerCase().includes(query)
        );
      })
      .slice(0, 6);
  }, [q, locality, projects]);

  const matchedLocalities = useMemo(() => {
    const query = localityQuery.trim().toLowerCase();
    if (!query) return localities;

    return localities.filter(
      (loc) =>
        loc.name.toLowerCase().includes(query) ||
        loc.zone.toLowerCase().includes(query) ||
        loc.slug.toLowerCase().includes(query)
    );
  }, [localityQuery, localities]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        projectContainerRef.current &&
        !projectContainerRef.current.contains(target)
      ) {
        setIsProjectOpen(false);
        setProjectActiveIndex(-1);
      }
      if (
        localityContainerRef.current &&
        !localityContainerRef.current.contains(target)
      ) {
        setIsLocalityOpen(false);
        setLocalityActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const showProjectDropdown = isProjectOpen && q.trim().length > 0;
  const showLocalityDropdown = isLocalityOpen;

  const resolveLocalitySlug = (): string => {
    if (locality) return locality;
    const typed = localityQuery.trim().toLowerCase();
    if (!typed) return "";
    const exact = localities.find(
      (loc) =>
        loc.name.toLowerCase() === typed || loc.slug.toLowerCase() === typed
    );
    if (exact) return exact.slug;
    if (matchedLocalities.length === 1) return matchedLocalities[0].slug;
    return "";
  };

  const navigateToListings = () => {
    const params = new URLSearchParams();
    const resolvedLocality = resolveLocalitySlug();
    const trimmedQ = q.trim();
    const fallbackQ =
      !resolvedLocality && localityQuery.trim()
        ? [trimmedQ, localityQuery.trim()].filter(Boolean).join(" ")
        : trimmedQ;

    if (fallbackQ) params.set("q", fallbackQ);
    if (resolvedLocality) params.set("locality", resolvedLocality);
    if (bhk) params.set("bhk", bhk);

    const qs = params.toString();
    setIsProjectOpen(false);
    setIsLocalityOpen(false);
    router.push(qs ? `/new-projects-in-pune?${qs}` : "/new-projects-in-pune");
  };

  const selectLocality = (loc: Locality) => {
    setLocality(loc.slug);
    setLocalityQuery(loc.name);
    setIsLocalityOpen(false);
    setLocalityActiveIndex(-1);
  };

  const clearLocality = () => {
    setLocality("");
    setLocalityQuery("");
    setLocalityActiveIndex(-1);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      showProjectDropdown &&
      projectActiveIndex >= 0 &&
      matchedProjects[projectActiveIndex]
    ) {
      setIsProjectOpen(false);
      router.push(`/projects/${matchedProjects[projectActiveIndex].slug}`);
      return;
    }
    navigateToListings();
  };

  const handleProjectKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showProjectDropdown || matchedProjects.length === 0) {
      if (e.key === "Escape") {
        setIsProjectOpen(false);
        setProjectActiveIndex(-1);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setProjectActiveIndex((prev) => (prev + 1) % matchedProjects.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setProjectActiveIndex((prev) =>
        prev <= 0 ? matchedProjects.length - 1 : prev - 1
      );
    } else if (e.key === "Escape") {
      setIsProjectOpen(false);
      setProjectActiveIndex(-1);
    }
  };

  const handleLocalityKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showLocalityDropdown || matchedLocalities.length === 0) {
      if (e.key === "Escape") {
        setIsLocalityOpen(false);
        setLocalityActiveIndex(-1);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setLocalityActiveIndex((prev) => (prev + 1) % matchedLocalities.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setLocalityActiveIndex((prev) =>
        prev <= 0 ? matchedLocalities.length - 1 : prev - 1
      );
    } else if (e.key === "Enter" && localityActiveIndex >= 0) {
      const selected = matchedLocalities[localityActiveIndex];
      if (selected) {
        e.preventDefault();
        selectLocality(selected);
      }
    } else if (e.key === "Escape") {
      setIsLocalityOpen(false);
      setLocalityActiveIndex(-1);
    }
  };

  return (
    <form
      action="/new-projects-in-pune"
      method="GET"
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search Pune residential projects and locations"
      className="guava-card rounded-2xl p-4 sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2" ref={projectContainerRef}>
          <label
            htmlFor="hero-q"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
          >
            Project or Builder
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--color-muted)]"
              aria-hidden="true"
            />
            <input
              id="hero-q"
              name="q"
              type="search"
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showProjectDropdown}
              aria-controls="hero-search-listbox"
              aria-activedescendant={
                showProjectDropdown &&
                projectActiveIndex >= 0 &&
                matchedProjects[projectActiveIndex]
                  ? `hero-option-${matchedProjects[projectActiveIndex].slug}`
                  : undefined
              }
              value={q}
              onFocus={() => setIsProjectOpen(true)}
              onChange={(e) => {
                setQ(e.target.value);
                setIsProjectOpen(true);
                setProjectActiveIndex(-1);
              }}
              onKeyDown={handleProjectKeyDown}
              placeholder="Search Arun, Mahindra, Godrej, Rohan, RERA..."
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] py-2.5 pl-9 pr-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
            />

            {showProjectDropdown && (
              <div
                id="hero-search-listbox"
                role="listbox"
                aria-label="Matching projects"
                className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] shadow-xl"
              >
                {matchedProjects.length > 0 ? (
                  <>
                    <ul className="max-h-72 divide-y divide-[var(--color-border)]/60 overflow-y-auto">
                      {matchedProjects.map((project, index) => {
                        const isActive = index === projectActiveIndex;
                        return (
                          <li
                            key={project.slug}
                            id={`hero-option-${project.slug}`}
                            role="option"
                            aria-selected={isActive}
                          >
                            <Link
                              href={`/projects/${project.slug}`}
                              onMouseDown={(e) => e.preventDefault()}
                              onMouseEnter={() => setProjectActiveIndex(index)}
                              onClick={() => setIsProjectOpen(false)}
                              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-left transition ${
                                isActive
                                  ? "bg-[var(--color-background)]"
                                  : "hover:bg-[var(--color-background)]/75"
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-[var(--color-text)]">
                                  {project.name}
                                </p>
                                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--color-muted)]">
                                  <span className="inline-flex items-center gap-1 truncate">
                                    <Building2
                                      className="h-3 w-3 shrink-0"
                                      aria-hidden="true"
                                    />
                                    {project.builder}
                                  </span>
                                  <span>·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin
                                      className="h-3 w-3 shrink-0"
                                      aria-hidden="true"
                                    />
                                    {project.locality}
                                  </span>
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5 text-right">
                                <span className="text-xs font-bold text-[var(--color-accent)]">
                                  {project.startingPriceDisplay}
                                </span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 text-[var(--color-muted)]"
                                  aria-hidden="true"
                                />
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={navigateToListings}
                      className="flex w-full items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-background)]/60 px-3.5 py-2 text-xs font-semibold text-[var(--color-accent)] transition hover:bg-[var(--color-background)]"
                    >
                      <span>View all matches for &ldquo;{q.trim()}&rdquo;</span>
                      <span>Show All →</span>
                    </button>
                  </>
                ) : (
                  <div className="px-3.5 py-3 text-xs text-[var(--color-muted)]">
                    No matching projects found for &ldquo;{q.trim()}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div ref={localityContainerRef}>
          <label
            htmlFor="hero-locality-input"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
          >
            Location
          </label>
          <input type="hidden" name="locality" value={locality} />
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--color-muted)]"
              aria-hidden="true"
            />
            <input
              id="hero-locality-input"
              type="text"
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showLocalityDropdown}
              aria-controls="hero-locality-listbox"
              aria-activedescendant={
                showLocalityDropdown &&
                localityActiveIndex >= 0 &&
                matchedLocalities[localityActiveIndex]
                  ? `hero-locality-option-${matchedLocalities[localityActiveIndex].slug}`
                  : undefined
              }
              value={localityQuery}
              onFocus={() => setIsLocalityOpen(true)}
              onChange={(e) => {
                const val = e.target.value;
                setLocalityQuery(val);
                setLocality("");
                setIsLocalityOpen(true);
                setLocalityActiveIndex(-1);
              }}
              onKeyDown={handleLocalityKeyDown}
              placeholder="All Pune Locations"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] py-2.5 pl-9 pr-8 text-sm font-medium text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-muted)]"
            />
            {localityQuery && (
              <button
                type="button"
                onClick={clearLocality}
                aria-label="Clear location"
                className="absolute right-2.5 top-2.5 rounded-full p-0.5 text-[var(--color-muted)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {showLocalityDropdown && (
              <div
                id="hero-locality-listbox"
                role="listbox"
                aria-label="Pune locations"
                className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] shadow-xl"
              >
                <ul className="max-h-64 divide-y divide-[var(--color-border)]/60 overflow-y-auto">
                  <li>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        clearLocality();
                        setIsLocalityOpen(false);
                      }}
                      className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-semibold text-[var(--color-accent)] transition hover:bg-[var(--color-background)]"
                    >
                      <span>All Pune Locations</span>
                    </button>
                  </li>
                  {matchedLocalities.length > 0 ? (
                    matchedLocalities.map((loc, index) => {
                      const isActive = index === localityActiveIndex;
                      const isSelected = loc.slug === locality;
                      return (
                        <li
                          key={loc.slug}
                          id={`hero-locality-option-${loc.slug}`}
                          role="option"
                          aria-selected={isSelected || isActive}
                        >
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onMouseEnter={() => setLocalityActiveIndex(index)}
                            onClick={() => selectLocality(loc)}
                            className={`flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition ${
                              isActive || isSelected
                                ? "bg-[var(--color-background)]"
                                : "hover:bg-[var(--color-background)]/75"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[var(--color-text)]">
                                {loc.name}
                              </p>
                              <p className="truncate text-[11px] text-[var(--color-muted)]">
                                {loc.zone}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })
                  ) : (
                    <li className="px-3.5 py-3 text-xs text-[var(--color-muted)]">
                      No matching locality for &ldquo;{localityQuery.trim()}
                      &rdquo;.
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="hero-bhk"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
          >
            Configuration
          </label>
          <select
            id="hero-bhk"
            name="bhk"
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2.5 text-sm font-medium text-[var(--color-text)]"
          >
            <option value="">Any BHK / Type</option>
            {CONFIGURATION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="guava-btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm shadow-xs"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search Projects
          </button>
        </div>
      </div>
    </form>
  );
}
