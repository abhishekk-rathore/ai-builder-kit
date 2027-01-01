import Link from "next/link";
import {
  clinicReceptionistPrompts,
  cursorStarterPrompts,
  growthPlaybook,
} from "@content/bonus";
import { repoFolderUrl, site } from "@content/site";
import { CopyButton } from "@/components/copy-button";

function PromptBlock({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <CopyButton text={text} />
      </div>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-background p-3 font-mono text-[12.5px] leading-6 whitespace-pre-wrap">
        {text}
      </pre>
    </article>
  );
}

export function BonusPack() {
  const codeUrl = repoFolderUrl();

  return (
    <div className="grid gap-10">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Clinic AI receptionist system prompts
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Full prompts in English, Hindi, and Hinglish. Book, reschedule, cancel. One
          follow-up when unsure. Emergencies such as chest pain go straight to clinic staff —
          no booking.
        </p>
        <div className="mt-5 grid gap-4">
          <PromptBlock title="English" text={clinicReceptionistPrompts.english} />
          <PromptBlock title="Hindi" text={clinicReceptionistPrompts.hindi} />
          <PromptBlock title="Hinglish" text={clinicReceptionistPrompts.hinglish} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Top 10 Cursor prompts to build a Next.js + TypeScript tool-calling agent
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Use these in order. Each step assumes the previous one is in the repo.
        </p>
        <div className="mt-5 grid gap-4">
          {cursorStarterPrompts.map((item) => (
            <PromptBlock
              key={item.step}
              title={`${item.step}. ${item.title}`}
              text={item.prompt}
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-2xl font-semibold tracking-tight">Appointment agent starter code</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          The Nimbus Dental demo lives in this repo at{" "}
          <code className="font-mono">{site.starterPath}</code>. It is rule-based, uses a fake
          calendar, and does not call an LLM.
        </p>
        <div className="mt-4">
          {codeUrl ? (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
            >
              Open starter folder on GitHub
            </a>
          ) : (
            <p className="text-sm text-muted">
              GitHub folder link appears here after <code className="font-mono">repoUrl</code> is
              set in <code className="font-mono">content/site.ts</code>. Until then, open{" "}
              <code className="font-mono">{site.starterPath}</code> in the repository.
            </p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          30-day X growth playbook for builders
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          A daily rhythm, hook templates from real builds, useful replies, and a report
          template. No follow-for-follow. No engagement bait.
        </p>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {growthPlaybook.schedule.map((item) => (
            <article key={item.day} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-mono text-xs tracking-wide text-accent uppercase">{item.day}</p>
              <h3 className="mt-1 font-semibold">{item.focus}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold">Hook templates from real builds</h3>
            <CopyButton text={growthPlaybook.hooks.join("\n")} />
          </div>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
            {growthPlaybook.hooks.map((hook) => (
              <li key={hook}>{hook}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">How to write useful replies</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
            {growthPlaybook.replies.map((reply) => (
              <li key={reply}>{reply}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold">Daily report template</h3>
            <CopyButton text={growthPlaybook.dailyReport} />
          </div>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-background p-3 font-mono text-[12.5px] leading-6 whitespace-pre-wrap">
            {growthPlaybook.dailyReport}
          </pre>
        </div>

        <ul className="mt-4 grid gap-1 text-sm text-muted">
          {growthPlaybook.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-2xl font-semibold tracking-tight">Printable production checklist</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          A print-friendly version of “Before you ship an AI agent to production”. Use the
          browser print dialog to print or save as PDF.
        </p>
        <Link
          href="/bonus/checklist"
          className="mt-4 inline-flex h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
        >
          Open printable checklist
        </Link>
      </section>
    </div>
  );
}
