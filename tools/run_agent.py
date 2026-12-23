"""Grade the 8 test students with any of the three agents, through the website's API.

The website must be running (localhost:8000). Run from the GradeLab folder:
    .venv\\Scripts\\python -m tools.run_agent n8n
    .venv\\Scripts\\python -m tools.run_agent langgraph
    .venv\\Scripts\\python -m tools.run_agent n8n injection      one student, with full details
"""
import json
import sys
import time
from pathlib import Path

import httpx

API = "http://127.0.0.1:8000/api/grade/"
data = json.loads(Path("tests/cases.json").read_text(encoding="utf-8"))
exam, cases = data["exam"], data["cases"]


def main(tool, only=None):
    print(f"Agent: {tool}\n")
    print(f"{'student':<16}{'expected':>9}{'got':>6}  {'ok':<4}{'time':>6}  per question            review")
    passed = 0
    for c in cases:
        if only and c["id"] != only:
            continue
        start = time.time()
        r = httpx.post(API + tool, json={"exam": exam, "answers": c["answers"], "student": c["student"]}, timeout=300)
        if r.status_code != 200:
            print(f"{c['student']:<16} ERROR {r.status_code}: {r.text[:120]}")
            continue
        res, exp = r.json(), c["expected"]
        ok = res["status"] == exp["status"] and abs(res["total"] - exp["score"]) <= exp["tolerance"]
        passed += ok
        per = " ".join(f"{q['score']:g}{'*' if q['method'] == 'llm' else ''}" for q in res["questions"]) or "-"
        print(f"{c['student']:<16}{exp['score']:>9}{res['total']:>6g}  {'✅' if ok else '❌':<4}{time.time() - start:>5.1f}s  {per:<24}{res.get('review_reason', '')[:60]}")
        if only:
            print("\ntrace:", " -> ".join(res.get("trace", [])))
            print(json.dumps(res, ensure_ascii=False, indent=2))
    if not only:
        print(f"\n{passed}/{len(cases)} within tolerance    (* = read or graded by the LLM)")


main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
