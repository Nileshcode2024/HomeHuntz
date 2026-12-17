import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const metadata = buildPageMetadata({
  title: "Contact HomeHuntz Pune | Residential Project Discovery",
  description:
    "Contact HomeHuntz Pune for MahaRERA details, floor plans, site visits, and developer cost sheets across Pune.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi HomeHuntz Pune, I would like assistance shortlisting residential projects."
  )}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <div className="guava-card grid gap-8 rounded-3xl p-6 sm:p-10 md:grid-cols-2">
        <div className="space-y-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)]">
            Contact HomeHuntz Pune
          </h1>
          <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Looking for floor plans, carpet-area comparisons, or site visit
            scheduling for a Pune residential project? Reach out directly — no
            login required.
          </p>

          <address className="space-y-4 text-sm not-italic text-[var(--color-text)]">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Pune Office</p>
                <p className="text-[var(--color-muted)]">
                  {SITE_CONFIG.contact.fullAddress}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[var(--color-accent)] hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </address>
        </div>

        <div className="flex flex-col justify-center space-y-4 rounded-2xl bg-[var(--color-background)] p-6">
          <h2 className="text-xl font-bold text-[var(--color-text)]">
            Request a Callback or Site Visit
          </h2>
          <p className="text-sm text-[var(--color-muted)]">
            Submit your preferred locality and configuration in 20 seconds and
            get verified developer sheets.
          </p>
          <EnquiryTriggerButton
            label="Open Enquiry Form"
            projectName="General Pune Advisory Enquiry"
            className="guava-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm shadow-xs"
          />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-success)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
