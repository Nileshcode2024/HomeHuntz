"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "hh-cookie-consent";

export function AnalyticsAndConsent({ ga4Id }: { ga4Id: string }) {
  const pathname = usePathname();
  const isProjectPage = pathname?.startsWith("/projects/");
  const [consent, setConsent] = useState<"granted" | "denied" | "unset">(
    "unset"
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "granted" || saved === "denied") {
      setConsent(saved);
    }
  }, []);

  const handleChoice = (choice: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, choice);
    setConsent(choice);
  };

  return (
    <>
      {ga4Id && consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              ga4Id
            )}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${ga4Id}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {mounted && consent === "unset" && (
        <aside
          aria-label="Cookie consent"
          className={`guava-card fixed left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl p-3.5 shadow-2xl sm:left-6 sm:right-auto sm:p-4 ${
            isProjectPage
              ? "top-[74px] lg:bottom-6 lg:top-auto"
              : "bottom-4 sm:bottom-6"
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-muted)]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]"
                aria-hidden="true"
              />
              <p>
                We use essential cookies and optional analytics to improve
                project recommendations in Pune.{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[var(--color-text)] underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoice("denied")}
                className="guava-btn-secondary rounded-lg px-3 py-1.5 text-xs"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => handleChoice("granted")}
                className="guava-btn-primary rounded-lg px-3.5 py-1.5 text-xs"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => handleChoice("denied")}
                aria-label="Dismiss cookie banner"
                className="rounded-lg p-1 text-[var(--color-muted)] hover:bg-[var(--color-background)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
