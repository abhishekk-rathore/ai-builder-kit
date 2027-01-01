import type { Metadata } from "next";
import { checklists } from "@content/checklists";
import { site } from "@content/site";
import { BonusUnlock } from "@/components/bonus-unlock";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Printable production checklist",
  description: "Print or save a PDF of the production checklist for AI agents.",
};

export default function PrintableChecklistPage() {
  const checklist = checklists.find((item) => item.id === "production-agent");
  if (!checklist) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 print:max-w-none print:px-0 print:py-0">
      <BonusUnlock>
        <div className="print-sheet">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase print:text-black">
                {site.name}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">{checklist.title}</h1>
              <p className="mt-3 text-sm leading-6 text-muted print:text-black">
                {checklist.description}
              </p>
            </div>
            <PrintButton />
          </div>

          <ol className="mt-8 grid gap-3">
            {checklist.items.map((item, index) => (
              <li
                key={item.id}
                className="flex gap-3 rounded-xl border border-border bg-card p-4 print:break-inside-avoid print:rounded-none print:border-black print:bg-white"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border-strong print:border-black" />
                <span>
                  <span className="block text-sm font-medium">
                    {index + 1}. {item.label}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted print:text-black">
                    {item.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </BonusUnlock>
    </div>
  );
}
