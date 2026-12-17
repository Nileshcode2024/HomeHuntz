import Link from "next/link";
import { Building2, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[#292929]">
        <Building2 className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-[var(--color-accent)]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[var(--color-text)] sm:text-4xl">
        This Pune Property Page Could Not Be Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
        The project, builder, or location URL you visited may have moved.
        Explore all active residential projects across Pune below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/new-projects-in-pune"
          className="guava-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Explore All Pune Projects
        </Link>
        <Link
          href="/"
          className="guava-btn-secondary rounded-xl px-5 py-3 text-sm"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
