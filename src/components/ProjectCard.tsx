"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Loader2,
  Maximize2,
  MapPin,
  TrendingUp,
} from "lucide-react";
import type { Project } from "@/lib/cms/types";
import { getBhkSummary } from "@/lib/format";
import { driveAwareImageLoader } from "@/lib/image-loader";
import { useEnquiry } from "./EnquiryContext";

export function ProjectCard({
  project,
  priority = false,
  isTrending = false,
}: {
  project: Project;
  priority?: boolean;
  isTrending?: boolean;
}) {
  const { openEnquiry } = useEnquiry();
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  useEffect(() => {
    if (!isNavigating) return;
    const timer = setTimeout(() => setIsNavigating(false), 10000);
    return () => clearTimeout(timer);
  }, [isNavigating]);

  const handleProjectNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    setIsNavigating(true);
  };

  const hero = project.images[0];
  const bhkLabel = getBhkSummary(project.configurations.map((c) => c.bhkCount));
  const rawCarpet = project.configurations[0]?.carpetAreaSqFt || "On Request";
  const carpetArea = rawCarpet.includes("sq.ft") ? rawCarpet : "Layouts on Request";
  const isVerifiedRera = project.rera.number.startsWith("P");

  return (
    <article className="guava-card group flex min-w-0 flex-col overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-0.5">
      <Link
        href={`/projects/${project.slug}`}
        onClick={handleProjectNavigate}
        className="relative block aspect-[16/10] overflow-hidden bg-[var(--color-background)]"
      >
        {hero && (
          <Image
            loader={driveAwareImageLoader}
            src={hero.src}
            alt={hero.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition duration-500 group-hover:scale-105 ${
              isNavigating ? "opacity-75" : ""
            }`}
          />
        )}

        {isNavigating && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/25 backdrop-blur-[1px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-white)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-text)] shadow-md">
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-[var(--color-primary)]"
                aria-hidden="true"
              />
              Opening project...
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[var(--color-primary)] px-2.5 py-1 text-[11px] font-bold text-[#292929] shadow-xs">
            {project.status}
          </span>
          {isTrending && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-highlight)] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />
              Trending
            </span>
          )}
          {isVerifiedRera && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success)] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              RERA
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--color-muted)]">
              {project.builder}
            </p>
            <h3 className="mt-0.5 text-lg font-bold leading-snug text-[var(--color-text)] transition group-hover:text-[var(--color-accent)]">
              <Link
                href={`/projects/${project.slug}`}
                onClick={handleProjectNavigate}
              >
                {project.name}
              </Link>
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <span className="block text-[11px] font-medium text-[var(--color-muted)]">
              Starts from
            </span>
            <span className="whitespace-nowrap text-[19px] font-extrabold leading-tight text-[var(--color-accent)]">
              {project.startingPriceDisplay}
            </span>
          </div>
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
          <MapPin
            className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <Link
            href={`/new-projects-in-pune/${project.localitySlug}`}
            className="truncate hover:text-[var(--color-text)] hover:underline"
          >
            {project.microLocation}
          </Link>
        </p>

        {/* Clean 2-row specs grid preventing text/icon collisions */}
        <div className="mt-auto pt-4">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl bg-[var(--color-background)] p-3 text-xs">
            <div className="min-w-0">
              <span className="block text-[11px] text-[var(--color-muted)]">
                Possession
              </span>
              <span className="mt-0.5 flex items-center gap-1 font-bold text-[var(--color-text)]">
                <Calendar
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="truncate">{project.possessionDate}</span>
              </span>
            </div>
            <div className="min-w-0 text-right">
              <span className="block text-[11px] text-[var(--color-muted)]">
                Config
              </span>
              <span className="mt-0.5 block truncate font-bold text-[var(--color-text)]">
                {bhkLabel}
              </span>
            </div>
            <div className="col-span-2 min-w-0 border-t border-[var(--color-border)] pt-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-[var(--color-muted)]">
                  Carpet Area
                </span>
                <span className="flex min-w-0 items-center gap-1 font-bold text-[var(--color-text)]">
                  <Maximize2
                    className="h-3 w-3 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{carpetArea}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2.5 pt-1">
            <Link
              href={`/projects/${project.slug}`}
              onClick={handleProjectNavigate}
              aria-busy={isNavigating}
              className="guava-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs"
            >
              {isNavigating ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                  Opening...
                </>
              ) : (
                "View Project Details"
              )}
            </Link>
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  projectName: project.name,
                  locality: project.locality,
                  configurations: project.configurations.map((c) => c.bhkType),
                })
              }
              className="guava-btn-secondary inline-flex items-center justify-center rounded-xl px-3.5 py-2.5 text-xs"
            >
              Enquire
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
