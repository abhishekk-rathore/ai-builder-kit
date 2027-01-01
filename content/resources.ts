import type { NewThisWeekItem } from "./types";

export const newThisWeek: NewThisWeekItem[] = [
  {
    id: "prompt-library",
    title: "AI agent prompt library",
    description: "Searchable prompts for Cursor, tool calling, voice agents, and evals.",
    href: "/prompts",
    kind: "prompt",
  },
  {
    id: "voice-checklist",
    title: "Voice agent booking safety",
    description: "A checkable list for re-checking slots, retries, and human handoff.",
    href: "/checklists#voice-booking-safety",
    kind: "checklist",
  },
  {
    id: "system-prompt-generator",
    title: "System prompt generator",
    description: "Clinic, salon, coaching, restaurant, and more — English, Hindi, or Hinglish.",
    href: "/tools#generator",
    kind: "tool",
  },
  {
    id: "cost-calculator",
    title: "Voice agent cost calculator",
    description: "Estimate monthly cost from calls, minutes, and per-minute rates you enter.",
    href: "/tools#calculator",
    kind: "tool",
  },
  {
    id: "sprint",
    title: "30-day X sprint tracker",
    description: "Live follower counts from the build-in-public sprint, updated by hand.",
    href: "/growth",
    kind: "sprint",
  },
  {
    id: "nimbus-dental",
    title: "Nimbus Dental call agent demo",
    description: "A rule-based booking demo with a 30-second video. Fake calendar, no LLM.",
    href: "/agents",
    kind: "code",
  },
];

export const starterCode = {
  title: "Nimbus Dental appointment agent (demo)",
  description:
    "A rule-based Python demo that books a clear request and asks one follow-up when the caller is vague. Fake calendar, no LLM. The files live in this repo.",
  stack: ["Python", "Rule-based", "FastAPI UI"],
  notes: [
    "Demo only: fictional clinic, local JSON calendar, no speech or model API.",
    "See starter/appointment-agent/README.md for how to run it.",
  ],
};

export const postingTips = [
  {
    title: "Post from work you actually did",
    body: "A screenshot, a failing test, a prompt that finally worked — those are specific. Vague motivation posts are easy to skip.",
  },
  {
    title: "One idea per post",
    body: "If you shipped a booking check and a new prompt, that is two posts. Mixing them makes both harder to reply to.",
  },
  {
    title: "Reply where you can add a detail",
    body: "A useful reply is a missing edge case, a simpler API shape, or a question that shows you read the thread. Skip empty agreement.",
  },
  {
    title: "Keep a weekday rhythm you can sustain",
    body: "A small daily note from the build beats a burst of posts followed by silence. Pick a time you can keep, then protect it.",
  },
  {
    title: "Do not buy engagement",
    body: "No follow-for-follow, no engagement pods, no fake urgency. The sprint on this site only counts real followers.",
  },
];
