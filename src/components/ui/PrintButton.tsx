"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan/50 bg-cyan/15 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan transition hover:bg-cyan hover:text-[#05060B]"
    >
      <Printer size={13} />
      <span>Print / Save PDF</span>
    </button>
  );
}
