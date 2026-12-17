import Link from "next/link";
import { Megaphone, Sparkles } from "lucide-react";

export function SponsoredBanner({
  variant = "berry",
  projectName = "Mahindra Rivenza — Hinjewadi, Pune West",
  projectHref = "/projects/mahindra-rivenza-hinjewadi",
  description = "13.46-acre riverfront residential development offering 2, 3 & 4 BHK apartments from ₹89 Lakhs*.",
}: {
  variant?: "berry" | "coral";
  projectName?: string;
  projectHref?: string;
  description?: string;
}) {
  const isBerry = variant === "berry";

  return (
    <aside
      aria-label="Sponsored promotion"
      className={`rounded-3xl p-6 shadow-sm sm:p-8 ${
        isBerry
          ? "bg-[var(--color-highlight)] text-white"
          : "bg-[var(--color-primary)] text-[#292929]"
      }`}
    >
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                isBerry
                  ? "bg-white text-[#292929]"
                  : "bg-[#292929] text-white"
              }`}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Sponsored • Featured Launch
            </span>
          </div>
          <h2 className="text-xl font-extrabold sm:text-2xl">{projectName}</h2>
          <p
            className={`text-sm leading-relaxed ${
              isBerry ? "text-white/95" : "text-[#292929]/90"
            }`}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={projectHref}
            className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold shadow-xs transition ${
              isBerry
                ? "bg-white text-[#292929] hover:bg-[var(--color-background)]"
                : "bg-[#292929] text-white hover:bg-black"
            }`}
          >
            View Featured Project
          </Link>
          <Link
            href="/advertise"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
              isBerry
                ? "border-white/40 text-white hover:bg-white/10"
                : "border-[#292929]/30 text-[#292929] hover:bg-white/40"
            }`}
          >
            <Megaphone className="h-4 w-4" aria-hidden="true" />
            Advertise With Us
          </Link>
        </div>
      </div>
    </aside>
  );
}
