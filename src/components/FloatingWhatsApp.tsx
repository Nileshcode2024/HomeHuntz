"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const pathname = usePathname();
  const isProjectPage = pathname?.startsWith("/projects/");

  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi HomeHuntz, I'm exploring residential projects in Pune. Can you help me with floor plans and MahaRERA details?"
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with HomeHuntz Pune"
      className={`fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--color-success)] px-3.5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 lg:bottom-6 lg:right-6 lg:px-4 ${
        isProjectPage ? "bottom-24 lg:bottom-6" : "bottom-5 lg:bottom-6"
      }`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden lg:inline">WhatsApp</span>
    </a>
  );
}
