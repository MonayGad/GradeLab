"""Nightly grading job, run by Hermes' scheduler (hermes cron).

Every paper dropped into submissions/inbox/ is graded by the Hermes agent (same skill,
same memory), a report is written to submissions/reports/<date>.md, and the graded
papers move to submissions/done/. The short summary printed at the end is what
Hermes delivers as the job's output.

A paper is a JSON file:  {"student": "Name", "exam": "demo" | "custom", "answers": {"q1": "B", ...}}

Run by hand:  .venv\\Scripts\\python -m tools.nightly_grading
"""
import asyncio
import json
import shutil
from datetime import datetime
from pathlib import Path

from backend.agents import hermes_agent
from backend.quiz import normalize_exam

ROOT = Path(__file__).resolve().parent.parent
INBOX, DONE, REPORTS = (ROOT / "submissions" / d for d in ("inbox", "done", "reports"))


def load_exam(name):
    if name == "custom":
        return normalize_exam(json.loads((ROOT / "data" / "custom_exam.json").read_text(encoding="utf-8")))
    return json.loads((ROOT / "tests" / "cases.json").read_text(encoding="utf-8"))["exam"]


async def main():
    for d in (INBOX, DONE, REPORTS):
        d.mkdir(parents=True, exist_ok=True)
    papers = sorted(INBOX.glob("*.json"))
    if not papers:
        print("Nightly grading: inbox is empty, nothing to grade.")
        return
    stamp = datetime.now().strftime("%Y-%m-%d")
    rows, flagged = [], []
    for path in papers:
        paper = json.loads(path.read_text(encoding="utf-8"))
        exam = load_exam(paper.get("exam", "demo"))
        try:
            r = await hermes_agent.grade(exam, paper.get("answers", {}), paper.get("student", path.stem))
        except Exception as e:  # keep going: one bad paper must not stop the night's batch
            rows.append(f"| {paper.get('student', path.stem)} | {exam['title']} | error | | {e} |")
            continue
        review = r["review_reason"] or ("needs review" if r["needs_human_review"] else "")
        rows.append(f"| {paper.get('student', path.stem)} | {exam['title']} | {r['total']:g}/{r['max']} | {r['latency_ms'] / 1000:.0f}s | {review} |")
        if r["needs_human_review"]:
            flagged.append(paper.get("student", path.stem))
        shutil.move(str(path), DONE / f"{stamp}_{path.name}")

    report = REPORTS / f"{stamp}.md"
    with report.open("a", encoding="utf-8") as f:
        f.write(f"\n## Nightly grading run, {datetime.now():%Y-%m-%d %H:%M}\n\n")
        f.write("| Student | Quiz | Score | Time | Review |\n|---|---|---|---|---|\n")
        f.write("\n".join(rows) + "\n")
    print(f"Nightly grading: {len(rows)} paper(s) graded by Hermes. Report: {report.relative_to(ROOT)}")
    if flagged:
        print("Needs the teacher's review: " + ", ".join(flagged))


asyncio.run(main())
