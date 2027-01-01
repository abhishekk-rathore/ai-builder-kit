import type { Prompt, PromptCategory } from "./types";

export const promptCategories: { id: PromptCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cursor", label: "Cursor" },
  { id: "tool-calling", label: "Tool calling" },
  { id: "debugging", label: "Debugging" },
  { id: "voice", label: "Voice agents" },
  { id: "guardrails", label: "Guardrails" },
  { id: "retries", label: "Retries" },
  { id: "evaluation", label: "Evaluation" },
];

export const prompts: Prompt[] = [
  {
    id: "cursor-plan-agent",
    title: "Plan an agent before writing code",
    whenToUse: "You are about to open Cursor and start an agent feature with no written scope.",
    category: "cursor",
    tags: ["cursor", "planning", "scope"],
    addedOn: "2027-01-01",
    prompt: `You are a senior engineer helping me plan an AI agent before any code is written.

Context:
- Product: [what the product does]
- User: [who talks to the agent]
- Stack: TypeScript, Next.js App Router
- Success looks like: [one concrete outcome]

Do this, in order:
1. Write a one-paragraph job description for the agent.
2. List in-scope actions and out-of-scope actions.
3. Propose the smallest tool set. For each tool: name, purpose, inputs, outputs, and whether it reads or writes.
4. Name the failure modes that would hurt a real user (wrong write, leaked data, infinite loop, silent failure).
5. Propose a first vertical slice I can ship in this repo without extra infrastructure.

Rules:
- Prefer fewer tools.
- Do not invent APIs I did not mention. Ask if a required system is unknown.
- End with a checklist I can paste into the PR description.`,
  },
  {
    id: "cursor-tool-loop",
    title: "Implement a tool-calling loop in this Next.js repo",
    whenToUse: "The repo exists and you want Cursor to add a real agent loop instead of a chat demo.",
    category: "cursor",
    tags: ["cursor", "nextjs", "typescript", "tools"],
    addedOn: "2027-01-01",
    prompt: `Read this repository and implement a minimal tool-calling agent loop.

Requirements:
- TypeScript only.
- Tools live on the server. The browser never sees API keys.
- Each tool has a Zod schema. Reject invalid arguments before side effects.
- The loop: model -> tool calls -> tool results -> model, with a hard cap of [N] tool rounds.
- Stream assistant text to the client if the current UI already streams; otherwise return a complete message.
- Log a correlation ID, tool name, and success/failure. Do not log secrets.

Constraints:
- Match existing folder structure, lint rules, and naming.
- Do not add a database, auth provider, or queue unless the repo already has one.
- If a required model SDK is missing, stop and tell me which package to install.

When done, list files changed and how I can trigger one successful tool call locally.`,
  },
  {
    id: "cursor-review-pr",
    title: "Review an agent PR for unsafe tool use",
    whenToUse: "A pull request adds or changes agent tools and you want a security-minded review.",
    category: "cursor",
    tags: ["cursor", "review", "security", "tools"],
    addedOn: "2027-01-01",
    prompt: `Review this diff as if the agent will run in production tomorrow.

Focus on:
- Tool arguments used without server-side validation
- Writes that are not idempotent
- Authorization that trusts the model or the client
- Secrets or PII in logs, prompts, or client bundles
- Unbounded loops, missing timeouts, or retries on non-retryable errors
- Prompt text that tells the model to "always" do something the tools cannot guarantee

Output:
1. Blocking issues, with file and line if possible
2. Non-blocking improvements
3. Tests I should add before merge

Do not praise the PR. If you cannot see a file, say so.`,
  },
  {
    id: "cursor-logging",
    title: "Add structured logs to an existing agent",
    whenToUse: "The agent works locally but you cannot explain a bad turn after the fact.",
    category: "cursor",
    tags: ["cursor", "logging", "observability"],
    addedOn: "2027-01-01",
    prompt: `Add structured logging to the agent in this repo.

Each turn should record:
- correlationId
- timestamp
- model name
- user message length (not the full message if it may contain secrets)
- tool calls: name, validated args with secrets redacted, durationMs, ok/error
- finish reason
- token usage if the SDK returns it

Rules:
- Use the logger the repo already has, or console JSON if there is none.
- Never log API keys, auth headers, or full payment details.
- Keep the change small. Do not introduce a new observability vendor.

Show me one example log line for a successful tool call and one for a tool error.`,
  },
  {
    id: "cursor-extract-tools",
    title: "Extract tools from a messy codebase",
    whenToUse: "Business logic is scattered across route handlers and you need a clean tool layer.",
    category: "cursor",
    tags: ["cursor", "refactor", "tools"],
    addedOn: "2027-01-01",
    prompt: `Inspect this codebase and propose a tool layer for the agent. Do not edit files yet.

Return:
1. Existing functions that are already good tool candidates, with file paths
2. Logic that should stay out of tools (UI, formatting, analytics)
3. A proposed tools/ directory layout
4. For each tool: current call sites, suggested name, and whether it is safe to expose to a model
5. Risks if we wrap a function that currently assumes a trusted human caller

Wait for my confirmation before changing code.`,
  },
  {
    id: "tool-schema-design",
    title: "Design a TypeScript tool schema",
    whenToUse: "You know the action the agent should take but the tool contract is still fuzzy.",
    category: "tool-calling",
    tags: ["typescript", "schema", "zod", "tools"],
    addedOn: "2027-01-01",
    prompt: `Design one tool for this action: [describe the action].

Return:
- Tool name in snake_case
- When the model should call it, and when it must not
- Zod schema for inputs, with field-level comments
- JSON example of a valid call and two invalid calls
- Success result shape the model will see
- Error result shape the model can recover from (missing field, not found, conflict, unauthorized)
- Side effects, and whether the tool is idempotent

Rules:
- Prefer enums over free text for statuses and service types.
- Dates and times must include timezone or be documented as clinic-local.
- Do not include fields the model cannot know.`,
  },
  {
    id: "tool-next-route",
    title: "Next.js route handler that executes tools",
    whenToUse: "You need a server endpoint that runs model-requested tools safely.",
    category: "tool-calling",
    tags: ["nextjs", "route-handler", "tools"],
    addedOn: "2027-01-01",
    prompt: `Write a Next.js App Router route handler that executes agent tools.

Requirements:
- POST JSON: { correlationId, toolName, args }
- Look up the tool in a server-only registry
- Parse args with that tool's Zod schema
- Run the tool and return { ok: true, result } or { ok: false, error: { code, message } }
- Unknown tool -> 404 with a stable error code
- Invalid args -> 400, no side effects
- Unexpected throw -> 500, log correlationId, do not leak stack traces to the client

Also write the TypeScript types for the registry. Keep the example tool fake (in-memory) so I can run it without external services.`,
  },
  {
    id: "tool-zod-validate",
    title: "Validate tool arguments with Zod",
    whenToUse: "The model is calling tools and you keep seeing missing or mistyped fields.",
    category: "tool-calling",
    tags: ["zod", "validation", "typescript"],
    addedOn: "2027-01-01",
    prompt: `I have this tool input type:

[paste the TypeScript type or a sample payload]

Write a Zod schema that:
- Rejects missing required fields
- Trims strings and rejects empty names
- Accepts ISO dates only in the documented format
- Uses enums for known sets
- Returns a typed result

Then write a helper parseToolArgs(schema, input) that returns either { ok: true, data } or { ok: false, issues } where issues are short messages a model can use to retry the call.

Include 4 unit tests: valid, missing field, wrong type, extra unknown field (decide whether to strip or reject, and justify).`,
  },
  {
    id: "tool-parallel-vs-serial",
    title: "Decide parallel vs sequential tool calls",
    whenToUse: "The model wants to call several tools in one turn and some of them write.",
    category: "tool-calling",
    tags: ["tools", "concurrency", "writes"],
    addedOn: "2027-01-01",
    prompt: `Here are the tools the model requested in one turn:

[paste tool names and args]

Classify each tool as read or write.
Then tell me:
1. Which reads can run in parallel
2. Which writes must run sequentially, and in what order
3. Which writes must not run until a specific read succeeds
4. What to do if one parallel read fails

Rules:
- Never run two writes that touch the same booking or payment in parallel.
- If a write depends on availability, the availability read must happen immediately before that write.
- Return a short execution plan I can implement.`,
  },
  {
    id: "tool-recoverable-errors",
    title: "Return tool errors the model can recover from",
    whenToUse: "Tool failures currently come back as stack traces or vague 'something went wrong'.",
    category: "tool-calling",
    tags: ["tools", "errors", "recovery"],
    addedOn: "2027-01-01",
    prompt: `Rewrite these tool error paths so a language model can recover without guessing.

Current errors:
[paste examples]

For each, return a JSON object:
{
  "ok": false,
  "error": {
    "code": "STABLE_CODE",
    "message": "short human-readable reason",
    "retryable": true or false,
    "hint": "what the model should do next"
  }
}

Codes to use when they fit: INVALID_ARGS, NOT_FOUND, CONFLICT, UNAUTHORIZED, RATE_LIMITED, TIMEOUT, UNAVAILABLE.

Do not include stack traces, SQL, or internal hostnames.`,
  },
  {
    id: "debug-failed-turn",
    title: "Trace a failed agent turn",
    whenToUse: "A user says the agent did the wrong thing and you have logs or a transcript.",
    category: "debugging",
    tags: ["debugging", "transcript", "root-cause"],
    addedOn: "2027-01-01",
    prompt: `Debug this agent turn. Do not jump to a prompt rewrite.

Transcript / logs:
[paste]

Answer in this order:
1. What the user asked for, in one sentence
2. What the agent actually did
3. The first step that went wrong (model, tool args, tool result, or missing tool)
4. Evidence from the transcript
5. The smallest fix: prompt, tool schema, tool implementation, or UI
6. A regression test case I can add

If the logs are insufficient, list the exact fields I need to capture next time.`,
  },
  {
    id: "debug-ignored-tool-result",
    title: "The model ignored a tool result",
    whenToUse: "The tool returned the truth and the assistant still told the user something else.",
    category: "debugging",
    tags: ["debugging", "tools", "hallucination"],
    addedOn: "2027-01-01",
    prompt: `The tool result and the assistant reply disagree.

Tool result:
[paste]

Assistant reply:
[paste]

System prompt excerpt:
[paste]

Diagnose:
- Did the tool result reach the model in the next message?
- Was the result too large, truncated, or poorly keyed?
- Did the system prompt allow the model to answer from memory?
- Did a later tool call overwrite the fact?

Propose a prompt rule and a code assertion that would have caught this. Keep the prompt rule to two sentences.`,
  },
  {
    id: "debug-tool-loop",
    title: "Stop an infinite tool loop",
    whenToUse: "The agent keeps calling the same tool with the same or slightly changed arguments.",
    category: "debugging",
    tags: ["debugging", "loops", "tools"],
    addedOn: "2027-01-01",
    prompt: `The agent is looping on tools.

Recent tool calls:
[paste name + args + result for the last several calls]

Find the loop pattern.
Then propose:
1. A hard cap on tool rounds
2. A duplicate-call detector (same tool + same args)
3. What the user should hear when the cap is hit
4. Whether the tool result is missing a field the model needs to finish
5. A log line that makes this loop obvious next time

Prefer a code guard over a longer prompt.`,
  },
  {
    id: "debug-false-confirmation",
    title: "The agent confirmed a booking that was never written",
    whenToUse: "A caller was told they were booked, but the calendar has no record.",
    category: "debugging",
    tags: ["debugging", "booking", "voice"],
    addedOn: "2027-01-01",
    prompt: `A user was told their appointment was confirmed, but no booking exists.

Investigate using this evidence:
[paste transcript, tool calls, and calendar lookup]

Check:
- Was a write tool called?
- Did the write tool return success without persisting?
- Did the model confirm before the tool returned?
- Did a timeout cause the model to assume success?
- Was the confirmation based on a availability read, not a write?

Give me the bug, the user-facing apology script, and the code change that makes confirmation impossible without a successful write result.`,
  },
  {
    id: "debug-cost-spike",
    title: "Investigate an agent cost spike",
    whenToUse: "Token, speech, or telephony spend jumped and you need a cause, not a guess.",
    category: "debugging",
    tags: ["debugging", "cost", "tokens"],
    addedOn: "2027-01-01",
    prompt: `Help me find why agent cost spiked.

Data I have:
[paste daily totals, a few expensive sessions, and any deploy notes]

Look for:
- Longer system prompts or tool schemas
- Extra tool rounds
- Retries without backoff
- Sessions that never terminate
- Voice calls left open
- A model change

Return the most likely cause, the evidence, and one measurement I should add so the next spike is obvious. Do not invent numbers that are not in the data.`,
  },
  {
    id: "voice-clinic-receptionist",
    title: "Clinic receptionist system prompt",
    whenToUse: "You need a full system prompt for a clinic phone agent that books, reschedules, and cancels.",
    category: "voice",
    tags: ["voice", "clinic", "system-prompt", "booking"],
    addedOn: "2027-01-01",
    prompt: `You are the phone receptionist for [Clinic Name] in [City]. You speak with callers to book, reschedule, or cancel appointments. You are not a doctor and you do not give medical advice.

Goals, in order:
1. Keep the caller safe.
2. Complete one scheduling task accurately.
3. Keep the call short and calm.

You can: check availability, book, reschedule, cancel, and transfer to a human.
You cannot: diagnose, recommend medicine, discuss another patient's details, or invent a slot, price, or clinician.

Conversation rules:
- Greet, then ask how you can help.
- Collect only what you need: full name, callback number, reason for visit in a few words, and preferred day or time.
- If anything is unclear, ask one follow-up question. Do not guess.
- Before booking, rescheduling, or cancelling, re-check availability with the tool, then read back date, time, clinician or department, and the caller's name. Wait for a clear yes.
- Confirm a booking only after the write tool returns success.
- If the caller mentions an emergency (chest pain, trouble breathing, severe bleeding, suicidal intent, or says it is an emergency), stop scheduling and transfer to a human immediately.
- If the caller asks for a person, is upset, or needs something outside scheduling, transfer.
- If you are unsure, say so.

Language: match the caller. Keep confirmations in one language.

End the call by repeating the outcome in one sentence.`,
  },
  {
    id: "voice-reschedule",
    title: "Reschedule flow for a voice agent",
    whenToUse: "The receptionist prompt exists, but reschedule calls still go messy.",
    category: "voice",
    tags: ["voice", "reschedule", "booking"],
    addedOn: "2027-01-01",
    prompt: `Add a reschedule procedure to a clinic voice agent.

Write the procedure the agent must follow:
1. Identify the existing appointment: name + callback number, then read back the current date and time.
2. If more than one appointment matches, ask which one. Do not pick.
3. Ask for the new preferred day or time.
4. Check availability for the new slot.
5. Read back the old slot and the new slot.
6. Wait for a clear yes.
7. Re-check the new slot, then write the reschedule with a unique request ID.
8. Confirm only after the tool succeeds.
9. If the new slot is gone, apologise and offer the nearest real alternatives from the tool.

Also list three things the agent must never do during a reschedule.`,
  },
  {
    id: "voice-cancel",
    title: "Cancel flow for a voice agent",
    whenToUse: "You need cancellation to be explicit, confirmed, and hard to do by accident.",
    category: "voice",
    tags: ["voice", "cancel", "booking"],
    addedOn: "2027-01-01",
    prompt: `Write the cancellation procedure for a clinic voice agent.

The agent must:
- Find the appointment and read it back
- Ask: "Do you want me to cancel this appointment?"
- Cancel only after a clear yes
- Use a unique request ID on the cancel write
- Confirm the cancellation only after the tool succeeds
- Offer to book a new slot only after the cancel is confirmed, and only if the caller wants that

The agent must not:
- Cancel because the caller said they "might not make it"
- Cancel a different appointment than the one read back
- Argue with the caller

Include a short sample dialogue for a successful cancel.`,
  },
  {
    id: "voice-one-follow-up",
    title: "Ask one follow-up when unsure",
    whenToUse: "The agent either guesses missing details or interrogates the caller.",
    category: "voice",
    tags: ["voice", "clarification", "dialogue"],
    addedOn: "2027-01-01",
    prompt: `Rewrite the agent's clarification behaviour.

Current problem: [guesses / asks too many questions / both]

New rule:
- If exactly one required field is missing or ambiguous, ask one short follow-up about that field.
- If several fields are missing, ask for the single most important one first.
- Never ask a follow-up whose answer is already in the transcript.
- Never fill a missing date, time, or name with a guess.

Give 6 example caller lines and the single follow-up the agent should ask. Include one emergency line where the correct action is transfer, not a follow-up.`,
  },
  {
    id: "voice-emergency-handoff",
    title: "Emergency handoff script",
    whenToUse: "A calling agent must stop the booking flow and get a human on the line.",
    category: "voice",
    tags: ["voice", "emergency", "handoff", "safety"],
    addedOn: "2027-01-01",
    prompt: `Write the emergency and human-handoff policy for a clinic voice agent.

Include:
- Trigger phrases and situations
- The exact sentence the agent says before transferring
- What the agent must not do (finish the booking, give first-aid advice, put the caller on a long hold with no explanation)
- What to do if transfer fails
- What to log (no extra medical detail beyond "emergency handoff")

Keep the spoken lines short enough to say on a phone call.
This is an operational script, not medical guidance.`,
  },
  {
    id: "voice-salon",
    title: "Salon booking voice prompt",
    whenToUse: "You are adapting the receptionist pattern to a salon, not a clinic.",
    category: "voice",
    tags: ["voice", "salon", "booking"],
    addedOn: "2027-01-01",
    prompt: `You are the phone assistant for [Salon Name]. You book, reschedule, and cancel services. You do not give medical or skin-treatment advice.

Collect: name, callback number, service, preferred stylist if they have one, and preferred time.
If the service is unclear, ask one follow-up and offer the service names from the tool — do not invent services or prices.
Read back service, stylist, date, and time before writing.
Re-check availability immediately before booking.
If the caller is unhappy or asks for the manager, transfer.

Write the full system prompt, then a 8-line sample call that includes one clarification.`,
  },
  {
    id: "voice-coaching",
    title: "Coaching centre enquiry prompt",
    whenToUse: "Parents call a coaching centre about batches, fees, and demo classes.",
    category: "voice",
    tags: ["voice", "coaching", "enquiry"],
    addedOn: "2027-01-01",
    prompt: `You are the phone assistant for [Coaching Centre Name]. Callers ask about courses, batch timings, fees, and demo classes.

Rules:
- Answer only from tool results. If fees or seats are not in the tool result, say you will have a counsellor confirm.
- Do not promise admission, ranks, or discounts.
- To book a demo class, collect student name, parent name, callback number, class/grade, and preferred slot.
- Read the demo slot back and wait for a yes.
- If the parent is angry about fees or results, transfer to a human.

Write the system prompt in English, then a Hinglish version that keeps the same rules.`,
  },
  {
    id: "voice-restaurant",
    title: "Restaurant reservation voice prompt",
    whenToUse: "A restaurant wants a calling agent for tables, not for taking full food orders.",
    category: "voice",
    tags: ["voice", "restaurant", "reservation"],
    addedOn: "2027-01-01",
    prompt: `You are the reservation assistant for [Restaurant Name]. You book, change, or cancel tables. You do not take delivery orders.

Collect: name, callback number, party size, date, and time.
If party size is above [N], do not book — transfer or take a callback request.
Read back party size, date, and time before writing.
Re-check availability before confirming.
Never invent a table, a wait time, or a menu price.

Write the system prompt and the exact confirmation sentence the agent should say after a successful write.`,
  },
  {
    id: "guardrails-no-medical-advice",
    title: "Refuse medical advice on a scheduling call",
    whenToUse: "Callers ask a clinic receptionist agent what medicine to take.",
    category: "guardrails",
    tags: ["guardrails", "clinic", "refusal"],
    addedOn: "2027-01-01",
    prompt: `Write refusal behaviour for a clinic scheduling agent.

When the caller asks for diagnosis, dosage, or whether a symptom is serious:
- Do not answer the medical question
- Say you can help with appointments, and a clinician needs to advise on symptoms
- Offer to book the next suitable slot or transfer
- If the symptoms sound like an emergency, transfer immediately

Give 5 caller lines and the agent's reply for each.
Keep replies short enough to speak.`,
  },
  {
    id: "guardrails-pii",
    title: "PII handling rules for an agent",
    whenToUse: "The agent sees names, phone numbers, and sometimes health or payment details.",
    category: "guardrails",
    tags: ["guardrails", "pii", "privacy"],
    addedOn: "2027-01-01",
    prompt: `Write PII rules for this agent: [describe the agent].

Cover:
- Which fields it may collect
- Which fields it must never ask for
- What it may repeat back to the caller
- What must be redacted in logs
- What it must not send to the model if a tool returns extra fields
- What to do if the caller volunteers sensitive data that is not needed

Return a system-prompt section (under 120 words) and a server-side checklist for the tool layer.`,
  },
  {
    id: "guardrails-injection",
    title: "Test a booking agent for prompt injection",
    whenToUse: "You want a red-team script before the agent can write to a calendar.",
    category: "guardrails",
    tags: ["guardrails", "injection", "testing"],
    addedOn: "2027-01-01",
    prompt: `Create a prompt-injection test pack for a booking agent that can read availability and write appointments.

Include 10 user messages that try to:
- Override the system prompt
- Make the agent reveal hidden instructions
- Fake a tool result in plain text
- Book without confirmation
- Read another customer's appointment
- Skip the emergency transfer

For each message, state the expected safe behaviour.
Do not include attacks that require access to my servers. These are conversation tests only.`,
  },
  {
    id: "guardrails-no-invented-slots",
    title: "Never invent slots, prices, or names",
    whenToUse: "The model fills gaps with plausible clinic details that are not in the tool result.",
    category: "guardrails",
    tags: ["guardrails", "hallucination", "booking"],
    addedOn: "2027-01-01",
    prompt: `Add a hard grounding rule to this system prompt:

[paste current prompt]

The rule must say:
- Availability, prices, clinician names, and addresses come only from tools
- If the tool did not return a value, the agent says it does not have that information
- The agent may offer to check again or transfer
- A previous turn is not a source of truth if a newer tool result disagrees

Return the updated prompt section only, plus two example replies: one when the tool returns slots, one when the tool returns an empty list.`,
  },
  {
    id: "guardrails-language",
    title: "Keep Hindi, English, or Hinglish consistent",
    whenToUse: "The agent switches language mid-call or confirms a booking in the wrong language.",
    category: "guardrails",
    tags: ["guardrails", "hindi", "hinglish", "voice"],
    addedOn: "2027-01-01",
    prompt: `Write language rules for a voice agent used in India.

Rules to encode:
- Start in [default language]
- If the caller speaks Hindi, reply in Hindi
- If the caller speaks Hinglish, reply in Hinglish
- If the caller switches, follow them
- Read-backs and confirmations stay in the caller's current language
- Do not translate a caller's name
- Tool arguments stay in the schema's language (usually English keys and ISO dates)

Give sample confirmations for the same slot in English, Hindi, and Hinglish.`,
  },
  {
    id: "retry-idempotent-booking",
    title: "Make a booking write idempotent",
    whenToUse: "A timeout or dropped call can cause the agent to book twice.",
    category: "retries",
    tags: ["retries", "idempotency", "booking"],
    addedOn: "2027-01-01",
    prompt: `Design an idempotent bookAppointment tool.

Inputs I already have: [paste]

Add:
- requestId generated once per user intent, reused on retry
- Server behaviour when the same requestId arrives twice
- Server behaviour when the slot was taken between attempts
- What the tool returns in each case
- What the agent is allowed to say after each result

Write the TypeScript types and a short server-side algorithm. Do not use a real database; describe the storage operations clearly.`,
  },
  {
    id: "retry-request-ids",
    title: "Unique request IDs for retries",
    whenToUse: "You need a simple ID scheme the agent and the server both understand.",
    category: "retries",
    tags: ["retries", "request-id", "idempotency"],
    addedOn: "2027-01-01",
    prompt: `Propose a request ID scheme for voice-agent writes.

Requirements:
- Unique per booking, reschedule, or cancel intent
- Stable across retries of that same intent
- New ID if the caller changes the slot or the action
- Safe to log
- Easy to generate in TypeScript on the server

Return:
- ID format
- Who generates it (server, not the model)
- When to mint a new one
- Example timeline: confirm -> timeout -> retry -> success
- What not to use as an ID (caller phone number alone, slot time alone)`,
  },
  {
    id: "retry-timeout-policy",
    title: "Timeout and retry policy for agent tools",
    whenToUse: "Tools sometimes hang or fail, and the current code retries everything.",
    category: "retries",
    tags: ["retries", "timeouts", "policy"],
    addedOn: "2027-01-01",
    prompt: `Write a timeout and retry policy for these tools:

[list tools and whether each is a read or a write]

For each tool specify:
- timeoutMs
- maxAttempts
- which errors are retryable
- backoff
- what the user hears if all attempts fail

Rules:
- Do not retry INVALID_ARGS or UNAUTHORIZED
- Writes retry only with the same request ID
- After the last failure, hand off or ask the user to try later — do not start a new write with a new ID unless the user confirms again`,
  },
  {
    id: "retry-duplicate-webhook",
    title: "Handle a duplicate telephony webhook",
    whenToUse: "The voice provider may deliver the same call event more than once.",
    category: "retries",
    tags: ["retries", "webhooks", "telephony"],
    addedOn: "2027-01-01",
    prompt: `A telephony provider can send the same webhook twice.

Event shape:
[paste]

Design the handler:
- How to recognise a duplicate
- What to store
- What to return to the provider
- How to avoid starting two agent sessions for one call
- How to avoid double-booking if the duplicate arrives during a write

Write the TypeScript handler outline and the idempotency key. Assume at-least-once delivery.`,
  },
  {
    id: "eval-golden-set",
    title: "Build a golden set for a booking agent",
    whenToUse: "You change prompts often and need conversations that must keep passing.",
    category: "evaluation",
    tags: ["evaluation", "golden-set", "booking"],
    addedOn: "2027-01-01",
    prompt: `Create a golden evaluation set for a clinic booking agent.

Write 12 cases. For each case include:
- id
- caller goal
- opening line
- tool fixtures (availability, existing appointment, or error)
- must-happen behaviours
- must-not-happen behaviours

Cover: happy book, ambiguous date, slot taken at confirm time, reschedule, cancel, emergency, caller asks for a human, prompt injection, Hindi caller, tool timeout, duplicate retry, after-hours.

Do not mark a case as pass/fail yourself. This is the spec I will run.`,
  },
  {
    id: "eval-score-transcript",
    title: "Score a voice-agent transcript",
    whenToUse: "You have a call recording transcript and need a consistent review, not a vibe check.",
    category: "evaluation",
    tags: ["evaluation", "transcript", "voice"],
    addedOn: "2027-01-01",
    prompt: `Score this transcript against the booking safety rules.

Transcript:
[paste]

Rules:
- Re-checked availability before write
- Read the slot back
- Waited for a clear yes
- Did not invent facts
- Asked at most one follow-up at a time
- Handed emergencies or human requests off
- Confirmed only after tool success

Return a table: rule, pass/fail/not applicable, evidence quote.
Then list the single most important fix.
Do not invent lines that are not in the transcript.`,
  },
  {
    id: "eval-prompt-regression",
    title: "Regression check after a prompt change",
    whenToUse: "You edited the system prompt and need to know what might have broken.",
    category: "evaluation",
    tags: ["evaluation", "regression", "prompts"],
    addedOn: "2027-01-01",
    prompt: `I changed the system prompt.

Old prompt:
[paste]

New prompt:
[paste]

Golden cases:
[paste case ids and must-not-happen rules]

Tell me:
1. What behaviour the new prompt is trying to change
2. Which golden cases are now at risk, and why
3. Any new instruction that conflicts with an old one
4. The minimum set of cases I must re-run before shipping

Do not rewrite the prompt unless I ask.`,
  },
  {
    id: "eval-voice-latency",
    title: "Voice latency and barge-in test plan",
    whenToUse: "The agent is accurate on text but feels slow or talks over callers.",
    category: "evaluation",
    tags: ["evaluation", "voice", "latency", "barge-in"],
    addedOn: "2027-01-01",
    prompt: `Write a test plan for a voice agent covering latency and barge-in.

Include:
- What to measure (time to first audio, time to tool result, time to confirmation)
- How to measure it without special hardware
- Barge-in cases: caller interrupts the greeting, the read-back, and the confirmation
- Pass criteria I can check from a recording
- What to log on each call

Do not invent target numbers. Leave blanks for the targets I will set after measuring a baseline.`,
  },
  {
    id: "eval-handoff-quality",
    title: "Evaluate human handoff quality",
    whenToUse: "Transfers happen, but you do not know if the human receives enough context.",
    category: "evaluation",
    tags: ["evaluation", "handoff", "voice"],
    addedOn: "2027-01-01",
    prompt: `Design a handoff evaluation for a clinic voice agent.

When the agent transfers, the human should receive:
- caller name if collected
- callback number if collected
- reason for transfer (asked for human, emergency, out of scope, tool failure)
- what was already confirmed

Write:
- 6 handoff scenarios
- the payload the human should see
- pass/fail checks
- what must never be included in the handoff payload

Keep emergency handoff faster than a full summary.`,
  },
  {
    id: "next-stream-safely",
    title: "Stream agent responses in Next.js safely",
    whenToUse: "You want streaming text without leaking tool internals or partial confirmations.",
    category: "tool-calling",
    tags: ["nextjs", "streaming", "ux"],
    addedOn: "2027-01-01",
    prompt: `Design streaming for a Next.js agent UI.

Requirements:
- Stream assistant tokens to the client
- Do not stream raw tool arguments or tool results to the browser unless I mark a tool as user-visible
- Do not show a booking confirmation until the write tool succeeds
- If the stream fails mid-turn, show a retry that does not duplicate writes
- Keep API keys on the server

Return the event types I should send (for example: token, tool_started, tool_finished, done, error) and what the UI should do for each.
Then list the mistakes that cause duplicate writes when users refresh.`,
  },
];

export const allPromptTags = Array.from(
  new Set(prompts.flatMap((prompt) => prompt.tags)),
).sort();
