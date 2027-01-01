#!/usr/bin/env python3
"""
Nimbus Dental (demo) - appointment call agent.

A small, genuinely working agent loop:
  caller line -> extract intent + slots -> score confidence
  -> if a required slot is missing / confidence is low: ask ONE clarifying question
  -> otherwise: call tools (check_slots, book) against a local fake calendar
  -> confirm.

No LLM is used. Intent/slot extraction and confidence scoring are deterministic
rules in this file. The calendar is a local JSON file with fake data; it is not
a real business.

Usage:
  python agent_demo.py            # paced, for recording
  python agent_demo.py --fast     # no delays, for testing
"""
import json
import os
import re
import sys
import time
from datetime import date, timedelta

from rich.console import Console
from rich.text import Text

HERE = os.path.dirname(os.path.abspath(__file__))
CAL_PATH = os.path.join(HERE, "calendar_demo.json")
FAST = "--fast" in sys.argv
SPEED = float(os.environ.get("DEMO_SPEED", "1.0"))  # >1 = slower

TODAY = date(2026, 12, 31)  # Thursday; fixed so the demo is reproducible
CONF_THRESHOLD = 0.70

console = Console(highlight=False, soft_wrap=False, width=int(os.environ.get("DEMO_WIDTH", "76")), height=40)

# ---------------------------------------------------------------- calendar
OPEN_TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"]


def fresh_calendar():
    """Fake local calendar for a fictional demo clinic."""
    return {
        "business": "Nimbus Dental (demo - fictional, local data only)",
        "bookings": [
            {"id": "ND-1039", "date": "2027-01-01", "time": "10:00", "service": "checkup", "caller": "demo caller A"},
            {"id": "ND-1040", "date": "2027-01-01", "time": "15:00", "service": "filling", "caller": "demo caller B"},
            {"id": "ND-1041", "date": "2027-01-05", "time": "11:00", "service": "cleaning", "caller": "demo caller C"},
        ],
        "next_id": 1042,
    }


def load_calendar():
    with open(CAL_PATH) as f:
        return json.load(f)


def save_calendar(cal):
    with open(CAL_PATH, "w") as f:
        json.dump(cal, f, indent=2)


# ---------------------------------------------------------------- tools
def check_slots(day: str, service: str, preferred: str | None = None) -> dict:
    """Return free times on a day; if a preferred time is taken, suggest nearest free."""
    cal = load_calendar()
    d = date.fromisoformat(day)
    if d.weekday() == 6:
        return {"date": day, "free": [], "closed": True}
    taken = {b["time"] for b in cal["bookings"] if b["date"] == day}
    free = [t for t in OPEN_TIMES if t not in taken]
    result = {"date": day, "service": service, "free": free, "taken": sorted(taken)}
    if preferred:
        result["preferred"] = preferred
        result["preferred_free"] = preferred in free
        if preferred not in free and free:
            pm = _mins(preferred)
            result["nearest"] = min(free, key=lambda t: abs(_mins(t) - pm))
    return result


def book(day: str, time_: str, service: str) -> dict:
    cal = load_calendar()
    if any(b["date"] == day and b["time"] == time_ for b in cal["bookings"]):
        return {"ok": False, "reason": "slot already taken"}
    bid = f"ND-{cal['next_id']}"
    cal["next_id"] += 1
    cal["bookings"].append({"id": bid, "date": day, "time": time_, "service": service, "caller": "demo caller"})
    save_calendar(cal)
    return {"ok": True, "id": bid, "date": day, "time": time_, "service": service}


def _mins(t):
    h, m = map(int, t.split(":"))
    return h * 60 + m


