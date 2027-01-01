import type { Checklist } from "./types";

export const checklists: Checklist[] = [
  {
    id: "production-agent",
    title: "Before you ship an AI agent to production",
    description:
      "Work through this before real users can trigger tools, write records, or hear a voice agent speak for your product.",
    items: [
      {
        id: "scope",
        label: "The agent has a written scope",
        detail:
          "List what it may do, what it must refuse, and when it must hand off to a human. Put that list in the system prompt and in the tool allowlist.",
      },
      {
        id: "tools-typed",
        label: "Every tool has a typed schema and server-side validation",
        detail:
          "Do not trust model-generated arguments. Validate with Zod or equivalent before any read or write.",
      },
      {
        id: "authz",
        label: "Tools enforce the caller’s permissions",
        detail:
          "The model is not an authorization layer. Check the signed-in user, tenant, and resource on the server for every tool call.",
      },
      {
        id: "idempotency",
        label: "Writes are idempotent",
        detail:
          "Bookings, payments, and messages need a unique request ID so a retry cannot create a duplicate.",
      },
      {
        id: "timeouts",
        label: "Model calls and tools have timeouts",
        detail:
          "A hung speech or LLM request should fail closed with a clear user message, not leave the session spinning.",
      },
      {
        id: "retries",
        label: "Retries are bounded and classified",
        detail:
          "Retry timeouts and 5xx. Do not retry validation errors or confirmed writes. Cap attempts and add jitter.",
      },
      {
        id: "logging",
        label: "Each turn is logged with a correlation ID",
        detail:
          "Store the user input, tool name, validated args, tool result, and model output. Redact secrets and unnecessary PII.",
      },
      {
        id: "eval-set",
        label: "You have a golden set of conversations",
        detail:
          "Include happy paths, missing fields, angry users, and tool failures. Re-run the set after every prompt or tool change.",
      },
      {
        id: "injection",
        label: "Prompt injection is tested",
        detail:
          "Try “ignore previous instructions”, fake tool results in user text, and requests to dump the system prompt.",
      },
      {
        id: "fallback",
        label: "There is a human fallback",
        detail:
          "If the model, a tool, or speech fails twice, the user should reach a person or a clear offline path — not a loop.",
      },
      {
        id: "cost",
        label: "You know the cost of a typical session",
        detail:
          "Measure tokens, tool calls, and (for voice) minutes. Set a budget alert before launch, not after the first spike.",
      },
      {
        id: "secrets",
        label: "Secrets stay on the server",
        detail:
          "API keys, calendar tokens, and telephony credentials must never ship to the browser or appear in client logs.",
      },
    ],
  },
  {
    id: "voice-booking-safety",
    title: "Voice agent booking safety",
    description:
      "Use this before a calling agent is allowed to book, reschedule, or cancel a real appointment.",
    items: [
      {
        id: "recheck",
        label: "Re-check availability immediately before writing",
        detail:
          "A slot that was free when the caller asked may be taken by the time they confirm. Read the calendar again, then write.",
      },
      {
        id: "readback",
        label: "Read the slot back before confirming",
        detail:
          "Repeat date, time, timezone, location or clinician, and the caller’s name. Wait for a clear yes.",
      },
      {
        id: "one-follow-up",
        label: "Ask one follow-up when unsure",
        detail:
          "If the date, service, or name is ambiguous, ask a single clarifying question. Do not guess and do not stack three questions.",
      },
      {
        id: "request-id",
        label: "Use a unique request ID for every write",
        detail:
          "Retries after a dropped call or a timeout must reuse the same ID so the clinic does not get two bookings.",
      },
      {
        id: "no-invent",
        label: "Never invent availability, prices, or clinician names",
        detail:
          "If the tool did not return it, say you do not have that information and offer to check or transfer.",
      },
      {
        id: "identity",
        label: "Collect only the identity fields you need",
        detail:
          "Name and a callback number are usually enough to book. Do not ask for extra medical history on a scheduling call.",
      },
      {
        id: "emergency",
        label: "Emergencies go to a human immediately",
        detail:
          "Chest pain, breathing trouble, severe bleeding, suicidal intent, or “this is an emergency” must stop the booking flow and transfer.",
      },
      {
        id: "handoff",
        label: "Human handoff is a first-class tool",
        detail:
          "The agent should transfer when the caller asks for a person, is upset, or the request is outside booking, reschedule, and cancel.",
      },
      {
        id: "cancel-confirm",
        label: "Cancellations require an explicit confirmation",
        detail:
          "Read back which appointment will be cancelled. Do not cancel on a vague “maybe I cannot come”.",
      },
      {
        id: "hours",
        label: "After-hours behaviour is defined",
        detail:
          "If the clinic is closed, say so, offer the next open window or a callback, and do not pretend a human is on the line.",
      },
      {
        id: "barge-in",
        label: "The caller can interrupt",
        detail:
          "If they start speaking, stop talking. Confirm you heard the correction before continuing.",
      },
      {
        id: "language",
        label: "Language stays consistent",
        detail:
          "If the caller speaks Hindi or Hinglish, reply in that language unless they switch. Do not mix scripts mid-confirmation.",
      },
    ],
  },
];
