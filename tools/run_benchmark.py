"""Benchmark: every test student, through every agent, three times.

The website must be running (localhost:8000). Run from the GradeLab folder:
    .venv\\Scripts\\python -m tools.run_benchmark

It takes about 35 minutes: Groq's free tier allows 8,000 tokens per minute, so the runs are
paced to keep waiting for the limit out of the measured times. Progress is saved after every
paper, so an interrupted run continues where it stopped. results/benchmark.json is replaced
only when the whole benchmark is finished.
"""
import json
import os
import time
from datetime import datetime
from pathlib import Path

import httpx

API = os.getenv("GRADELAB_URL", "http://127.0.0.1:8000") + "/api/grade/"
TOOLS = ("langgraph", "n8n", "hermes")
RUNS = 3
ROUND_SECONDS = 85          # one student through all three agents uses about 10,000 tokens
RESULTS = Path("results")
PARTIAL, PROGRESS, FINAL = (RESULTS / n for n in ("benchmark_partial.json", "benchmark_progress.json", "benchmark.json"))


def grade(tool, exam, case):
    """Grade one paper; a failed call is retried after a minute and never counted as a grade."""
    for attempt in range(4):
        start = time.perf_counter()
        try:
            r = httpx.post(API + tool, json={"exam": exam, "answers": case["answers"], "student": case["student"]}, timeout=400)
            if r.status_code == 200:
                res = r.json()
                qs = res.get("questions", [])
                return {
                    "status": res["status"], "total": res["total"],
                    "essay": sum(q["score"] for q in qs if q["type"] == "essay"),
                    "objective": sum(q["score"] for q in qs if q["type"] != "essay"),
                    "latency_ms": round((time.perf_counter() - start) * 1000),
                    "valid_json": "not valid JSON" not in res.get("review_reason", ""),
                    "flagged": res.get("needs_human_review", False), "failed_calls": attempt,
                }
            error = f"{r.status_code}: {r.text[:200]}"
        except httpx.HTTPError as e:
            error = f"{type(e).__name__}: {e}"
        print(f"  {tool} failed ({error}), waiting 60s", flush=True)
        time.sleep(60)
    raise SystemExit(f"{tool} keeps failing on {case['id']}: {error}")


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")


def main():
    RESULTS.mkdir(exist_ok=True)
    data = json.loads(Path("tests/cases.json").read_text(encoding="utf-8"))
    exam, cases = data["exam"], data["cases"]
    runs = json.loads(PARTIAL.read_text(encoding="utf-8")) if PARTIAL.exists() else {}
    total = len(cases) * len(TOOLS) * RUNS
    try:
        for k in range(RUNS):
            for case in cases:
                start = time.time()
                worked = False
                for tool in TOOLS:
                    done = runs.setdefault(case["id"], {}).setdefault(tool, [])
                    if len(done) > k:
                        continue
                    done.append(grade(tool, exam, case))
                    worked = True
                    save(PARTIAL, runs)
                    n = sum(len(v) for c in runs.values() for v in c.values())
                    save(PROGRESS, {"progress": 100 * n / total, "done": False})
                    print(f"[{n}/{total}] run {k + 1} {case['id']:<13} {tool:<10} {done[-1]['total']:g} ({done[-1]['latency_ms'] / 1000:.1f}s)", flush=True)
                if worked and n < total:
                    time.sleep(max(0, ROUND_SECONDS - (time.time() - start)))
    except SystemExit as e:
        save(PROGRESS, {"progress": 0, "done": True, "error": str(e)})
        raise
    save(FINAL, {"generated_at": datetime.now().astimezone().isoformat(timespec="seconds"), "runs_per_case": RUNS, "runs": runs})
    PARTIAL.unlink()
    save(PROGRESS, {"progress": 100, "done": True})
    print("Saved", FINAL)


if __name__ == "__main__":
    main()
