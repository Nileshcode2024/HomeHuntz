import { SITE_CONFIG } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Terms of Use | HomeHuntz Pune",
  description:
    "Terms and conditions governing use of the HomeHuntz Pune residential project discovery platform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ]}
      />

      <article className="guava-card space-y-6 rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-extrabold text-[var(--color-text)]">
          Terms of Use
        </h1>
        <p className="text-xs text-[var(--color-muted)]">
          Effective: December 2026 • {SITE_CONFIG.legalName}
        </p>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)]">
          <h2 className="text-lg font-bold text-[var(--color-text)]">
            1. Informational Purpose Only
          </h2>
          <p>
            All floor plans, carpet areas, prices, possession timelines, and
            visual renders presented on {SITE_CONFIG.name} are indicative for
            buyer research and do not constitute an offer or legal contract
            under RERA.
          </p>

          <h2 className="text-lg font-bold text-[var(--color-text)]">
            2. Independent Verification
          </h2>
          <p>
            Prospective buyers must independently verify project approvals,
            MahaRERA registration certificates, and allotment agreements on{" "}
            <a
              href={SITE_CONFIG.mahareraPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-accent)] underline"
            >
              maharera.maharashtra.gov.in
            </a>{" "}
            and directly with the developer before making any payment.
          </p>

          <h2 className="text-lg font-bold text-[var(--color-text)]">
            3. Pricing &amp; Availability
          </h2>
          <p>
            Unit availability, base rates, floor-rise charges, stamp duty,
            registration fees, and GST are subject to change without prior
            notice at the developer&apos;s sole discretion.
          </p>
        </section>
      </article>
    </div>
  );
}
