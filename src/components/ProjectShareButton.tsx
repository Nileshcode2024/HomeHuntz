"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, MessageCircle, Share2 } from "lucide-react";

export function ProjectShareButton({
  projectName,
  locality,
  startingPriceDisplay,
  slug,
}: {
  projectName: string;
  locality: string;
  startingPriceDisplay: string;
  slug: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/projects/${slug}`;
    }
    return `/projects/${slug}`;
  };

  const shareText = `${projectName} in ${locality}, Pune — Starting ${startingPriceDisplay}. Check floor plans, carpet area & MahaRERA details on HomeHuntz:`;

  const handlePrimaryClick = async () => {
    const shareUrl = getShareUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${projectName} — ${locality}, Pune | HomeHuntz`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    setOpen((prev) => !prev);
  };

  const handleCopy = async () => {
    const shareUrl = getShareUrl();
    let success = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1500);
    }
  };

  const handleWhatsAppShare = () => {
    const shareUrl = getShareUrl();
    const waUrl = `https://wa.me/?text=${encodeURIComponent(
      `${shareText}\n${shareUrl}`
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={handlePrimaryClick}
        aria-label={`Share ${projectName}`}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-xs transition hover:border-[var(--color-primary)] hover:text-[var(--color-accent)]"
      >
        {copied ? (
          <>
            <Check
              className="h-3.5 w-3.5 text-[var(--color-success)]"
              aria-hidden="true"
            />
            <span className="text-[var(--color-success)]">Copied!</span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Share
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-52 rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] p-1.5 shadow-xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleWhatsAppShare}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-background)]"
          >
            <MessageCircle
              className="h-4 w-4 text-[#16A34A]"
              aria-hidden="true"
            />
            Share on WhatsApp
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={handleCopy}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-background)]"
          >
            {copied ? (
              <>
                <Check
                  className="h-4 w-4 text-[var(--color-success)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--color-success)]">Link Copied!</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-4 w-4 text-[var(--color-muted)]"
                  aria-hidden="true"
                />
                Copy Project Link
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
