import type { Metadata } from "next";
import { agents } from "@content/agents";
import { AgentCard } from "@/components/agent-card";
import { FollowButton } from "@/components/follow-button";

export const metadata: Metadata = {
  title: "Agents I've built",
  description:
    "Demo agents built by Abhishek Rathore, with honest notes on what is real and what is fake.",
};

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Build log</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Agents I&apos;ve built</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Each entry is a real project with a status, a demo, and a code path. Demos are labelled
        as demos.
      </p>
      <div className="mt-6">
        <FollowButton />
      </div>
      <div className="mt-10 grid gap-6">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}
