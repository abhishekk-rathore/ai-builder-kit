import type { Metadata } from "next";
import { BonusPack } from "@/components/bonus-pack";
import { BonusUnlock } from "@/components/bonus-unlock";

export const metadata: Metadata = {
  title: "Bonus pack",
  description:
    "Clinic receptionist prompts, Cursor starter prompts, appointment-agent demo code, a 30-day X playbook, and a printable production checklist.",
};

export default function BonusPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <BonusUnlock>
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Bonus pack</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Unlocked bonus pack</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Extra prompts, starter code, a growth playbook, and a printable checklist. Copy what
          you need.
        </p>
        <div className="mt-10">
          <BonusPack />
        </div>
      </BonusUnlock>
    </div>
  );
}
