"use client";

import { Printer } from "lucide-react";

export function PrintBrochureButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print-hidden inline-flex items-center justify-center gap-2 rounded border border-border-soft bg-white px-5 py-3 text-xs font-bold tracking-wider text-deep-purple uppercase transition-colors hover:border-royal-purple hover:bg-soft-lavender"
    >
      <Printer className="h-4 w-4" />
      Save Brochure PDF
    </button>
  );
}
