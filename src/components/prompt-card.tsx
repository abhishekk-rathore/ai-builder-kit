"use client";

import { useState } from "react";
import type { Prompt } from "@content/types";
import { CopyButton } from "@/components/copy-button";
import { ShareOnX } from "@/components/share-on-x";
import { site } from "@content/site";

export function PromptCard({ prompt }: { prompt: Prompt }) {
  const [open, setOpen] = useState(false);
  const shareText = `${prompt.title}\n\nFree prompt from ${site.author}'s Builder Toolkit.\nFollow @${site.xHandle}`;

  return (
    <article className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-base font-semibold tracking-tight sm:text-lg">{prompt.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{prompt.whenToUse}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <CopyButton text={prompt.prompt} />
          <ShareOnX text={shareText} />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {prompt.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative mt-4">
        <pre
          className={`overflow-x-auto rounded-xl border border-border bg-background p-3 font-mono text-[12.5px] leading-6 whitespace-pre-wrap text-foreground ${
            open ? "" : "max-h-36 overflow-hidden"
          }`}
        >
          {prompt.prompt}
        </pre>
        {!open ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-xl bg-gradient-to-t from-background to-transparent" />
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="mt-3 text-sm font-medium text-accent hover:underline"
      >
        {open ? "Show less" : "Show full prompt"}
      </button>
    </article>
  );
}
