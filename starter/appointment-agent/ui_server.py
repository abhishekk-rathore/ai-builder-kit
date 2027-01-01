#!/usr/bin/env python3
"""
Backend for the UI demo. It imports the SAME agent code used by the terminal
demo (../agent_demo.py) and exposes it over HTTP. The UI only displays what
this backend returns; nothing in the UI is pre-computed or faked.

  cd starter/appointment-agent
  python ui_server.py

  open http://127.0.0.1:8766/
"""
import os
import sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import agent_demo as ad  # noqa: E402  (the real agent)
from fastapi import FastAPI  # noqa: E402
from fastapi.responses import FileResponse, JSONResponse  # noqa: E402
from fastapi.staticfiles import StaticFiles  # noqa: E402
from pydantic import BaseModel  # noqa: E402

ad.CAL_PATH = os.path.join(HERE, "calendar_demo.json")
if not os.path.exists(ad.CAL_PATH):
    ad.save_calendar(ad.fresh_calendar())

app = FastAPI()
state = {"agent": ad.CallAgent()}


def calendar_view():
    cal = ad.load_calendar()
    days = []
    for day in ["2027-01-01", "2027-01-05"]:
        d = date.fromisoformat(day)
        booked = {b["time"]: b for b in cal["bookings"] if b["date"] == day}
        slots = []
        for t in ad.OPEN_TIMES:
            b = booked.get(t)
            slots.append({
                "time": t,
                "label": ad.fmt_time(t),
                "booked": bool(b),
                "id": b["id"] if b else None,
                "service": b["service"] if b else None,
                "new": bool(b) and b.get("caller") == "demo caller",
            })
        days.append({"date": day, "label": f"{d.strftime('%a')} {d.day} {d.strftime('%b')}", "slots": slots})
    return days


def slot_view(mem, ex):
    if mem["date"]:
        d = mem["date"]
        day = f"{d.strftime('%a')} {d.day} {d.strftime('%b')}"
    else:
        day = None
    return {
        "service": mem["service"],
        "date": day,
        "vague_date": ex["vague_date"],
        "time": ad.fmt_time(mem["time"]) if mem["time"] else None,
    }


@app.get("/")
def index():
    return FileResponse(os.path.join(HERE, "ui_index.html"))


@app.post("/api/reset")
def reset():
    ad.save_calendar(ad.fresh_calendar())
    state["agent"] = ad.CallAgent()
    return {"ok": True, "calendar": calendar_view(), "threshold": ad.CONF_THRESHOLD,
            "caller_lines": ad.CALLER_LINES, "today": ad.TODAY.isoformat()}


class Turn(BaseModel):
    text: str


@app.post("/api/turn")
def turn(t: Turn):
    tr = state["agent"].handle(t.text)
    tools = []
    for name, args, res in tr["tools"]:
        if name == "check_slots":
            if res.get("preferred"):
                summary = f'{ad.fmt_time(res["preferred"])} is ' + ("free" if res["preferred_free"] else "taken")
            else:
                summary = f'{len(res["free"])} free slots'
        else:
            summary = res["id"] if res.get("ok") else res.get("reason", "failed")
        tools.append({"name": name, "args": args, "summary": summary, "result": res})
    booking = tr.get("booking")
    return JSONResponse({
        "caller": t.text,
        "intent": "book_appointment",
        "confidence": tr["confidence"],
        "threshold": ad.CONF_THRESHOLD,
        "decision": tr["decision"],
        "missing": tr["missing"],
        "slots": slot_view(tr["memory"], tr["extract"]),
        "hedges": tr["extract"]["hedges"],
        "tools": tools,
        "booking": booking,
        "reply": tr["reply"],
        "calendar": calendar_view(),
    })


app.mount("/static", StaticFiles(directory=HERE), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8766, log_level="warning")
