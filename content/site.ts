export const site = {
  name: "AI Builder Kit",
  initials: "AB",
  tagline: "AI agents + X growth, copy-paste ready.",
  title: "AI agents + X growth, copy-paste ready.",
  description:
    "AI Builder Kit is a free kit from Abhishek Rathore: copy-paste prompts, checklists, and tools for AI agents, plus honest X growth resources. No sign-in.",
  author: "Abhishek Rathore",
  location: "Noida, India",
  role: "Software engineer building AI agents with TypeScript and Next.js",
  xHandle: "ABHISHEKRA13452",
  xUrl: "https://x.com/ABHISHEKRA13452",
  followLabel: "Follow @ABHISHEKRA13452 on X",
  followIntentUrl: "https://x.com/intent/follow?screen_name=ABHISHEKRA13452",
  /**
   * Public GitHub repo URL, with no trailing slash.
   * Planned repo name: ai-builder-kit
   * Example: https://github.com/your-name/ai-builder-kit
   * Leave empty until the repo is on GitHub. Folder links stay relative until then.
   */
  repoUrl: "https://github.com/abhishekk-rathore/ai-builder-kit" as string,
  plannedRepoName: "ai-builder-kit",
  starterPath: "starter/appointment-agent",
  /**
   * Full URL of the launch post on X. Leave empty until the post is live.
   * Example: https://x.com/ABHISHEKRA13452/status/1234567890123456789
   */
  launchPostUrl: "https://x.com/ABHISHEKRA13452/status/2139218524501643668" as string,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/toolkit", label: "Toolkit" },
  { href: "/agents", label: "Agents" },
  { href: "/prompts", label: "Prompts" },
  { href: "/checklists", label: "Checklists" },
  { href: "/tools", label: "Tools" },
  { href: "/bonus", label: "Bonus" },
  { href: "/growth", label: "X Growth" },
] as const;

export function siteInitials() {
  return site.initials;
}

export function repoFolderUrl(path: string = site.starterPath) {
  if (!site.repoUrl) return null;
  return `${site.repoUrl.replace(/\/$/, "")}/tree/main/${path.replace(/^\//, "")}`;
}
