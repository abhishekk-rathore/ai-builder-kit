export type AgentStatus = "demo" | "in-progress" | "shipped";

export type AgentProject = {
  id: string;
  name: string;
  pitch: string;
  status: AgentStatus;
  statusLabel: string;
  demoVideo: string;
  tags: string[];
  codePath: string;
  relatedPromptIds: string[];
  summary: string[];
  honesty: string[];
};

export const agents: AgentProject[] = [
  {
    id: "nimbus-dental",
    name: "Nimbus Dental appointment booking call agent",
    pitch:
      "A demo call agent that books a clear request, and asks one follow-up when the caller is vague.",
    status: "demo",
    statusLabel: "Demo",
    demoVideo: "/agents/nimbus-dental-demo.mp4",
    tags: ["demo", "rule-based", "booking", "no LLM", "fake calendar"],
    codePath: "starter/appointment-agent",
    relatedPromptIds: [
      "voice-one-follow-up",
      "voice-clinic-receptionist",
      "debug-false-confirmation",
      "retry-idempotent-booking",
    ],
    summary: [
      "Clear request: “Hi, I'd like a cleaning tomorrow at 4 pm.” The agent extracts the slots, checks the fake calendar, and books.",
      "Vague request: “Uh, maybe next week... the usual one?” Confidence is 0.32, under the 0.70 bar, so it asks one follow-up instead of guessing.",
      "After the caller says “Tuesday, the checkup.”, the agent books that slot.",
    ],
    honesty: [
      "This is a demo, not a live clinic deployment.",
      "Slot extraction and confidence scoring are rule-based. No LLM is used.",
      "The calendar is a local JSON file with fake bookings for a fictional clinic.",
    ],
  },
];
