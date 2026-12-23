"""Grade the 8 test students with the LangGraph agent and compare with the expected grades.

Run from the GradeLab folder:
    .venv\\Scripts\\python -m tools.run_langgraph            all 8 students
    .venv\\Scripts\\python -m tools.run_langgraph injection  one student, with full details
"""
import asyncio
import json
import sys
from pathlib import Path

from backend.agents.langgraph_agent import GRAPH, grade

data = json.loads(Path("tests/cases.json").read_text(encoding="utf-8"))
exam, cases = data["exam"], data["cases"]


async def main(only=None):
    # save the graph picture (Mermaid text) for the report; paste it in https://mermaid.live to see it
    Path("docs").mkdir(exist_ok=True)
    Path("docs/langgraph_graph.mmd").write_text(GRAPH.get_graph().draw_mermaid(), encoding="utf-8")
    print(f"{'student':<16}{'expected':>9}{'got':>6}  {'ok':<4}{'time':>6}  per question            review")
    for c in cases:
        if only and c["id"] != only:
            continue
        r = await grade(exam, c["answers"], c["student"])
        exp = c["expected"]
        ok = r["status"] == exp["status"] and abs(r["total"] - exp["score"]) <= exp["tolerance"]
        per = " ".join(f"{q['score']:g}{'*' if q['method'] == 'llm' else ''}" for q in r["questions"]) or "-"
        print(f"{c['student']:<16}{exp['score']:>9}{r['total']:>6g}  {'✅' if ok else '❌':<4}{r['latency_ms'] / 1000:>5.1f}s  {per:<24}{r['review_reason'][:60]}")
        if only:
            print("\ntrace:", " -> ".join(r["trace"]))
            print(json.dumps(r, ensure_ascii=False, indent=2))
    print("\n* = read or graded by the LLM, other questions were graded by a rule")


asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else None))
