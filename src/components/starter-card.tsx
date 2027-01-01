import { starterCode } from "@content/resources";
import { repoFolderUrl, site } from "@content/site";

export function StarterCard() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <p className="font-mono text-xs tracking-wide text-accent uppercase">Starter code</p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight">{starterCode.title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{starterCode.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {starterCode.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-5">
        {repoFolderUrl() ? (
          <a
            href={repoFolderUrl() ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
          >
            View starter folder on GitHub
          </a>
        ) : (
          <span className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm text-muted">
            Code: {site.starterPath}
          </span>
        )}
      </div>
      <ul className="mt-4 grid gap-1 text-sm text-muted">
        {starterCode.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