# ---------------------------------------------------------------- understanding
SERVICES = {
    "cleaning": r"\bclean(ing)?\b",
    "checkup": r"\bcheck[\s-]?up\b",
    "filling": r"\bfilling\b",
    "whitening": r"\bwhitening\b",
}
WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
HEDGES = [r"\buh+\b", r"\bum+\b", r"\bmaybe\b", r"\bperhaps\b", r"\bnot sure\b", r"\b(the )?usual( one)?\b", r"\bsomething\b"]
VAGUE_DATE = [r"\bnext week\b", r"\bsometime\b", r"\bsomeday\b", r"\blater\b", r"\bsoon\b", r"\bone of these days\b"]
BOOK_CUES = [r"\bbook\b", r"\bappointment\b", r"\bschedule\b", r"\bi'?d like\b", r"\bi want\b", r"\bcan i (get|come)\b", r"\bslot\b"]


def extract(text: str) -> dict:
    t = text.lower().replace("…", " ")
    out = {"service": None, "date": None, "date_label": None, "vague_date": None,
           "time": None, "hedges": [], "book_cue": False}

    for name, pat in SERVICES.items():
        if re.search(pat, t):
            out["service"] = name
            break

    if re.search(r"\btomorrow\b", t):
        out["date"] = TODAY + timedelta(days=1)
        out["date_label"] = "tomorrow"
    elif re.search(r"\btoday\b", t):
        out["date"] = TODAY
        out["date_label"] = "today"
    else:
        for i, wd in enumerate(WEEKDAYS):
            if re.search(rf"\b{wd}\b", t):
                delta = (i - TODAY.weekday()) % 7
                if delta == 0:
                    delta = 7
                out["date"] = TODAY + timedelta(days=delta)
                out["date_label"] = wd.capitalize()
                break
    if out["date"] is None:
        for pat in VAGUE_DATE:
            m = re.search(pat, t)
            if m:
                out["vague_date"] = m.group(0)
                break

    m = re.search(r"\b(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)\b", t)
    if m:
        h = int(m.group(1)) % 12
        if m.group(3).startswith("p"):
            h += 12
        out["time"] = f"{h:02d}:{int(m.group(2) or 0):02d}"
    else:
        m = re.search(r"\bat (\d{1,2})(?::(\d{2}))?\b", t)
        if m:
            h = int(m.group(1))
            if h < 8:  # clinic hours: "at 4" means 4 PM
                h += 12
            out["time"] = f"{h:02d}:{int(m.group(2) or 0):02d}"

    out["hedges"] = [re.search(p, t).group(0) for p in HEDGES if re.search(p, t)]
    out["book_cue"] = any(re.search(p, t) for p in BOOK_CUES)
    return out


def score(slots: dict, in_booking_flow: bool) -> float:
    """Deterministic confidence that we know exactly what to book."""
    # Base: the caller is on an appointment line, so booking is the likely intent.
    s = 0.45
    if slots["book_cue"] or in_booking_flow:
        s += 0.10
    if slots["service"]:
        s += 0.22
    if slots["date"]:
        s += 0.17
    if slots["time"]:
        s += 0.05
    if slots["hedges"]:
        s -= 0.03 * min(len(slots["hedges"]), 3)
    if slots["vague_date"] and not slots["date"]:
        s -= 0.04
    return round(max(0.0, min(s, 0.99)), 2)


