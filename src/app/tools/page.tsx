import type { Metadata } from "next";
import { CostCalculator } from "@/components/cost-calculator";
import { StarterCard } from "@/components/starter-card";
import { SystemPromptGenerator } from "@/components/system-prompt-generator";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Generate a receptionist system prompt and estimate voice-agent monthly cost with your own rates.",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Toolkit</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Tools</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Two browser-only tools. Nothing is uploaded. Calculator defaults are example values, not
        vendor prices.
      </p>
      <div className="mt-8 grid gap-6">
        <SystemPromptGenerator />
        <CostCalculator />
        <StarterCard />
      </div>
    </div>
  );
}
