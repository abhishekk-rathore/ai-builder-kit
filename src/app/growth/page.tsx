import type { Metadata } from "next";
import { postingTips } from "@content/resources";
import { site } from "@content/site";
import { FollowButton } from "@/components/follow-button";
import { GrowthPromptList } from "@/components/growth-prompt-list";
import { SprintProgress } from "@/components/sprint-progress";

export const metadata: Metadata = {
  title: "X Growth for Builders",
  description:
    "A live 30-day X sprint and honest copy-paste prompts for builders posting real work.",
};

export default function GrowthPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Section 02</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">
        X Growth for Builders
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        {site.author} is running a 30-day build-in-public sprint. The counts on this page are
        recorded by hand. The prompts below are for writing from real work — no spam, no fake
        engagement, no “let’s connect” tactics.
      </p>
      <div className="mt-6">
        <FollowButton />
      </div>

      <div className="mt-10">
        <SprintProgress />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Copy-paste prompts</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Paste these into a model with your own notes. They refuse invented numbers.
        </p>
        <div className="mt-6">
          <GrowthPromptList />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Posting schedule tips</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {postingTips.map((tip) => (
            <article key={tip.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold">{tip.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{tip.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
