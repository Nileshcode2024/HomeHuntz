import Link from "next/link";
import { Building2, CheckCircle2, FileCheck2, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const metadata = buildPageMetadata({
  title: "About HomeHuntz | Pune Real Estate Project Discovery Platform",
  description:
    "Learn how HomeHuntz helps Pune homebuyers discover new launches, compare locations, verify MahaRERA numbers, and connect directly with builders.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <article className="guava-card space-y-8 rounded-3xl p-6 sm:p-10">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-background)] px-3 py-1 text-xs font-bold text-[var(--color-text)]">
            <Building2 className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            About {SITE_CONFIG.name}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {SITE_CONFIG.legalName} is built to give Pune families and
            professionals a modern, transparent way to compare new launches,
            carpet areas, possession timelines, and MahaRERA details without
            account walls.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-[var(--color-background)] p-5">
            <FileCheck2 className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[var(--color-text)]">
              MahaRERA Transparency
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Every project page displays its MahaRERA registration number,
              expected completion date, and official portal verification link.
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--color-background)] p-5">
            <MapPin className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[var(--color-text)]">
              Compare Pune Locations
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Micro-market guides across Hinjewadi, Mahalunge, Balewadi, Wakad,
              Baner, Punawale, Tathawade, and Ravet.
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--color-background)] p-5">
            <ShieldCheck className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[var(--color-text)]">
              No Login Required
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Public visitors browse freely with zero signups before choosing to
              contact a builder or schedule a site visit.
            </p>
          </div>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          <h2 className="text-xl font-extrabold text-[var(--color-text)]">
            Verification &amp; Contact
          </h2>
          <p>
            Before booking any residential property in Maharashtra, buyers
            should verify sanctioned plans and allotment records directly on{" "}
            <a
              href={SITE_CONFIG.mahareraPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-accent)] underline"
            >
              maharera.maharashtra.gov.in
            </a>
            .
          </p>
          <ul className="space-y-2 pt-1 text-[var(--color-text)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
              <span>
                Structured project files under{" "}
                <code className="font-mono text-xs">/data/projects</code> with
                headless CMS support.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
              <span>
                {SITE_CONFIG.contact.fullAddress} | {SITE_CONFIG.contact.email}
              </span>
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <EnquiryTriggerButton label="Contact Our Pune Desk" />
          <Link
            href="/new-projects-in-pune"
            className="guava-btn-secondary rounded-xl px-5 py-3.5 text-sm"
          >
            Explore Projects
          </Link>
        </div>
      </article>
    </div>
  );
}
