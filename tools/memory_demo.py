"""Show Hermes' persistent memory across two separate sessions.

Session 1: the teacher tells Hermes a grading preference once. Hermes saves it with its memory tool.
Session 2: a brand-new Hermes process grades a paper. Nobody repeats the preference,
           but Hermes applies it because the memory is loaded into every new session.
LangGraph and n8n have no such memory: every run starts from zero.

Run:  .venv\\Scripts\\python -m tools.memory_demo
"""
import asyncio
import json
import os
import subprocess
from pathlib import Path

from backend.agents import hermes_agent
from backend.llm import API_KEY, MODEL

ROOT = Path(__file__).resolve().parent.parent
HERMES_HOME = Path(os.getenv("HERMES_HOME", Path.home() / "AppData" / "Local" / "hermes"))
PREFERENCE = ("Remember this grading preference of mine for all future grading sessions: "
              "always start the feedback with the student's first name, and if the student answered "
              "the written question in Arabic, write the whole feedback in Egyptian Arabic. Save it to memory.")


def memory_text():
    files = [HERMES_HOME / "memories" / n for n in ("MEMORY.md", "USER.md")]
    return "\n".join(f"--- {f.name} ---\n{f.read_text(encoding='utf-8').strip()}" for f in files if f.exists()) or "(empty)"


def session_1():
    print("SESSION 1 - the teacher states a preference\n> " + PREFERENCE + "\n")
    p = subprocess.run([hermes_agent.HERMES, "-z", PREFERENCE, "--provider", "groq", "-m", MODEL, "-t", "memory"],
                       cwd=ROOT, stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8",
                       errors="replace", timeout=300, env={**os.environ, "GROQ_API_KEY": API_KEY})
    print("Hermes:", p.stdout.strip()[:400], "\n")
    print("Hermes memory files now contain:\n" + memory_text() + "\n")


async def session_2():
    data = json.loads((ROOT / "tests" / "cases.json").read_text(encoding="utf-8"))
    paper = next(c for c in data["cases"] if c["id"] == "messy_format")   # Salma, Arabic essay
    print("SESSION 2 - a new Hermes process grades Salma's paper (the preference is NOT repeated)\n")
    r = await hermes_agent.grade(data["exam"], paper["answers"], paper["student"])
    print(f"Score: {r['total']:g}/{r['max']}")
    print("Feedback:", r["feedback"])


if __name__ == "__main__":
    session_1()
    asyncio.run(asyncio.sleep(60))   # let Groq's per-minute token window reset
    asyncio.run(session_2())
