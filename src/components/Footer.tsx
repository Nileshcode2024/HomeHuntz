import Link from "next/link";
import { Building2, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

const POPULAR_LOCATIONS = [
  { slug: "hinjewadi", name: "Hinjewadi" },
  { slug: "mahalunge", name: "Mahalunge" },
  { slug: "balewadi", name: "Balewadi" },
  { slug: "wakad", name: "Wakad" },
  { slug: "baner", name: "Baner" },
  { slug: "punawale", name: "Punawale" },
  { slug: "tathawade", name: "Tathawade" },
  { slug: "ravet", name: "Ravet" },
];

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#292929] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + Company Information */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[#292929]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-manrope)] text-lg font-extrabold">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm font-medium text-[var(--color-secondary)]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Pune&apos;s residential project discovery platform for new launches,
              trending communities, carpet areas, possession timelines, and
              MahaRERA verification — with zero login required.
            </p>
            <address className="space-y-2 text-xs not-italic text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--color-secondary)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[var(--color-secondary)] hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </address>
          </div>

          {/* Popular Locations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Popular Locations
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {POPULAR_LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/new-projects-in-pune/${loc.slug}`}
                    className="text-[var(--color-secondary)] transition hover:text-white hover:underline"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/locations"
              className="mt-4 inline-block text-xs font-semibold text-white underline hover:text-[var(--color-secondary)]"
            >
              View All Pune Locations →
            </Link>
          </div>

          {/* Important Pages */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Important Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/new-projects-in-pune"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  New Launch Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/trending"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Trending in Pune
                </Link>
              </li>
              <li>
                <Link
                  href="/builders"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Pune Builders Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  About {SITE_CONFIG.name}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Contact Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Advertise & Legal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Partner &amp; Compliance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/advertise"
                  className="inline-flex items-center rounded-lg bg-[var(--color-primary)] px-3.5 py-2 text-xs font-bold text-[#292929] transition hover:bg-[var(--color-secondary)]"
                >
                  Advertise With Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.mahareraPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-secondary)] hover:text-white hover:underline"
                >
                  Official MahaRERA Portal ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pb-20 pt-6 text-xs text-slate-300 sm:flex-row lg:pb-4 lg:pr-36">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights
            reserved.
          </p>
          <p className="pr-14 text-center sm:pr-0 sm:text-right">
            {SITE_CONFIG.tagline} • Public browsing without login
          </p>
        </div>
      </div>
    </footer>
  );
}
