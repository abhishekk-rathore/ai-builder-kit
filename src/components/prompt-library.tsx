"use client";

import { useMemo, useState } from "react";
import { allPromptTags, promptCategories, prompts } from "@content/prompts";
import type { PromptCategory } from "@content/types";
import { IconSearch } from "@/components/icons";
import { PromptCard } from "@/components/prompt-card";

export function PromptLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PromptCategory | "all">("all");
  const [tag, setTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return prompts.filter((prompt) => {
      if (category !== "all" && prompt.category !== category) return false;
      if (tag && !prompt.tags.includes(tag)) return false;
      if (!needle) return true;
      const haystack = [
        prompt.title,
        prompt.whenToUse,
        prompt.prompt,
        prompt.category,
        ...prompt.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, category, tag]);

  return (
    <div>
      <div className="rounded-2xl border border-border bg-card p-3 sm:p-4">
        <label className="relative block">
          <span className="sr-only">Search prompts</span>
          <IconSearch className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search prompts, tags, or use cases"
            className="h-11 w-full rounded-xl border border-border bg-background pr-3 pl-10 text-sm outline-none ring-ring focus:ring-2"
          />
        </label>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {promptCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition ${
                category === item.id
                  ? "bg-foreground text-background"
                  : "border border-border bg-background text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setTag(null)}
            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] ${
              tag === null
                ? "bg-accent-soft text-foreground"
                : "border border-border text-muted"
            }`}
          >
            all tags
          </button>
          {allPromptTags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item === tag ? null : item)}
              className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] ${
                tag === item
                  ? "bg-accent-soft text-foreground"
                  : "border border-border text-muted"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        {filtered.length} prompt{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-4 grid gap-4">
        {filtered.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
            No prompts match that search. Clear a filter or try a shorter query.
          </div>
        ) : null}
      </div>
    </div>
  );
}
