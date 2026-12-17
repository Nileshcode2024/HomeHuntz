"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEnquiry } from "./EnquiryContext";
import { trackGaEvent } from "@/lib/analytics";

const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryModal({ whatsappNumber }: { whatsappNumber: string }) {
  const { isOpen, target, closeEnquiry } = useEnquiry();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [preferredBhk, setPreferredBhk] = useState("");
  const [botField, setBotField] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      setPageUrl(window.location.href);
      setError("");
      setSubmittedRef(null);
      setPreferredBhk(target.configurations?.[0] ?? "");
    }
  }, [isOpen, target]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeEnquiry]);

  const validateClient = () => {
    if (name.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    const cleanMobile = mobile.replace(/\s+/g, "");
    if (!INDIAN_MOBILE_REGEX.test(cleanMobile)) {
      return "Please enter a valid 10-digit Indian mobile number starting with 6–9 (optional +91).";
    }
    if (email.trim() && !EMAIL_REGEX.test(email.trim())) {
      return "Please enter a valid email address or leave it blank.";
    }
    return "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErr = validateClient();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          preferredBhk: target.hideConfiguration ? "" : preferredBhk,
          projectName: target.projectName,
          source: target.source || "web",
          pageUrl:
            pageUrl ||
            (typeof window !== "undefined" ? window.location.href : ""),
          "bot-field": botField,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(
          data.error || "Unable to submit enquiry. Please try again."
        );
      }

      trackGaEvent("generate_lead", {
        project_name: target.projectName,
        locality: target.locality || "Pune",
        preferred_bhk: preferredBhk || "Any",
      });

      setSubmittedRef(data.referenceId || "HHZ-PUNE");
      setName("");
      setMobile("");
      setEmail("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isAdvertise = target.source === "advertise";
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    isAdvertise
      ? `Hi HomeHuntz, I submitted an advertising enquiry (${target.projectName}). Please share sponsorship and featured placement options.`
      : `Hi HomeHuntz, I am interested in ${target.projectName}${
          target.locality ? ` (${target.locality}, Pune)` : ""
        }. Please share brochure, floor plans & price sheet.`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiry}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-t-3xl border border-[var(--color-border)] bg-[var(--color-white)] p-6 shadow-2xl sm:m-4 sm:rounded-3xl"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-background)] px-2.5 py-1 text-xs font-semibold text-[var(--color-text)]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[var(--color-success)]"
                    aria-hidden="true"
                  />
                  {target.badgeText || "No Login Required • Direct Info"}
                </span>
                <h2
                  id="enquiry-modal-title"
                  className="mt-2 text-xl font-bold text-[var(--color-text)]"
                >
                  {submittedRef
                    ? "Enquiry Received!"
                    : target.intentLabel || "Contact Builder"}
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  {target.projectName}
                  {target.locality ? ` • ${target.locality}, Pune` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry dialog"
                className="rounded-full p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-background)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="space-y-4 py-2">
                <div className="rounded-2xl border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--color-text)]">
                        Thank you for enquiring about {target.projectName}!
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">
                        Reference ID:{" "}
                        <span className="font-mono font-semibold text-[var(--color-text)]">
                          {submittedRef}
                        </span>
                        .{" "}
                        {isAdvertise
                          ? "Our Pune onboarding desk will call you shortly with the advertising deck and placement options."
                          : "Our Pune team will share the floor plans, MahaRERA details, and latest price sheet shortly."}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-success)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {isAdvertise
                    ? "Chat on WhatsApp"
                    : "Chat on WhatsApp for Instant Brochure"}
                </a>

                <button
                  type="button"
                  onClick={closeEnquiry}
                  className="guava-btn-secondary w-full rounded-xl px-4 py-2.5 text-sm"
                >
                  {isAdvertise ? "Close" : "Back to Project"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <input
                  type="hidden"
                  name="projectName"
                  value={target.projectName}
                />
                <input type="hidden" name="pageUrl" value={pageUrl} />

                <div
                  className="pointer-events-none absolute -left-[9999px] opacity-0"
                  aria-hidden="true"
                >
                  <label htmlFor="hh-bot-field">Leave empty</label>
                  <input
                    id="hh-bot-field"
                    name="bot-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1 block text-sm font-medium text-[var(--color-text)]"
                  >
                    Full Name <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Rohan Kulkarni"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="mb-1 block text-sm font-medium text-[var(--color-text)]"
                  >
                    Mobile Number (India){" "}
                    <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <div className="relative">
                    <PhoneCall
                      className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[var(--color-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      id="enquiry-mobile"
                      name="mobile"
                      type="tel"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] py-2.5 pl-10 pr-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1 block text-sm font-medium text-[var(--color-text)]"
                  >
                    Email Address{" "}
                    <span className="text-xs font-normal text-[var(--color-muted)]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="rohan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
                  />
                </div>

                {!target.hideConfiguration && (
                  <div>
                    <label
                      htmlFor="enquiry-bhk"
                      className="mb-1 block text-sm font-medium text-[var(--color-text)]"
                    >
                      Preferred Configuration
                    </label>
                    <select
                      id="enquiry-bhk"
                      name="preferredBhk"
                      value={preferredBhk}
                      onChange={(e) => setPreferredBhk(e.target.value)}
                      className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
                    >
                      {(target.configurations?.length
                        ? target.configurations
                        : ["1 BHK", "2 BHK", "3 BHK", "4 BHK"]
                      ).map((cfg) => (
                        <option key={cfg} value={cfg}>
                          {cfg}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-3 py-2 text-xs font-medium text-[var(--color-accent)]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="guava-btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm shadow-sm disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending Enquiry...
                    </>
                  ) : (
                    target.submitLabel || "Get Floor Plans & Price Sheet"
                  )}
                </button>

                <p className="text-center text-xs text-[var(--color-muted)]">
                  {isAdvertise
                    ? "By submitting, you agree to be contacted about advertising options."
                    : "By submitting, you agree to be contacted about this project."}{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={closeEnquiry}
                    className="font-semibold text-[var(--color-text)] underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
