# AI Builder Kit

AI agents + X growth, copy-paste ready.

A free, static-friendly site for builders shipping AI agents. It is built for [Abhishek Rathore](https://x.com/ABHISHEKRA13452) (`@ABHISHEKRA13452`).

The site name, initials, and tagline live in `content/site.ts`: `site.name`, `site.initials`, and `site.tagline`. Change those values to rename the site.

There is no backend, database, or sign-in. Content lives in typed files under `content/`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Add content

Edit the data files. You do not need to change components.

| File | What to add |
| --- | --- |
| `content/site.ts` | Site name, X handle, GitHub `repoUrl`, `launchPostUrl` |
| `content/agents.ts` | One object per agent: name, pitch, status, demo video, tags, code path, related prompts |
| `content/prompts.ts` | A prompt with `id`, `title`, `whenToUse`, `prompt`, `category`, `tags`, and `addedOn` |
| `content/checklists.ts` | Checklist items (`id`, `label`, `detail`) |
| `content/bonus.ts` | Bonus-pack prompts and the 30-day playbook |
| `content/growth.ts` | X growth prompts |
| `content/resources.ts` | “New this week” cards, starter-code copy, posting tips |
| `content/sprint.ts` | A new snapshot with the real follower counts |
| `content/generator.ts` | Business types, languages, tones, or rules |
| `content/calculator.ts` | Calculator example defaults (keep them labelled as examples) |

### Add a prompt

Open `content/prompts.ts` and append an object to the `prompts` array:

```ts
{
  id: "unique-id",
  title: "Short title",
  whenToUse: "One line on when to paste this.",
  prompt: `The full prompt text.`,
  category: "voice", // cursor | tool-calling | debugging | voice | guardrails | retries | evaluation
  tags: ["voice", "clinic"],
  addedOn: "2027-01-08",
}
```

### Add an agent

Open `content/agents.ts` and append one entry. Put the demo video in `public/` and point `demoVideo` at that path.

### Update the sprint numbers

Open `content/sprint.ts` and append a snapshot. Use only counts you actually recorded. Do not add estimated or projected numbers.

### Set the GitHub repo URL

After the repository is on GitHub, set `repoUrl` in `content/site.ts`:

```ts
repoUrl: "https://github.com/your-name/ai-builder-kit",
```

Starter-code links then point at `repoUrl + /tree/main/ + starterPath`.

### Set the launch post URL

The bonus pack is honor-system. After you publish the launch post on X, set `launchPostUrl` in `content/site.ts` to the full status URL:

```ts
launchPostUrl: "https://x.com/ABHISHEKRA13452/status/1234567890123456789",
```

The unlock card then shows an **Open the launch post** button. Leave the value empty until the post is live.

Visitors still paste a matching `x.com` or `twitter.com` status link. A static site cannot verify follows.

## Appointment agent demo

The Nimbus Dental demo lives in `starter/appointment-agent/`. Read that folder’s README before running it. It is rule-based, uses a fake calendar, and does not call an LLM.

## Deploy to Vercel from GitHub

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
3. Leave the defaults. Vercel detects Next.js. No environment variables are required.
4. Deploy.

Optional: set `NEXT_PUBLIC_SITE_URL` to the live site URL so Open Graph tags use the production host.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS

Checklist progress, theme choice, and bonus-pack unlock state are stored in `localStorage` in the visitor’s browser.
