import type { Metadata } from "next";
import { PromptLibrary } from "@/components/prompt-library";

export const metadata: Metadata = {
  title: "Prompt library",
  description:
    "Searchable AI agent prompts for Cursor, tool calling, voice receptionists, guardrails, retries, and evaluation.",
};

export default function PromptsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Toolkit</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Prompt library</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Original prompts you can paste into Cursor or a model. Search, filter by category, or
        tap a tag. Each prompt has a one-click copy button.
      </p>
      <div className="mt-8">
        <PromptLibrary />
      </div>
    </div>
  );
}
