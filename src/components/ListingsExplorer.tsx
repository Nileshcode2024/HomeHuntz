"use client";

import { useMemo, useState, useEffect } from "react";
import { SlidersHorizontal, RotateCcw, Search, X } from "lucide-react";
import type { Locality, Project } from "@/lib/cms/types";
import { ProjectCard } from "./ProjectCard";

type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "possession-asc";

const BUDGET_LABELS: Record<string, string> = {
  "under-75": "Up to ₹75 Lakhs",
  "75-100": "₹75L – ₹1 Cr",
  "100-150": "₹1 Cr – ₹1.5 Cr",
  "above-150": "₹1.5 Cr+",
};

export function ListingsExplorer({
  projects,
  localities,
}: {
  projects: Project[];
  localities: Locality[];
}) {
  const [query, setQuery] = useState("");
  const [locality, setLocality] = useState("all");
  const [budget, setBudget] = useState("all");
  const [bhk, setBhk] = useState("all");
  const [possessionYear, setPossessionYear] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const loc = params.get("locality");
    const bdg = params.get("budget");
    const bh = params.get("bhk");
    const pos = params.get("possession");
    const st = params.get("status");
    if (q) setQuery(q);
    if (loc) setLocality(loc);
    if (bdg) setBudget(bdg);
    if (bh) setBhk(bh);
    if (pos) setPossessionYear(pos);
    if (st) setStatus(st);
  }, []);

  const possessionYears = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.possessionYear))).sort(
      (a, b) => a - b
    );
  }, [projects]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: projects.length,
      "New Launch": 0,
      "Under Construction": 0,
      "Ready to Move": 0,
    };
    for (const p of projects) {
      counts[p.status] = (counts[p.status] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (q) {
        const haystack = `${p.name} ${p.builder} ${p.locality} ${p.microLocation} ${p.usp} ${p.rera.number}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (locality !== "all" && p.localitySlug !== locality) {
        return false;
      }

      if (status !== "all" && p.status !== status) {
        return false;
      }

      if (bhk !== "all") {
        const matchesConfig = (() => {
          if (bhk === "5+") {
            return (
              p.configurations.some(
                (c) =>
                  c.bhkCount >= 5 ||
                  /5\s*bhk|6\s*bhk|penthouse|villa/i.test(c.bhkType)
              ) ||
              Boolean(
                p.reraDetails?.some((r) =>
                  /5\s*bhk|6\s*bhk/i.test(r.uniqueConfiguration ?? "")
                )
              )
            );
          }
          if (bhk === "office") {
            return (
              p.configurations.some((c) =>
                /office|commercial/i.test(c.bhkType)
              ) ||
              Boolean(
                p.reraDetails?.some((r) =>
                  /office|commercial/i.test(r.uniqueConfiguration ?? "")
                )
              )
            );
          }
          if (bhk === "shop") {
            return (
              p.configurations.some((c) => /shop|retail/i.test(c.bhkType)) ||
              Boolean(
                p.reraDetails?.some((r) =>
                  /shop|retail/i.test(r.uniqueConfiguration ?? "")
                )
              )
            );
          }
          const targetBhk = Number(bhk);
          return (
            p.configurations.some((c) => c.bhkCount === targetBhk) ||
            Boolean(
              p.reraDetails?.some((r) =>
                new RegExp(`\\b${targetBhk}\\s*bhk\\b`, "i").test(
                  r.uniqueConfiguration ?? ""
                )
              )
            )
          );
        })();
        if (!matchesConfig) {
          return false;
        }
      }

      if (
        possessionYear !== "all" &&
        String(p.possessionYear) !== possessionYear
      ) {
        return false;
      }

      if (budget !== "all") {
        const price = p.startingPriceLakhs;
        if (budget === "under-75" && price > 75) return false;
        if (budget === "75-100" && (price < 75 || price > 100)) return false;
        if (budget === "100-150" && (price < 100 || price > 150)) return false;
        if (budget === "above-150" && price < 150) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") {
        return a.startingPriceLakhs - b.startingPriceLakhs;
      }
      if (sortBy === "price-desc") {
        return b.startingPriceLakhs - a.startingPriceLakhs;
      }
      if (sortBy === "possession-asc") {
        return a.possessionYear - b.possessionYear;
      }
      return b.launchDateISO.localeCompare(a.launchDateISO);
    });
  }, [projects, query, locality, budget, bhk, possessionYear, status, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setLocality("all");
    setBudget("all");
    setBhk("all");
    setPossessionYear("all");
    setStatus("all");
    setSortBy("newest");
  };

  const localityName =
    localities.find((l) => l.slug === locality)?.name || locality;

  const activeChips: Array<{ key: string; label: string; clear: () => void }> =
    [];
  if (query.trim()) {
    activeChips.push({
      key: "q",
      label: `Search: "${query.trim()}"`,
      clear: () => setQuery(""),
    });
  }
  if (locality !== "all") {
    activeChips.push({
      key: "locality",
      label: localityName,
      clear: () => setLocality("all"),
    });
  }
  if (budget !== "all") {
    activeChips.push({
      key: "budget",
      label: BUDGET_LABELS[budget] || budget,
      clear: () => setBudget("all"),
    });
  }
  if (bhk !== "all") {
    const bhkLabel =
      bhk === "5+"
        ? "5 BHK+"
        : bhk === "office"
          ? "Office"
          : bhk === "shop"
            ? "Shop"
            : `${bhk} BHK`;
    activeChips.push({
      key: "bhk",
      label: bhkLabel,
      clear: () => setBhk("all"),
    });
  }
  if (status !== "all") {
    activeChips.push({
      key: "status",
      label: status,
      clear: () => setStatus("all"),
    });
  }
  if (possessionYear !== "all") {
    activeChips.push({
      key: "possession",
      label: `Possession ${possessionYear}`,
      clear: () => setPossessionYear("all"),
    });
  }

  return (
    <div className="space-y-6">
      <section
        aria-label="Filter and sort residential projects"
        className="guava-card rounded-2xl p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-text)]">
            <SlidersHorizontal
              className="h-4 w-4 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            Filter Projects ({filtered.length} of {projects.length} projects)
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-2">
            <label htmlFor="filter-q" className="sr-only">
              Search project, builder, or RERA ID
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--color-muted)]"
                aria-hidden="true"
              />
              <input
                id="filter-q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project, locality, builder..."
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40 py-2.5 pl-9 pr-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:bg-[var(--color-white)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-locality" className="sr-only">
              Locality
            </label>
            <select
              id="filter-locality"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40 px-3 py-2.5 text-sm text-[var(--color-text)]"
            >
              <option value="all">All Pune Locations</option>
              {localities.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-budget" className="sr-only">
              Budget
            </label>
            <select
              id="filter-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40 px-3 py-2.5 text-sm text-[var(--color-text)]"
            >
              <option value="all">Any Budget</option>
              <option value="under-75">Up to ₹75 Lakhs</option>
              <option value="75-100">₹75L – ₹1 Cr</option>
              <option value="100-150">₹1 Cr – ₹1.5 Cr</option>
              <option value="above-150">₹1.5 Cr+</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-bhk" className="sr-only">
              BHK Configuration
            </label>
            <select
              id="filter-bhk"
              value={bhk}
              onChange={(e) => setBhk(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40 px-3 py-2.5 text-sm text-[var(--color-text)]"
            >
              <option value="all">Any Configuration</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="5+">5 BHK+</option>
              <option value="office">Office</option>
              <option value="shop">Shop</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/40 px-3 py-2.5 text-sm font-medium text-[var(--color-text)]"
            >
              <option value="newest">Sort: Newest Launch</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="possession-asc">Possession: Earliest First</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-3">
          <span className="text-xs font-semibold text-[var(--color-muted)]">
            Status:
          </span>
          {["all", "New Launch", "Under Construction", "Ready to Move"].map(
            (st) => {
              const count = statusCounts[st] ?? 0;
              const disabled = st !== "all" && count === 0;
              return (
                <button
                  key={st}
                  type="button"
                  disabled={disabled}
                  onClick={() => setStatus(st)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    status === st
                      ? "bg-[var(--color-primary)] text-[#292929]"
                      : disabled
                        ? "cursor-not-allowed bg-[var(--color-background)]/50 text-[var(--color-muted)] opacity-60"
                        : "bg-[var(--color-background)] text-[var(--color-text)] hover:bg-[var(--color-secondary)]/50"
                  }`}
                >
                  {st === "all" ? `All Statuses (${count})` : `${st} (${count})`}
                </button>
              );
            }
          )}

          <span className="ml-2 text-xs font-semibold text-[var(--color-muted)]">
            Possession:
          </span>
          <select
            aria-label="Filter by possession year"
            value={possessionYear}
            onChange={(e) => setPossessionYear(e.target.value)}
            className="rounded-full border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-1 text-xs font-semibold text-[var(--color-text)]"
          >
            <option value="all">Any Year</option>
            {possessionYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div
          aria-label="Active filters"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold text-[var(--color-muted)]">
            Active:
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-background)] px-3 py-1 text-xs font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-secondary)]/40"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={idx < 3}
              isTrending={idx < 4}
            />
          ))}
        </div>
      ) : (
        <div className="guava-card rounded-2xl border-dashed p-10 text-center">
          <p className="text-lg font-bold text-[var(--color-text)]">
            No projects match those exact filters
          </p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Try clearing your budget or BHK filters to browse all new launches
            across Pune.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="guava-btn-primary mt-4 rounded-xl px-5 py-2.5 text-sm"
          >
            Show All Pune Projects
          </button>
        </div>
      )}
    </div>
  );
}
