"use client";

import {
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Layers,
  Maximize2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import type { Project } from "@/lib/cms/types";
import { getBhkSummary } from "@/lib/format";
import { useEnquiry } from "./EnquiryContext";

export function ProjectEnquirySideCard({
  project,
  whatsappNumber,
  projectUrl,
}: {
  project: Project;
  whatsappNumber: string;
  projectUrl?: string;
}) {
  const { openEnquiry } = useEnquiry();
  const configs = project.configurations.map((c) => c.bhkType);
  const bhkSummary = getBhkSummary(
    project.configurations.map((c) => c.bhkCount)
  );
  const scaleLabel =
    project.totalTowers.toLowerCase().includes("high-rise") &&
    project.floors.toLowerCase().includes("high-rise")
      ? project.floors
      : `${project.totalTowers} • ${project.floors}`;

  const resolvedUrl =
    projectUrl ||
    (typeof window !== "undefined"
      ? `${window.location.origin}/projects/${project.slug}`
      : `https://homehuntz.in/projects/${project.slug}`);

  const whatsappMessage = `Hey 👋\nPlease share the brochure details for *${project.name}*, ${project.locality}, Pune. 🏡✨\n\n🔗 ${resolvedUrl}`;

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <aside className="sticky top-44 hidden space-y-4 lg:block lg:max-h-[calc(100vh-11.5rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {/* Primary Enquiry Card */}
      <div className="guava-card rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-[#292929]">
            {project.status}
          </span>
        </div>

        <h2 className="mt-3 text-xl font-extrabold text-[var(--color-text)]">
          {project.name}
        </h2>
        <p className="text-xs text-[var(--color-muted)]">by {project.builder}</p>

        <div className="mt-3.5 flex flex-col items-start justify-center rounded-xl bg-[var(--color-background)] px-4 py-5 text-left">
          <p className="text-xs font-medium text-[var(--color-muted)]">
            Starting Price (Approx)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[var(--color-accent)]">
            {project.startingPriceDisplay}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            openEnquiry({
              projectName: project.name,
              locality: project.locality,
              configurations: configs,
              intentLabel: "Contact Builder",
            })
          }
          className="guava-btn-primary mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm shadow-xs"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          Contact Builder
        </button>

        <button
          type="button"
          onClick={() =>
            openEnquiry({
              projectName: project.name,
              locality: project.locality,
              configurations: configs,
              intentLabel: "Request Site Visit",
            })
          }
          className="guava-btn-secondary mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm"
        >
          <CalendarCheck2
            className="h-4 w-4 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          Request Site Visit
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-success)] px-5 py-2.5 text-sm font-semibold text-[var(--color-success)] transition hover:bg-[var(--color-success)]/10"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Brochure
        </a>
      </div>

      {/* Quick Facts & RERA Card */}
      <div className="guava-card rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
          <h3 className="text-sm font-extrabold text-[var(--color-text)]">
            Project Quick Facts &amp; RERA
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success)] px-2.5 py-0.5 text-[11px] font-bold text-white">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            Active
          </span>
        </div>

        <dl className="mt-3.5 space-y-2.5 text-xs">
          <div className="flex items-start justify-between gap-2">
            <dt className="text-[var(--color-muted)]">MahaRERA</dt>
            <dd className="text-right font-mono font-bold text-[var(--color-text)]">
              {project.rera.number}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-[var(--color-muted)]">
              <Calendar
                className="h-3.5 w-3.5 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              Possession
            </dt>
            <dd className="font-bold text-[var(--color-text)]">
              {project.possessionDate}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-[var(--color-muted)]">
              <Maximize2
                className="h-3.5 w-3.5 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              Config
            </dt>
            <dd className="text-right font-bold text-[var(--color-text)]">
              {bhkSummary}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-[var(--color-muted)]">
              <Layers
                className="h-3.5 w-3.5 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              Project Scale
            </dt>
            <dd className="text-right font-semibold text-[var(--color-text)]">
              {project.totalLandArea} • {scaleLabel}
            </dd>
          </div>
        </dl>

        <ul className="mt-4 space-y-1.5 rounded-xl bg-[var(--color-background)] p-3 text-xs font-semibold text-[var(--color-text)]">
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-success)]"
              aria-hidden="true"
            />
            Direct Builder Desk
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-success)]"
              aria-hidden="true"
            />
            No Login Required
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-success)]"
              aria-hidden="true"
            />
            Verified MahaRERA Listing
          </li>
        </ul>
      </div>
    </aside>
  );
}

export function ProjectEnquiryMobileBar({ project }: { project: Project }) {
  const { openEnquiry } = useEnquiry();
  const configs = project.configurations.map((c) => c.bhkType);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-white)]/95 px-4 py-3 shadow-2xl backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[var(--color-muted)]">
            {project.name}
          </p>
          <p className="text-base font-extrabold text-[var(--color-accent)]">
            {project.startingPriceDisplay}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() =>
              openEnquiry({
                projectName: project.name,
                locality: project.locality,
                configurations: configs,
                intentLabel: "Request Site Visit",
              })
            }
            className="guava-btn-secondary rounded-xl px-3 py-2.5 text-xs"
          >
            Site Visit
          </button>
          <button
            type="button"
            onClick={() =>
              openEnquiry({
                projectName: project.name,
                locality: project.locality,
                configurations: configs,
                intentLabel: "Contact Builder",
              })
            }
            className="guava-btn-primary rounded-xl px-4 py-2.5 text-xs shadow-xs"
          >
            Contact Builder
          </button>
        </div>
      </div>
    </div>
  );
}
