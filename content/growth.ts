import type { GrowthPrompt } from "./types";

export const growthPrompts: GrowthPrompt[] = [
  {
    id: "hook-from-build",
    title: "Write a hook from a real build",
    whenToUse: "You shipped or fixed something today and need a first line that is specific.",
    tags: ["hooks", "build-in-public"],
    prompt: `I am a builder posting on X. Help me write a hook from real work. Do not invent metrics, users, or revenue.

What I actually did today:
[paste notes, a diff summary, or a screenshot description]

What broke or surprised me:
[paste]

Write:
1. Five hooks, each under 120 characters, each naming a concrete detail from the notes
2. One recommended hook and why it is specific
3. A 4-line post that starts with that hook

Rules:
- No "let's connect", no engagement bait, no fake urgency
- No numbers I did not provide
- Sound like an engineer, not a growth account`,
  },
  {
    id: "demo-to-post",
    title: "Turn a demo into a post",
    whenToUse: "You have a screen recording or a working flow and need a post that shows the work.",
    tags: ["demo", "posts"],
    prompt: `Turn this demo into an X post. Stay honest.

Demo:
- What the user can do: [paste]
- What is still rough: [paste]
- Stack: [paste]
- Link, if any: [paste or "none"]

Write:
1. A post under 240 characters that says what the demo does and what is unfinished
2. A slightly longer version with 3 concrete details
3. Alt text for the video or screenshot

Rules:
- Do not claim production readiness if I said it is rough
- Do not add testimonials or usage numbers
- End with a question only if a builder could answer it from experience`,
  },
  {
    id: "reply-angles",
    title: "Find reply angles for a technical thread",
    whenToUse: "You want to reply to a thread with something useful, not a generic compliment.",
    tags: ["replies", "threads"],
    prompt: `I want to reply to this technical thread. Help me find angles where I can add a real detail.

Thread:
[paste the post and key replies]

My relevant experience:
[paste what I have actually built or debugged]

Return:
1. Three reply angles that add a missing edge case, a simpler approach, or a precise question
2. One draft reply under 240 characters
3. Angles I should skip because I do not have firsthand experience

Rules:
- No "great post", no "following for more", no pitch
- If I lack experience, say so and suggest I only ask a genuine question`,
  },
  {
    id: "daily-growth-report",
    title: "Daily growth report template",
    whenToUse: "You want a private daily note for a build-in-public sprint, using only counts you recorded.",
    tags: ["template", "sprint", "report"],
    prompt: `Fill this daily report. Use only numbers I paste. If a field is missing, write "not recorded". Do not estimate.

Date:
Followers today:
Verified followers today:
Followers yesterday:
What I shipped:
What I posted:
What I replied to (and why it was useful):
What I will ship tomorrow:
One thing that did not work:

Then write a 3-line public update I could post, using only the recorded numbers and the work I listed.`,
  },
  {
    id: "posting-schedule",
    title: "Build a posting schedule you can keep",
    whenToUse: "You want a weekly rhythm without spam or a plan that collapses after three days.",
    tags: ["schedule", "consistency"],
    prompt: `Help me make a posting schedule I can keep while building.

Constraints:
- Hours I can write: [paste]
- Days I usually ship something: [paste]
- Timezone: [paste]
- I will not use engagement pods, follow-for-follow, or automated replies

Return:
1. A weekday plan with one primary post type per day (build note, demo, lesson, reply block)
2. A 20-minute daily routine
3. What to skip on days I ship nothing — without inventing progress

Keep it realistic. No advice to post every hour.`,
  },
];
