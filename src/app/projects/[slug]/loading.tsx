import { Loader2 } from "lucide-react";

export default function ProjectDetailLoading() {
  return (
    <div className="bg-[var(--color-white)] pb-24 lg:pb-16">
      {/* Top Hero & Gallery Skeleton */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-background)] pb-8 pt-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="h-4 w-56 animate-pulse rounded-full bg-[var(--color-border)]" />
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-white)] px-3 py-1 text-xs font-semibold text-[var(--color-text)] shadow-xs">
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-[var(--color-primary)]"
                aria-hidden="true"
              />
              Loading project details...
            </span>
          </div>

          <div className="mt-5 grid gap-8 lg:grid-cols-12">
            {/* Main Gallery Skeleton */}
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full animate-pulse rounded-2xl bg-[var(--color-border)]" />
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="aspect-[16/10] animate-pulse rounded-xl bg-[var(--color-border)]"
                  />
                ))}
              </div>
            </div>

            {/* Project Summary & Enquiry Card Skeleton */}
            <div className="lg:col-span-5">
              <div className="guava-card rounded-2xl p-6">
                <div className="flex gap-2">
                  <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--color-border)]" />
                  <div className="h-6 w-20 animate-pulse rounded-full bg-[var(--color-border)]" />
                </div>
                <div className="mt-4 h-8 w-3/4 animate-pulse rounded-lg bg-[var(--color-border)]" />
                <div className="mt-2 h-4 w-1/2 animate-pulse rounded-lg bg-[var(--color-border)]" />
                <div className="mt-5 h-10 w-44 animate-pulse rounded-lg bg-[var(--color-border)]" />

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-16 animate-pulse rounded-xl bg-[var(--color-background)]"
                    />
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <div className="h-12 flex-1 animate-pulse rounded-xl bg-[var(--color-primary)]/40" />
                  <div className="h-12 w-32 animate-pulse rounded-xl bg-[var(--color-border)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Skeleton */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="guava-card rounded-2xl p-6">
              <div className="h-6 w-48 animate-pulse rounded-lg bg-[var(--color-border)]" />
              <div className="mt-4 space-y-2.5">
                <div className="h-4 w-full animate-pulse rounded bg-[var(--color-border)]" />
                <div className="h-4 w-11/12 animate-pulse rounded bg-[var(--color-border)]" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-[var(--color-border)]" />
              </div>
            </div>

            <div className="guava-card rounded-2xl p-6">
              <div className="h-6 w-56 animate-pulse rounded-lg bg-[var(--color-border)]" />
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-24 animate-pulse rounded-xl bg-[var(--color-background)]"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <div className="guava-card h-80 animate-pulse rounded-2xl bg-[var(--color-surface-soft)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
