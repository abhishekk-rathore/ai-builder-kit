import type { Metadata } from "next";
import { checklists } from "@content/checklists";
import { ChecklistBoard } from "@/components/checklist-board";

export const metadata: Metadata = {
  title: "Checklists",
  description:
    "Checkable production and voice-booking safety lists for AI agents. Progress is saved in your browser.",
};

export default function ChecklistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Toolkit</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Checklists</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Tick items as you go. Progress is stored in localStorage on this device — nothing is
        sent to a server.
      </p>
      <div className="mt-8 grid gap-6">
        {checklists.map((checklist) => (
          <ChecklistBoard key={checklist.id} checklist={checklist} />
        ))}
      </div>
    </div>
  );
}
