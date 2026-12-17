import { SITE_CONFIG } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | HomeHuntz Pune",
  description:
    "How HomeHuntz collects, validates, and protects enquiry information submitted by Pune homebuyers.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <article className="guava-card space-y-6 rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-extrabold text-[var(--color-text)]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[var(--color-muted)]">
          Last updated: December 2026 • {SITE_CONFIG.legalName}
        </p>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)]">
          <h2 className="text-lg font-bold text-[var(--color-text)]">
            1. No User Accounts &amp; Minimal Data Collection
          </h2>
          <p>
            {SITE_CONFIG.name} does not require registration, login, or user
            accounts to browse residential listings. When you voluntarily submit
            an enquiry form, we collect only your name, Indian mobile number,
            optional email address, preferred BHK, and the project URL you
            enquired from.
          </p>

          <h2 className="text-lg font-bold text-[var(--color-text)]">
            2. How We Use Your Enquiry Data
          </h2>
          <p>
            Your enquiry details are used strictly to share requested project
            brochures, floor plans, pricing sheets, and arrange developer site
            visits for the specific Pune residential project you selected.
          </p>

          <h2 className="text-lg font-bold text-[var(--color-text)]">
            3. Analytics &amp; Cookies
          </h2>
          <p>
            Optional Google Analytics 4 (GA4) measurement is only activated
            when you accept analytics cookies in our consent banner. Essential
            preferences (such as theme selection and consent state) are stored
            locally in your browser.
          </p>

          <h2 className="text-lg font-bold text-[var(--color-text)]">
            4. Contact for Data Requests
          </h2>
          <p>
            To update or delete your submitted enquiry contact details, email{" "}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="font-semibold text-[var(--color-accent)] underline"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or write to {SITE_CONFIG.contact.fullAddress}.
          </p>
        </section>
      </article>
    </div>
  );
}
