import { CheckCircle2, Megaphone, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const metadata = buildPageMetadata({
  title: "Advertise With HomeHuntz | Feature Your Pune Project",
  description:
    "Promote MahaRERA-registered new-launch residential projects in Pune on HomeHuntz with clearly labeled Sponsored & Featured placements.",
  path: "/advertise",
});

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Advertise With Us", path: "/advertise" },
        ]}
      />

      <div className="space-y-8">
        <header className="rounded-3xl bg-[var(--color-highlight)] p-8 text-white sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#292929]">
            <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
            Sponsored &amp; Featured Placements
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Showcase Your New-Launch Project to Pune Homebuyers
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/95 sm:text-base">
            Connect your MahaRERA-registered residential development with
            high-intent buyers actively comparing Pune locations, carpet areas,
            and possession timelines on HomeHuntz.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="guava-card rounded-2xl p-6">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-highlight)] px-2.5 py-1 text-[11px] font-bold text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Sponsored Slot
            </span>
            <h2 className="mt-3 text-xl font-extrabold text-[var(--color-text)]">
              Homepage Featured Banner
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              High-visibility Berry Pink or Coral Orange placement clearly
              labeled Sponsored, linking directly to your project detail page.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                Clear Sponsored disclosure label
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                Direct builder &amp; site-visit lead routing
              </li>
            </ul>
          </div>

          <div className="guava-card rounded-2xl p-6">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary)] px-2.5 py-1 text-[11px] font-bold text-[#292929]">
              Featured Project
            </span>
            <h2 className="mt-3 text-xl font-extrabold text-[var(--color-text)]">
              Locality &amp; Trending Spotlight
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Highlight new tower releases across Hinjewadi, Mahalunge, Wakad,
              Balewadi, Baner, Punawale, and Tathawade.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                MahaRERA verification badge included
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                Zero login friction for buyer enquiries
              </li>
            </ul>
          </div>
        </section>

        <div className="rounded-3xl bg-[var(--color-background)] p-8 text-center">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
            Ready to Feature Your Pune Project?
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Send your project brochure and MahaRERA number — our Pune onboarding
            desk responds within one business day.
          </p>
          <div className="mt-5 flex justify-center">
            <EnquiryTriggerButton
              label="Request Advertising Deck"
              projectName="HomeHuntz Sponsored Placement Enquiry"
              intentLabel="Advertise With Us"
              badgeText="Easily Advertise"
              submitLabel="Get Callback"
              hideConfiguration
              source="advertise"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
