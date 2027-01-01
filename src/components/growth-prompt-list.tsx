import { growthPrompts } from "@content/growth";
import { site } from "@content/site";
import { CopyButton } from "@/components/copy-button";
import { ShareOnX } from "@/components/share-on-x";

export function GrowthPromptList() {
  return (
    <div className="grid gap-4">
      {growthPrompts.map((item) => (
        <article key={item.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.whenToUse}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton text={item.prompt} />
              <ShareOnX
                text={`${item.title}\n\nFree builder prompt from @${site.xHandle}`}
              />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-background p-3 font-mono text-[12.5px] leading-6 whitespace-pre-wrap">
            {item.prompt}
          </pre>
        </article>
      ))}
    </div>
  );
}