# ---------------------------------------------------------------- agent
class CallAgent:
    REQUIRED = ["service", "date"]  # time is optional: offer the nearest free slot

    def __init__(self):
        self.memory = {"service": None, "date": None, "date_label": None, "time": None}
        self.in_flow = False
        self.asked = False
        self.completed = False

    def handle(self, line: str) -> dict:
        ex = extract(line)
        # A finished booking closes the previous request. Memory only carries
        # over while we are waiting for the answer to a clarifying question.
        if self.completed and not self.asked:
            self.memory = {"service": None, "date": None, "date_label": None, "time": None}
            self.in_flow = False
            self.completed = False
        for k in ["service", "date", "date_label", "time"]:
            if ex[k]:
                self.memory[k] = ex[k]
        merged = dict(self.memory)
        merged["hedges"] = ex["hedges"]
        merged["vague_date"] = ex["vague_date"]
        merged["book_cue"] = ex["book_cue"]
        conf = score(merged, self.in_flow or self.asked)
        self.in_flow = True

        missing = [k for k in self.REQUIRED if not merged[k]]
        trace = {"extract": ex, "memory": dict(self.memory), "confidence": conf, "missing": missing, "tools": []}

        if missing or conf < CONF_THRESHOLD:
            trace["decision"] = "ask_clarifying_question"
            trace["reply"] = self.clarify(missing, ex)
            self.asked = True
            return trace

        trace["decision"] = "book"
        day = merged["date"].isoformat()
        res = check_slots(day, merged["service"], merged["time"])
        trace["tools"].append(("check_slots", f"{day}, {merged['service']}"
                               + (f", {merged['time']}" if merged["time"] else ""), res))
        if res.get("closed") or not res["free"]:
            trace["reply"] = "Sorry, we're fully booked that day. Want me to check another day?"
            return trace

        if merged["time"] and not res["preferred_free"]:
            # requested time is taken: ask, never silently move the caller
            alt = res.get("nearest")
            trace["decision"] = "ask_clarifying_question"
            trace["reply"] = (f"{fmt_time(merged['time'])} is taken that day. "
                              + (f"The nearest free slot is {fmt_time(alt)}. Should I book that instead?" if alt else "Want another day?"))
            self.asked = True
            return trace
        chosen = merged["time"] if merged["time"] else res["free"][0]
        b = book(day, chosen, merged["service"])
        trace["tools"].append(("book", f"{day}, {chosen}, {merged['service']}", b))
        trace["booking"] = b
        when = f'{merged["date"].strftime("%A")} {merged["date"].day} {merged["date"].strftime("%b")}'
        if merged["time"]:
            trace["reply"] = f"Booked: {merged['service']}, {merged['date'].strftime('%a')} {merged['date'].day} {merged['date'].strftime('%b')}, {fmt_time(chosen)}. ID {b['id']}."
        else:
            trace["reply"] = (f"Done. {merged['service'].capitalize()} {merged['date'].strftime('%a')} {merged['date'].day} {merged['date'].strftime('%b')}, "
                              f"{fmt_time(chosen)} (first free). ID {b['id']}.")
        self.asked = False
        self.completed = True
        return trace

    def clarify(self, missing, ex) -> str:
        wants_day = "date" in missing
        wants_service = "service" in missing
        if wants_day and wants_service:
            span = "next week" if ex["vague_date"] == "next week" else "that"
            return f"Sure. Which day {span}, and which service?" if span == "next week" \
                else "Sure. Which day, and which service?"
        if wants_day:
            return "Sure. Which day would you like to come in?"
        if wants_service:
            return "Sure. Which service would you like to book?"
        return "Sorry, I didn't quite catch that. Could you say the day and the service again?"


def fmt_time(t):
    h, m = map(int, t.split(":"))
    suf = "AM" if h < 12 else "PM"
    h12 = h % 12 or 12
    return f"{h12}:{m:02d} {suf}"


# ---------------------------------------------------------------- presentation
CALLER_LINES = [
    "Hi, I'd like a cleaning tomorrow at 4 pm.",
    "Uh, maybe next week... the usual one?",
    "Tuesday, the checkup.",
]

C_CALLER = "#f5c26b"
C_AGENT = "#5ee0c0"
C_DIM = "#6b7280"
C_TOOL = "#8ab4f8"
C_OK = "#7ee787"
C_WARN = "#ff9b6b"
C_HEAD = "#e6e6e6"


def pause(sec):
    if not FAST:
        time.sleep(sec * SPEED)


def type_out(prefix: Text, text: str, style: str, cps=38):
    console.print(prefix, end="")
    for ch in text:
        console.print(Text(ch, style=style), end="")
        if not FAST:
            time.sleep((1.0 / cps) * SPEED)
    console.print()


