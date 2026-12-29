"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/validation";

export function WhatsAppFloat({
  whatsappNumber,
  prefill,
}: {
  whatsappNumber: string;
  prefill: string;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const url = buildWhatsAppUrl(whatsappNumber, prefill);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="print-hidden fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-botanical-green px-3.5 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-white/80 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1E594C] sm:bottom-5 sm:right-5 sm:px-4"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
