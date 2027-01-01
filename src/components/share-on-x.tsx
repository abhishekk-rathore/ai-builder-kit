import { IconX } from "@/components/icons";
import { shareOnXUrl } from "@/lib/format";

export function ShareOnX({ text }: { text: string }) {
  return (
    <a
      href={shareOnXUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground transition hover:border-border-strong hover:bg-card-hover"
    >
      <IconX className="h-3.5 w-3.5" />
      Share on X
    </a>
  );
}
