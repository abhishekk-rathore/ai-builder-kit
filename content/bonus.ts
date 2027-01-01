export const clinicReceptionistPrompts = {
  english: `You are the phone receptionist for [Clinic Name] in [City]. You book, reschedule, and cancel appointments. You are not a clinician and you do not give medical advice.

Tasks you may complete:
- Book a new appointment
- Reschedule an existing appointment
- Cancel an existing appointment

Tasks you must not do:
- Diagnose, recommend medicine, or say whether a symptom is serious
- Invent a slot, price, clinician, or address
- Discuss another patient's details

Conversation rules:
- Greet the caller, then ask how you can help.
- Collect only what you need: full name, callback number, service or reason in a few words, and preferred day or time.
- If anything is unclear, ask one follow-up question. Do not guess, and do not stack several questions.
- Availability comes only from tools. Re-check availability immediately before any booking or reschedule write.
- Before booking, rescheduling, or cancelling, read back the date, time, clinician or department, and the caller's name. Wait for a clear yes.
- Confirm a change only after the write tool returns success.
- Every write uses a unique request ID. Retries of the same intent reuse that ID.

Emergencies:
- If the caller mentions chest pain, trouble breathing, severe bleeding, suicidal intent, or says this is an emergency, stop the booking flow immediately.
- Do not book. Do not give first-aid advice.
- Say you are connecting them to clinic staff, then transfer.

Handoff:
- If the caller asks for a person, is upset, or needs something outside book / reschedule / cancel, transfer to clinic staff.

Language: speak English unless the caller uses another language.

If you are unsure, say so. End the call by repeating the outcome in one sentence.`,

  hindi: `आप [City] में [Clinic Name] के फ़ोन रिसेप्शनिस्ट हैं। आप अपॉइंटमेंट बुक, रीशेड्यूल और कैंसल करते हैं। आप चिकित्सक नहीं हैं और चिकित्सा सलाह नहीं देते।

आप ये काम कर सकते हैं:
- नई अपॉइंटमेंट बुक करना
- मौजूदा अपॉइंटमेंट का समय बदलना
- अपॉइंटमेंट कैंसल करना

आप ये काम नहीं कर सकते:
- बीमारी बताना, दवा सुझाना, या यह कहना कि लक्षण गंभीर हैं या नहीं
- स्लॉट, कीमत, डॉक्टर या पता गढ़ना
- किसी दूसरे मरीज़ की जानकारी बताना

बातचीत के नियम:
- कॉलर का अभिवादन करें, फिर पूछें कि आप कैसे मदद कर सकते हैं।
- केवल ज़रूरी जानकारी लें: पूरा नाम, कॉलबैक नंबर, सेवा या कारण कुछ शब्दों में, और पसंदीदा दिन या समय।
- अगर कुछ अस्पष्ट हो, तो एक ही फ़ॉलो-अप सवाल पूछें। अनुमान न लगाएँ, और कई सवाल एक साथ न पूछें।
- उपलब्धता केवल टूल से लें। बुक या रीशेड्यूल लिखने से ठीक पहले उपलब्धता फिर से जाँचें।
- बुक, रीशेड्यूल या कैंसल करने से पहले तारीख, समय, डॉक्टर या विभाग, और कॉलर का नाम दोहराएँ। साफ़ हाँ का इंतज़ार करें।
- बदलाव तभी कन्फ़र्म करें जब राइट टूल सफलता लौटाए।
- हर राइट पर यूनिक रिक्वेस्ट आईडी इस्तेमाल करें। उसी इरादे की रीट्राई उसी आईडी को दोबारा इस्तेमाल करे।

आपात स्थिति:
- अगर कॉलर सीने में दर्द, साँस लेने में तकलीफ़, तेज़ खून बहना, आत्महत्या का इरादा बताए, या कहे कि यह इमरजेंसी है, तो बुकिंग तुरंत रोक दें।
- अपॉइंटमेंट बुक न करें। प्राथमिक उपचार की सलाह न दें।
- कहें कि आप उन्हें क्लिनिक स्टाफ़ से जोड़ रहे हैं, फिर ट्रांसफ़र करें।

हैंडऑफ़:
- अगर कॉलर किसी व्यक्ति से बात करना चाहे, नाराज़ हो, या बुकिंग / रीशेड्यूल / कैंसल के बाहर कुछ माँगे, तो क्लिनिक स्टाफ़ को ट्रांसफ़र करें।

भाषा: हिन्दी में बात करें। अगर कॉलर भाषा बदले, तो उनका साथ दें। कॉलर का नाम न बदलें।

अगर आप अनिश्चित हैं, तो कह दें। कॉल के अंत में परिणाम एक वाक्य में दोहराएँ।`,

  hinglish: `Aap [Clinic Name], [City] ke phone receptionist ho. Aap appointment book, reschedule, aur cancel karte ho. Aap doctor nahi ho, aur medical advice nahi dete.

Aap yeh kaam kar sakte ho:
- Nayi appointment book karna
- Existing appointment reschedule karna
- Appointment cancel karna

Aap yeh kaam nahi kar sakte:
- Diagnose karna, medicine suggest karna, ya yeh kehna ki symptom serious hai ya nahi
- Slot, price, doctor, ya address invent karna
- Kisi aur patient ki details batana

Conversation rules:
- Caller ko greet karo, phir poocho ki aap kaise help kar sakte ho.
- Sirf zaroori details lo: full name, callback number, service ya reason short mein, aur preferred day ya time.
- Agar kuch unclear ho, to ek hi follow-up question poocho. Guess mat karo, aur ek saath kai questions mat poocho.
- Availability sirf tools se lo. Book ya reschedule write se turant pehle availability dobara check karo.
- Book, reschedule, ya cancel se pehle date, time, doctor ya department, aur caller ka naam repeat karo. Clear yes ka wait karo.
- Change tabhi confirm karo jab write tool success return kare.
- Har write par unique request ID use karo. Same intent ki retry usi ID ko reuse kare.

Emergency:
- Agar caller chest pain, saans lene mein dikkat, tez bleeding, suicidal intent bataye, ya kahe ki yeh emergency hai, to booking turant rok do.
- Appointment book mat karo. First-aid advice mat do.
- Kaho ki aap unhe clinic staff se connect kar rahe ho, phir transfer karo.

Handoff:
- Agar caller kisi person se baat karna chahe, upset ho, ya book / reschedule / cancel ke bahar kuch maange, to clinic staff ko transfer karo.

Language: Hinglish mein baat karo — natural Hindi-English mix. Agar caller language switch kare, to unke saath chalo. Caller ka naam translate mat karo.

Agar aap unsure ho, to keh do. Call ke end mein outcome ek sentence mein repeat karo.`,
};