def label(name, color):
    t = Text()
    t.append(f"  {name:<6}", style=f"bold {color}")
    t.append("  ", style="")
    return t


def dim_line(text, style=C_DIM, delay=0.45):
    console.print(Text("          " + text, style=style))
    pause(delay)


def show_trace(tr):
    pause(0.35)
    conf = tr["confidence"]
    low = tr["decision"] == "ask_clarifying_question"
    line = Text("          ")
    line.append("intent: ", style=C_DIM)
    line.append("book_appointment", style="#9aa3b2")
    console.print(line)
    pause(0.35)
    line = Text("          ")
    line.append("confidence: ", style=C_DIM)
    line.append(f"{conf:.2f}", style=f"bold {C_WARN if low else C_OK}")
    if low:
        line.append("  ->  ask_clarifying_question", style=f"bold {C_WARN}")
    else:
        line.append("  ->  book", style=f"bold {C_OK}")
    console.print(line)
    pause(0.5)

    mem = tr["memory"]
    ex = tr["extract"]
    parts = []
    parts.append(f"service={mem['service'] or '?'}")
    if mem["date"]:
        parts.append(f"date={mem['date'].strftime('%a')} {mem['date'].day} {mem['date'].strftime('%b')}")
    elif ex["vague_date"]:
        parts.append(f"date=? ('next week' is vague)")
    else:
        parts.append("date=?")
    parts.append(f"time={fmt_time(mem['time']) if mem['time'] else 'not given'}")
    dim_line("slots: " + "  ".join(parts))
    if ex["hedges"]:
        dim_line("heard uncertainty: " + ", ".join(f'"{h}"' for h in ex["hedges"]))
    if low:
        miss = ", ".join("day" if m == "date" else m for m in tr["missing"])
        dim_line(f"missing: {miss}   (threshold {CONF_THRESHOLD:.2f})   not guessing", style=C_WARN, delay=0.6)
    for name, args, res in tr["tools"]:
        if name == "check_slots":
            if res.get("preferred"):
                status = f'{fmt_time(res["preferred"])} is ' + ("free" if res["preferred_free"] else "taken")
            else:
                status = f'{len(res["free"])} free slots'
            dim_line(f"tool: check_slots({args})", style=C_TOOL, delay=0.35)
            dim_line(f"      ->  {status}", style=C_TOOL, delay=0.55)
        else:
            dim_line(f"tool: book({args})  ->  {res['id']}", style=C_TOOL, delay=0.6)


def main():
    # reset the fake calendar so every run is identical
    save_calendar(fresh_calendar())

    console.print()
    head = Text("  ")
    head.append("● ", style="#ff5f57")
    head.append("● ", style="#febc2e")
    head.append("● ", style="#28c840")
    head.append("  Nimbus Dental ", style=f"bold {C_HEAD}")
    head.append("· call agent demo", style=C_DIM)
    console.print(head)
    console.print(Text("    local fake calendar · rule-based slot extraction, no LLM", style=C_DIM))
    console.print(Text("  " + "─" * 66, style="#2d333b"))
    pause(0.8)
    console.print(Text("  ☎  incoming call · connected", style="#9aa3b2"))
    pause(0.9)

    agent = CallAgent()
    for i, line in enumerate(CALLER_LINES):
        console.print()
        type_out(label("Caller", C_CALLER), line, C_CALLER)
        tr = agent.handle(line)
        show_trace(tr)
        pause(0.3)
        type_out(label("Agent", C_AGENT), tr["reply"], "#d7fff4", cps=42)
        if tr.get("booking", {}).get("ok"):
            b = tr["booking"]
            console.print(Text(f"          ✓ confirmed  {b['id']}   saved to demo calendar", style=C_OK))
        pause(1.3 if i < len(CALLER_LINES) - 1 else 0.8)

    console.print()
    console.print(Text("  ☎  call ended", style="#9aa3b2"))
    pause(3.0)


if __name__ == "__main__":
    main()
