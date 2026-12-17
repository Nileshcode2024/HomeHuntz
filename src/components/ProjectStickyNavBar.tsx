"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface StickyNavSection {
  id: string;
  label: string;
}

export function ProjectStickyNavBar({
  projectName,
  locality,
  localitySlug,
  startingPriceDisplay,
  sections,
}: {
  projectName: string;
  locality: string;
  localitySlug: string;
  startingPriceDisplay: string;
  sections: StickyNavSection[];
}) {
  const [visible, setVisible] = useState(false);
  const [headerBottom, setHeaderBottom] = useState(64);
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const tabStripRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);

  useEffect(() => {
    const updatePositionAndActive = () => {
      const header = document.querySelector("header");
      const bottom = header ? Math.round(header.getBoundingClientRect().bottom) : 64;
      setHeaderBottom(Math.max(0, bottom));
      setVisible(window.scrollY > 340);

      // Scroll-spy: pick the last section whose top has crossed the sticky offset
      const offset = bottom + 120;
      let current = sectionIds[0] ?? "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      if (current) {
        setActiveId(current);
      }
    };

    updatePositionAndActive();
    window.addEventListener("scroll", updatePositionAndActive, { passive: true });
    window.addEventListener("resize", updatePositionAndActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updatePositionAndActive);
      window.removeEventListener("resize", updatePositionAndActive);
    };
  }, [sectionIds]);

  useEffect(() => {
    const strip = tabStripRef.current;
    const activeTab = tabRefs.current[activeId];
    if (!strip || !activeTab) return;
    const targetLeft =
      activeTab.offsetLeft - strip.clientWidth / 2 + activeTab.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeId]);

  const scrollTabs = (direction: "left" | "right") => {
    const strip = tabStripRef.current;
    if (!strip) return;
    const distance = Math.max(180, Math.round(strip.clientWidth * 0.65));
    strip.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    const offset = headerBottom + 104;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <div
      style={{ top: `${headerBottom}px` }}
      className="fixed left-0 right-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-white)]/95 shadow-sm backdrop-blur-md transition-opacity duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Project Title Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)]/70 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href={`/new-projects-in-pune/${localitySlug}`}
              aria-label={`Back to projects in ${locality}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="min-w-0">
              <p className="truncate font-[family-name:var(--font-manrope)] text-sm font-extrabold text-[var(--color-text)] sm:text-base">
                {projectName}
              </p>
              <p className="flex items-center gap-1 truncate text-[11px] text-[var(--color-muted)]">
                <MapPin
                  className="h-3 w-3 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                {locality}, Pune
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-lg bg-[var(--color-background)] px-2.5 py-1 text-xs font-extrabold text-[var(--color-accent)] sm:text-sm">
            {startingPriceDisplay}
          </span>
        </div>

        {/* Scrollable Section Tabs */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            aria-label="Scroll section tabs left"
            className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-text)] sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <nav
            ref={tabStripRef}
            aria-label="Project sections"
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2"
          >
            {sections.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  ref={(el) => {
                    tabRefs.current[sec.id] = el;
                  }}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2.5 text-xs font-semibold transition sm:px-3 sm:text-sm ${
                    isActive
                      ? "border-[var(--color-accent)] font-bold text-[var(--color-text)]"
                      : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => scrollTabs("right")}
            aria-label="Scroll section tabs right"
            className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-text)] sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
