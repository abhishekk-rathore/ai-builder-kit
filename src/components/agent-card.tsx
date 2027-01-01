import Link from "next/link";
import type { AgentProject } from "@content/agents";
import { repoFolderUrl, site } from "@content/site";
import { prompts } from "@content/prompts";
import { AgentVideo } from "@/components/agent-video";

export function AgentCard({
  agent,
  showVideo = true,
}: {
  agent: AgentProject;
  showVideo?: boolean;
}) {
  const codeUrl = repoFolderUrl(agent.codePath);
  const related = prompts.filter((prompt) => agent.relatedPromptIds.includes(prompt.id));

  return (
    <article className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] tracking-wide text-accent uppercase">
          {agent.statusLabel}
        </span>
        {agent.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">{agent.name}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{agent.pitch}</p>

      {showVideo ? (
        <div className="mt-5">
          <AgentVideo src={agent.demoVideo} title={agent.name} />
        </div>
      ) : null}

      <ul className="mt-5 grid gap-2 text-sm leading-6 text-muted">
        {agent.summary.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <div className="mt-5 rounded-xl border border-border bg-background p-4">
        <p className="text-sm font-medium">What this demo is</p>
        <ul className="mt-2 grid gap-1 text-sm leading-6 text-muted">
          {agent.honesty.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {codeUrl ? (
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
          >
            View starter code
          </a>
        ) : (
          <span className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm text-muted">
            Code: {agent.codePath}
          </span>
        )}
        <Link
          href="/prompts"
          className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium"
        >
          Related prompts
        </Link>
      </div>

      {related.length > 0 ? (
        <ul className="mt-4 grid gap-2">
          {related.map((prompt) => (
            <li key={prompt.id}>
              <Link href="/prompts" className="text-sm text-accent hover:underline">
                {prompt.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {!site.repoUrl ? (
        <p className="mt-3 text-xs leading-5 text-muted">
          Set <code className="font-mono">repoUrl</code> in <code className="font-mono">content/site.ts</code>{" "}
          after the GitHub repo is public to turn the code path into a GitHub link.
        </p>
      ) : null}
    </article>
  );
}
