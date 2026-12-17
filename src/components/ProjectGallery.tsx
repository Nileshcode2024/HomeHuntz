"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectImage } from "@/lib/cms/types";
import { driveAwareImageLoader } from "@/lib/image-loader";

export function ProjectGallery({
  images,
  projectName,
}: {
  images: ProjectImage[];
  projectName: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const count = images.length;
  const activeImage = images[activeIdx] || images[0];

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    const strip = thumbStripRef.current;
    const activeThumb = thumbBtnRefs.current[activeIdx];
    if (!strip || !activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft -
      strip.clientWidth / 2 +
      activeThumb.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIdx]);

  const scrollThumbs = (direction: "left" | "right") => {
    const el = thumbStripRef.current;
    if (!el) return;
    const distance = Math.max(220, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, goPrev, goNext]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 45) goPrev();
    if (delta < -45) goNext();
    touchStartX.current = null;
  };

  if (!activeImage) return null;

  return (
    <div className="space-y-3">
      {/* Main Hero Image with Swipe Support */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-lg"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          loader={driveAwareImageLoader}
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority={activeIdx === 0}
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/65 p-2 text-white backdrop-blur-xs transition hover:bg-slate-950"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/65 p-2 text-white backdrop-blur-xs transition hover:bg-slate-950"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
          <p className="rounded-lg bg-slate-950/65 px-3 py-1.5 backdrop-blur-xs">
            {activeImage.caption || projectName} ({activeIdx + 1}/{count})
          </p>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 font-semibold text-[#292929] shadow transition hover:bg-white"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Gallery
          </button>
        </div>
      </div>

      {/* Single-Row Horizontal Thumbnail Strip */}
      {count > 1 && (
        <div
          className="relative flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2 py-2"
          role="group"
          aria-label="Project gallery thumbnails"
        >
          <button
            type="button"
            onClick={() => scrollThumbs("left")}
            aria-label="Scroll thumbnails left"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-text)] shadow-xs transition hover:border-[var(--color-primary)] hover:text-[var(--color-accent)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={thumbStripRef}
            className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                ref={(el) => {
                  thumbBtnRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View image ${idx + 1}: ${img.caption || img.alt}`}
                aria-current={idx === activeIdx ? "true" : undefined}
                className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-xl border-2 transition sm:w-28 md:w-32 ${
                  idx === activeIdx
                    ? "border-[var(--color-accent)] ring-2 ring-[var(--color-primary)]/40"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  loader={driveAwareImageLoader}
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  sizes="140px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollThumbs("right")}
            aria-label="Scroll thumbnails right"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-text)] shadow-xs transition hover:border-[var(--color-primary)] hover:text-[var(--color-accent)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} full screen gallery`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 p-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="mb-3 flex w-full max-w-5xl items-center justify-between text-white">
            <p className="text-sm font-semibold">
              {projectName} — {activeImage.caption || `Photo ${activeIdx + 1}`}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery lightbox"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl bg-slate-900">
            <Image
              loader={driveAwareImageLoader}
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
