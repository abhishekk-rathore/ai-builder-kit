export type PromptCategory =
  | "cursor"
  | "tool-calling"
  | "debugging"
  | "voice"
  | "guardrails"
  | "retries"
  | "evaluation";

export type Prompt = {
  id: string;
  title: string;
  whenToUse: string;
  prompt: string;
  category: PromptCategory;
  tags: string[];
  addedOn: string;
};

export type ChecklistItem = {
  id: string;
  label: string;
  detail: string;
};

export type Checklist = {
  id: string;
  title: string;
  description: string;
  items: ChecklistItem[];
};

export type GrowthPrompt = {
  id: string;
  title: string;
  whenToUse: string;
  prompt: string;
  tags: string[];
};

export type NewThisWeekItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: "prompt" | "checklist" | "tool" | "sprint" | "code";
};

export type SprintSnapshot = {
  date: string;
  followers: number;
  verifiedFollowers: number | null;
};

export type BusinessTypeId =
  | "clinic"
  | "salon"
  | "coaching"
  | "restaurant"
  | "real-estate"
  | "dental"
  | "gym";

export type LanguageId = "english" | "hindi" | "hinglish";

export type ToneId = "warm" | "professional" | "concise" | "friendly";