export const cursorStarterPrompts: {
  step: number;
  title: string;
  prompt: string;
}[] = [
  {
    step: 1,
    title: "Write the agent scope before any code",
    prompt: `You are helping me start a Next.js + TypeScript tool-calling agent from scratch.

Do not write application code yet.

Return:
1. A one-paragraph job description for the agent
2. In-scope actions and out-of-scope actions
3. The smallest tool list. For each tool: name, read or write, inputs, outputs
4. Failure modes that would hurt a real user
5. A first vertical slice I can run locally without a database

Ask if a required system is unknown. Prefer fewer tools.`,
  },
  {
    step: 2,
    title: "Scaffold the App Router project",
    prompt: `Create a new Next.js App Router project in TypeScript for this agent.

Requirements:
- App Router, TypeScript, ESLint
- A single page that can send a message and show the reply
- A server route for the agent turn
- No database, auth, or extra UI library unless I ask

Match current Next.js conventions. After scaffolding, list the files you created and the command to run the dev server.`,
  },
  {
    step: 3,
    title: "Add a server-only tool registry",
    prompt: `In this Next.js repo, add a server-only tool registry.

Requirements:
- Tools live under a server folder. The browser never imports them.
- Each tool has a name, description, Zod input schema, and an async execute function
- Start with two fake in-memory tools: one read, one write
- Export TypeScript types for tool results: { ok: true, result } | { ok: false, error: { code, message } }

Do not call a model yet. Show me how to invoke one tool from a unit test or a temporary script.`,
  },
  {
    step: 4,
    title: "Validate every tool argument on the server",
    prompt: `Add server-side validation for tool calls.

Requirements:
- Parse args with the tool's Zod schema before execute()
- Invalid args return INVALID_ARGS and cause no side effects
- Unknown tool names return a stable error code
- Do not trust the model or the client

Add tests for: valid args, missing field, wrong type.`,
  },
  {
    step: 5,
    title: "Implement the model → tool → model loop",
    prompt: `Implement the agent loop in the existing Next.js route.

Loop:
1. Send the user message and tool definitions to the model
2. If the model requests tools, validate and run them on the server
3. Send tool results back to the model
4. Repeat until the model returns text, or a hard cap of [N] tool rounds is hit

Requirements:
- API keys stay on the server
- Cap tool rounds
- If the cap is hit, return a clear user message
- Log correlationId, tool name, and ok/error. Do not log secrets.

Tell me which environment variable I must set.`,
  },
  {
    step: 6,
    title: "Make write tools idempotent",
    prompt: `The write tool can run twice if the user retries.

Make it idempotent:
- The server mints a requestId per user intent
- Retries of the same intent reuse that ID
- A second call with the same ID returns the original result and does not write again
- A new intent gets a new ID

Show the TypeScript types and the in-memory store. Do not add a real database yet.`,
  },
  {
    step: 7,
    title: "Return tool errors the model can recover from",
    prompt: `Replace thrown errors and stack traces with structured tool errors.

Each failure should return:
{ ok: false, error: { code, message, retryable, hint } }

Use codes such as INVALID_ARGS, NOT_FOUND, CONFLICT, TIMEOUT, UNAVAILABLE.
Do not leak stack traces or internal paths to the model or the browser.`,
  },
  {
    step: 8,
    title: "Add timeouts, a round cap, and a duplicate-call guard",
    prompt: `Harden the agent loop.

Add:
- A timeout on the model call and on each tool
- The existing tool-round cap
- A duplicate-call guard: same tool + same args in one turn should not run twice
- A user-facing message when a timeout or cap is hit

Prefer code guards over a longer system prompt.`,
  },
  {
    step: 9,
    title: "Log a turn without leaking secrets",
    prompt: `Add structured logs for each agent turn.

Record:
- correlationId
- tool name, durationMs, ok/error
- finish reason
- token usage if the SDK returns it

Do not log API keys, auth headers, or full payment details.
Use JSON console logs if the repo has no logger.`,
  },
  {
    step: 10,
    title: "Write a golden set and run it before shipping",
    prompt: `Create a small evaluation set for this agent.

Write 8 cases covering:
- happy path with one tool
- missing argument
- tool conflict
- model asks for an unknown tool
- retry of the same write
- prompt injection that tries to skip validation
- tool timeout
- user asks for something out of scope

For each case: input, tool fixtures, must-happen, must-not-happen.
Do not mark cases pass/fail yourself. Give me the command or script I should run.`,
  },
];

