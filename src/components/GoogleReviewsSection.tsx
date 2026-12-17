import { ExternalLink, Star } from "lucide-react";
import type { GoogleReviewsResult } from "@/lib/cms/types";

export function GoogleReviewsSection({
  projectName,
  reviewsData,
}: {
  projectName: string;
  reviewsData: GoogleReviewsResult;
}) {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="guava-card rounded-2xl p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <div>
          <h2
            id="google-reviews-heading"
            className="text-xl font-extrabold text-[var(--color-text)] sm:text-2xl"
          >
            What Do Google Reviews Say About {projectName}?
          </h2>
          <p className="mt-1 text-xs font-medium text-[var(--color-muted)]">
            {reviewsData.attribution}
          </p>
        </div>

        <a
          href={reviewsData.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="guava-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs"
        >
          View reviews on Google
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {reviewsData.isLive && reviewsData.rating ? (
        <div className="mt-5 space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 rounded-xl bg-[var(--color-background)] px-3.5 py-2">
              <span className="text-2xl font-extrabold text-[var(--color-text)]">
                {reviewsData.rating.toFixed(1)}
              </span>
              <Star
                className="h-5 w-5 fill-amber-500 text-amber-500"
                aria-hidden="true"
              />
            </div>
            <p className="text-sm text-[var(--color-muted)]">
              Based on{" "}
              <strong className="text-[var(--color-text)]">
                {reviewsData.reviewCount?.toLocaleString("en-IN")}
              </strong>{" "}
              Google reviews
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {reviewsData.reviews.map((review, idx) => (
              <article
                key={`${review.authorName}-${idx}`}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--color-text)]">
                    {review.authorName}
                  </span>
                  <span className="text-xs text-[var(--color-muted)]">
                    {review.relativeTimeDescription}
                  </span>
                </div>
                <div
                  className="mt-1 flex items-center gap-0.5"
                  aria-label={`Rated ${review.rating} out of 5`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < review.rating
                          ? "fill-amber-500 text-amber-500"
                          : "text-slate-300"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {review.text && (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {review.text}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl bg-[var(--color-background)] p-4">
          <p className="text-sm font-semibold text-[var(--color-text)]">
            Resident &amp; Visitor Reviews on Google Maps
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
            {reviewsData.statusMessage}
          </p>
        </div>
      )}
    </section>
  );
}
