"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Building2, MapPin, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export interface HeaderSearchProject {
  slug: string;
  name: string;
  locality: string;
  startingPriceDisplay: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/new-projects-in-pune", label: "New Launch" },
  { href: "/trending", label: "Trending" },
  { href: "/locations", label: "Locations" },
  { href: "/builders", label: "Builders" },
];

function HeaderProjectSearch({
  projects,
  className = "",
}: {
  projects: HeaderSearchProject[];
  className?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return projects
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [projects, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setOpen(false);
    if (matches.length > 0) {
      router.push(`/projects/${matches[0].slug}`);
    } else {
      router.push(`/new-projects-in-pune?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search projects">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-3 py-2 transition focus-within:border-[var(--color-primary)] focus-within:bg-[var(--color-white)]">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--color-muted)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => {
              if (query.trim()) setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder="Search project or locality..."
            aria-label="Search Pune residential projects"
            className="w-full min-w-0 bg-transparent text-xs font-medium text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setOpen(false);
              }}
              aria-label="Clear search"
              className="rounded p-0.5 text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] shadow-xl">
          {matches.length > 0 ? (
            <ul className="divide-y divide-[var(--color-border)]">
              {matches.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-[var(--color-background)]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--color-text)] sm:text-sm">
                        {item.name}
                      </p>
                      <p className="flex items-center gap-1 truncate text-[11px] text-[var(--color-muted)]">
                        <MapPin className="h-3 w-3 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                        {item.locality}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-[var(--color-accent)]">
                      {item.startingPriceDisplay}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Link
              href={`/new-projects-in-pune?q=${encodeURIComponent(query.trim())}`}
              onClick={() => setOpen(false)}
              className="block px-3.5 py-3 text-xs font-medium text-[var(--color-muted)] hover:bg-[var(--color-background)] hover:text-[var(--color-text)]"
            >
              Search all projects for &ldquo;{query.trim()}&rdquo; →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export function Header({
  projects = [],
}: {
  projects?: HeaderSearchProject[];
}) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-white)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-[var(--color-text)]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[#292929] shadow-xs">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-[family-name:var(--font-manrope)] text-xl font-extrabold tracking-tight text-[var(--color-text)]">
              HomeHuntz
            </span>
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest text-[var(--color-muted)]">
              Pune Project Discovery
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[var(--color-background)] text-[var(--color-accent)] ring-1 ring-[var(--color-primary)]/40"
                    : "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-accent)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <HeaderProjectSearch
          projects={projects}
          className="hidden flex-1 max-w-xs md:block"
        />

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="rounded-xl border border-[var(--color-border)] p-2 text-[var(--color-text)] transition hover:bg-[var(--color-background)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/advertise"
            className="guava-btn-primary hidden whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs shadow-xs sm:inline-flex xl:px-4 xl:text-sm"
          >
            Advertise With Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="rounded-xl border border-[var(--color-border)] p-2 text-[var(--color-text)] xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile search bar */}
      <div className="border-t border-[var(--color-border)]/70 px-4 py-2 md:hidden">
        <HeaderProjectSearch projects={projects} />
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-white)] px-4 py-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[var(--color-background)] text-[var(--color-accent)]"
                      : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/advertise"
            onClick={() => setMobileOpen(false)}
            className="guava-btn-primary mt-3 flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm sm:hidden"
          >
            Advertise With Us
          </Link>
        </div>
      )}
    </header>
  );
}
