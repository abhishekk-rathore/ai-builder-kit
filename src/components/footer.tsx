import Link from "next/link";
import { nav, site } from "@content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="text-sm font-semibold">{site.name}</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Free copy-paste resources from {site.author}, {site.location}. Built
            for people shipping AI agents.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
          <a
            href={site.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            @{site.xHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
