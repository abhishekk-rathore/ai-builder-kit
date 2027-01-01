import { site } from "@content/site";
import { IconX } from "@/components/icons";

export function FollowButton({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  };

  return (
    <a
      href={site.xUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-foreground font-medium text-background transition hover:opacity-90 ${sizes[size]}`}
    >
      <IconX className="h-4 w-4" />
      {site.followLabel}
    </a>
  );
}
