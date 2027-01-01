import type { Metadata } from "next";
import Link from "next/link";
import { checklists } from "@content/checklists";
import { prompts } from "@content/prompts";
import { FollowButton } from "@/components/follow-button";
import { StarterCard } from "@/components/starter-card";

export const metadata: Metadata = {
  title: "AI Agent Builder Toolkit",
  description:
    "Free prompts, checklists, and tools for building AI agents with TypeScript and Next.js.",
};

const cards = [
  {
    href: "/prompts",
    title: "Prompt library",
    body: "Search and filter prompts for Cursor, tool calling, debugging, voice agents, guardrails, retries, and evaluation.",
  },
  {
    href: "/checklists",
    title: "Checklists",
    body: "Checkable lists for shipping an agent to production and for voice booking safety. Progress stays in your browser.",
  },
  {
    href: "/tools#generator",
    title: "System prompt generator",
    body: "Clinic, salon, coaching centre, restaurant, real estate, and more — in English, Hindi, or Hinglish.",
  },
  {
    href: "/tools#calculator",
    title: "Voice agent cost calculator",
    body: "Enter calls, minutes, and your own per-minute rates. Defaults are labelled example values.",
  },
];

export default function ToolkitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Section 01</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">
        AI Agent Builder Toolkit
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Practical resources for people building agents. Copy a prompt, work a checklist, or
        generate a receptionist system prompt. Everything here is free.
      </p>
      <div className="mt-6">
        <FollowButton />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-border bg-card p-5 transition hover:border-border-strong hover:bg-card-hover"
          >
            <h2 className="text-lg font-semibold">{card.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{card.body}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-3xl font-semibold">{prompts.length}</p>
          <p className="mt-1 text-sm text-muted">Original prompts in the library</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-3xl font-semibold">{checklists.length}</p>
          <p className="mt-1 text-sm text-muted">Checklists you can tick off in the browser</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-3xl font-semibold">2</p>
          <p className="mt-1 text-sm text-muted">Interactive tools: generator and calculator</p>
        </div>
      </div>

      <div className="mt-8">
        <StarterCard />
      </div>
    </div>
  );
}
