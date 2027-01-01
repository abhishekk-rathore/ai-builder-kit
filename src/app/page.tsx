import Link from "next/link";
import { agents } from "@content/agents";
import { prompts } from "@content/prompts";
import { site } from "@content/site";
import { latestSnapshot, sprint } from "@content/sprint";
import { AgentCard } from "@/components/agent-card";
import { FollowButton } from "@/components/follow-button";
import { NewThisWeek } from "@/components/new-this-week";
import { IconArrow } from "@/components/icons";
import { formatNumber } from "@/lib/format";

export default function HomePage() {
  const latest = latestSnapshot();
  const featured = prompts.slice(0, 3);

  return (
    <div className="relative bg-glow">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-grid" />
      <div className="relative">
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
          <p className="animate-fade-up font-mono text-xs tracking-[0.18em] text-accent uppercase">
            Free · No sign-in
          </p>
          <h1 className="animate-fade-up delay-1 mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {site.tagline}
          </h1>
          <p className="animate-fade-up delay-2 mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {site.name} is a free kit from {site.author}, a software engineer in{" "}
            {site.location}. Prompts, checklists, and small tools for TypeScript and Next.js
            agents — including voice receptionists that book real appointments.
          </p>
          <div className="animate-fade-up delay-3 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/prompts"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-fg transition hover:opacity-90"
            >
              Browse the prompt library
              <IconArrow className="h-4 w-4" />
            </Link>
            <FollowButton size="lg" />
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <NewThisWeek />

        {agents[0] ? (
          <section className="mt-12">
            <div className="flex items-end justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight">Agents I&apos;ve built</h2>
              <Link href="/agents" className="text-sm text-accent hover:underline">
                View all
              </Link>
            </div>
            <div className="mt-4">
              <AgentCard agent={agents[0]} />
            </div>
          </section>
        ) : null}

        <section className="mt-12 grid gap-4 md:grid-cols-2">
          <Link
            href="/toolkit"
            className="rounded-2xl border border-border bg-card p-6 transition hover:border-border-strong hover:bg-card-hover"
          >
            <p className="font-mono text-xs tracking-wide text-accent uppercase">Section 01</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">AI Agent Builder Toolkit</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              {prompts.length} original prompts, production checklists, a system prompt
              generator, a voice cost calculator, and a clinic booking starter card.
            </p>
            <p className="mt-5 text-sm font-medium text-accent">Open the toolkit →</p>
          </Link>
          <Link
            href="/growth"
            className="rounded-2xl border border-border bg-card p-6 transition hover:border-border-strong hover:bg-card-hover"
          >
            <p className="font-mono text-xs tracking-wide text-accent uppercase">Section 02</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">X Growth for Builders</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              A live 30-day sprint from {formatNumber(sprint.startFollowers)} followers, plus
              honest copy-paste prompts for posting real work. No spam tactics.
            </p>
            <p className="mt-5 text-sm font-medium text-accent">Open X growth →</p>
          </Link>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-xl font-semibold tracking-tight">Featured prompts</h2>
            <Link href="/prompts" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {featured.map((prompt) => (
              <Link
                key={prompt.id}
                href="/prompts"
                className="rounded-2xl border border-border bg-card px-4 py-4 transition hover:border-border-strong"
              >
                <p className="font-medium">{prompt.title}</p>
                <p className="mt-1 text-sm text-muted">{prompt.whenToUse}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <p className="font-mono text-xs tracking-wide text-accent uppercase">Live sprint</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            {formatNumber(latest.followers)} followers
            {latest.verifiedFollowers !== null
              ? ` · ${formatNumber(latest.verifiedFollowers)} verified`
              : ""}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Recorded on the latest snapshot. Goal: {formatNumber(sprint.goalFollowers)} followers
            and {formatNumber(sprint.goalVerifiedFollowers)} verified followers. These are real
            counts, updated by hand.
          </p>
          <Link href="/growth" className="mt-4 inline-flex text-sm font-medium text-accent hover:underline">
            See the sprint chart →
          </Link>
        </section>
      </div>
    </div>
  );
}
