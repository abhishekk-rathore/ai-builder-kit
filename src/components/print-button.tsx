"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print-hidden inline-flex h-11 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
    >
      Download PDF / Print
    </button>
  );
}
