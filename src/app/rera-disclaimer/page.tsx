import { ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "MahaRERA Disclaimer | HomeHuntz Pune",
  description:
    "Official MahaRERA compliance notice and verification guidance for residential project listings on HomeHuntz.",
  path: "/rera-disclaimer",
});

export default function ReraDisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "RERA Disclaimer", path: "/rera-disclaimer" },
        ]}
      />

      <article className="guava-card space-y-6 rounded-3xl p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <ShieldAlert
            className="h-8 w-8 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <h1 className="text-3xl font-extrabold text-[var(--color-text)]">
            MahaRERA Disclaimer
          </h1>
        </div>

        <div className="rounded-2xl border border-[var(--color-primary)]/40 bg-[var(--color-background)] p-5 text-sm leading-relaxed text-[var(--color-text)]">
          Information is indicative and sourced from the builder/MahaRERA.
          Please verify on{" "}
          <a
            href={SITE_CONFIG.mahareraPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[var(--color-accent)] underline"
          >
            maharera.maharashtra.gov.in
          </a>{" "}
          before booking.
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)]">
          <p>
            The Real Estate (Regulation and Development) Act, 2016 (RERA) and
            Maharashtra Real Estate Regulatory Authority (MahaRERA) require
            registered projects in Pune to disclose sanctioned layouts,
            carpet areas, and quarterly construction updates publicly.
          </p>
          <p>
            While {SITE_CONFIG.name} strives to keep MahaRERA numbers, validity
            dates, and pricing accurate, buyers should treat website summaries
            as preliminary reference material and confirm final terms directly
            with the promoter and the MahaRERA portal.
          </p>
        </section>
      </article>
    </div>
  );
}
