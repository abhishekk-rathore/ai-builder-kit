# Nimbus Dental appointment agent (demo)

This folder is a **demo**, not a production clinic system.

- The agent is **rule-based**. It extracts service, day, and time with regular expressions and scores confidence with fixed rules.
- There is **no LLM**.
- The calendar is a **local JSON file with fake bookings**. It is not connected to a real clinic.
- The clinic name “Nimbus Dental” is fictional.

A clear request such as “I'd like a cleaning tomorrow at 4 pm” can be booked. A vague request such as “Uh, maybe next week... the usual one?” scores **0.32**, which is under the **0.70** confidence bar, so the agent asks **one follow-up** instead of guessing. After the caller answers, it can book.

## Files

| File | Role |
| --- | --- |
| `agent_demo.py` | Terminal demo of the agent loop |
| `calendar_demo.json` | Fake local calendar |
| `ui_index.html` | FastAPI web UI |
| `ui_server.py` | HTTP server that runs the same agent |
| `requirements.txt` | Python packages |

## Run the terminal demo

```bash
cd starter/appointment-agent
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python agent_demo.py
```

Use `python agent_demo.py --fast` to skip the typing delays.

The script resets `calendar_demo.json` to the fake seed data at the start of each run.

## Run the web UI

```bash
cd starter/appointment-agent
source .venv/bin/activate
python ui_server.py
```

Open [http://127.0.0.1:8766/](http://127.0.0.1:8766/). The page calls `/api/reset` and `/api/turn`. The UI only displays what the agent returns.

## What this demo does not do

- It does not call a speech, telephony, or language-model API.
- It does not store real patient data.
- It does not reschedule or cancel. Those flows are covered by the prompts on the toolkit site.
- It is not safe to point at a real calendar without rewriting the tools, adding auth, and replacing the fake data.
