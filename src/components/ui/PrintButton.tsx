"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center gap-3 border border-graphite/30 px-6 text-[0.8125rem] font-semibold tracking-[0.08em] text-graphite uppercase transition-colors hover:border-navy hover:text-navy"
    >
      <Printer className="size-4" aria-hidden />
      Print
    </button>
  );
}
