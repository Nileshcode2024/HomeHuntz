import { Loader2 } from "lucide-react";

export default function AppLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-4 w-36 animate-pulse rounded-full bg-[var(--color-border)]" />
          <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--color-border)] sm:w-80" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)]">
          <Loader2
            className="h-3.5 w-3.5 animate-spin text-[var(--color-primary)]"
            aria-hidden="true"
          />
          Loading...
        </span>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="guava-card overflow-hidden rounded-2xl">
            <div className="aspect-[16/10] animate-pulse bg-[var(--color-background)]" />
            <div className="space-y-3 p-5">
              <div className="h-3.5 w-28 animate-pulse rounded bg-[var(--color-border)]" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-[var(--color-border)]" />
              <div className="h-20 animate-pulse rounded-xl bg-[var(--color-background)]" />
              <div className="flex gap-2.5 pt-1">
                <div className="h-10 flex-1 animate-pulse rounded-xl bg-[var(--color-primary)]/40" />
                <div className="h-10 w-24 animate-pulse rounded-xl bg-[var(--color-border)]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
