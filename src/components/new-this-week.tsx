import Link from "next/link";
import { newThisWeek } from "@content/resources";

export function NewThisWeek() {
  return (
    <section className="animate-fade-up delay-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-tight">New this week</h2>
        <p className="text-xs text-muted">Launch week · 1 Jan 2027</p>
      </div>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {newThisWeek.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="min-w-[240px] flex-1 rounded-2xl border border-border bg-card p-4 transition hover:border-border-strong hover:bg-card-hover"
          >
            <p className="font-mono text-[11px] tracking-wide text-accent uppercase">{item.kind}</p>
            <p className="mt-2 text-sm font-semibold">{item.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
