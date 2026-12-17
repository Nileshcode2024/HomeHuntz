"use client";

import { PhoneCall } from "lucide-react";
import { useEnquiry } from "./EnquiryContext";

export function EnquiryTriggerButton({
  label = "Contact Builder",
  projectName = "Pune New-Launch Projects",
  locality,
  configurations,
  intentLabel,
  badgeText,
  submitLabel,
  hideConfiguration,
  source,
  className = "",
}: {
  label?: string;
  projectName?: string;
  locality?: string;
  configurations?: string[];
  intentLabel?: string;
  badgeText?: string;
  submitLabel?: string;
  hideConfiguration?: boolean;
  source?: "web" | "advertise";
  className?: string;
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      onClick={() =>
        openEnquiry({
          projectName,
          locality,
          configurations,
          intentLabel: intentLabel || label,
          badgeText,
          submitLabel,
          hideConfiguration,
          source,
        })
      }
      className={
        className ||
        "guava-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm shadow-sm"
      }
    >
      <PhoneCall className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  );
}
