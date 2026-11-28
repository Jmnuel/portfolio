"use client";

import { Download } from "lucide-react";
import { useLang } from "@/lib/useLang";

/** Print-to-PDF action bar hidden in the generated PDF via `print:hidden`. */
export function ResumeActions() {
  const { t } = useLang();
  const r = t.resume;
  return (
    <div className="flex flex-col items-start gap-2 md:items-end print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition hover:opacity-90"
      >
        <Download className="size-4" aria-hidden="true" />
        {r.downloadPdf}
      </button>
      <p className="font-mono text-[11px] text-muted">{r.printHint}</p>
    </div>
  );
}
