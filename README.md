# Builder Toolkit

A free, static-friendly toolkit site for builders shipping AI agents. It is built for [Abhishek Rathore](https://x.com/ABHISHEKRA13452) (`@ABHISHEKRA13452`).

The site has two sections:

1. **AI Agent Builder Toolkit** — prompt library, checklists, system prompt generator, voice cost calculator, and a starter-code card.
2. **X Growth for Builders** — a live 30-day sprint tracker and honest copy-paste prompts.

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
| `content/prompts.ts` | A prompt with `id`, `title`, `whenToUse`, `prompt`, `category`, `tags`, and `addedOn` |
| `content/checklists.ts` | Checklist items (`id`, `label`, `detail`) |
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

Save the file. The library search, category filters, and tags update from that data.

### Update the sprint numbers

Open `content/sprint.ts` and append a snapshot. Use only counts you actually recorded:

```ts
{
  date: "2027-01-08",
  followers: 0, // replace with the real count
  verifiedFollowers: 0, // replace with the real count, or null if not recorded
}
```

Do not add estimated or projected numbers.

### Publish the starter repo later

In `content/resources.ts`, set `starterCode.githubUrl` to the real GitHub URL. The card will switch from “coming soon” to a live link.

## Deploy to Vercel from GitHub

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
3. Leave the defaults. Vercel detects Next.js. No environment variables are required.
4. Deploy.

Optional: set `NEXT_PUBLIC_SITE_URL` to the live site URL (for example `https://your-domain.vercel.app`) so Open Graph tags use the production host.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS

Checklist progress and the theme choice are stored in `localStorage` in the visitor’s browser.