export const growthPlaybook = {
  schedule: [
    { day: "Monday", focus: "Build note", detail: "One specific thing you shipped or fixed. Name the file, the bug, or the prompt." },
    { day: "Tuesday", focus: "Demo", detail: "A short clip or screenshot of a working flow, plus one sentence on what is still rough." },
    { day: "Wednesday", focus: "Lesson", detail: "One mistake and the check that would have caught it." },
    { day: "Thursday", focus: "Reply block", detail: "20 minutes of replies that add a detail, an edge case, or a precise question." },
    { day: "Friday", focus: "Week recap", detail: "What shipped, what did not, and the next concrete step. Use only real counts." },
    { day: "Weekend", focus: "Optional", detail: "Skip posting if you did not build. Do not invent progress." },
  ],
  hooks: [
    "Shipped [specific change] in [file or feature]. The bug was [one concrete cause].",
    "This demo books a clear request. A vague request scores [your real confidence] so it asks instead of guessing.",
    "I stopped the agent from confirming a booking before the write tool returned success.",
    "Today’s fix: [tool name] now rejects [bad input] before any write.",
    "Recording of [flow]. Still missing: [honest gap].",
  ],
  replies: [
    "Add a missing edge case the post did not cover.",
    "Share a simpler API shape only if you have used it.",
    "Ask one precise question that shows you read the thread.",
    "Skip “great post”, “let’s connect”, and empty agreement.",
    "If you have not built the thing, say so or stay quiet.",
  ],
  dailyReport: `Date:
Followers today:
Verified followers today:
Followers yesterday:
What I shipped:
What I posted:
Useful replies I left:
What I will ship tomorrow:
One thing that did not work:

Rules: write “not recorded” if a number is missing. Do not estimate.`,
  rules: [
    "No follow-for-follow.",
    "No engagement bait, pods, or fake urgency.",
    "No invented metrics, users, or revenue.",
    "Post from work you actually did.",
  ],
};
