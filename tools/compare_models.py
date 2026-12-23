"""Give the same small grading task to every free model and compare them.

The model is the GRADER here, not the student: it receives a question,
a student answer and the max score, and must return the grade as JSON.
We already know the right grade (4/4), so we can judge each model on:
  1. Is the score correct?      (expected 4)
  2. Is the reply clean JSON?   (the app reads the grade from JSON)
  3. How fast did it reply?

Run from the GradeLab folder:
    .venv\\Scripts\\python tools\\compare_models.py
"""
import concurrent.futures
import json
import os
import time

import httpx
from dotenv import load_dotenv

load_dotenv(".env")
base = os.environ["LLM_BASE_URL"]
key = os.environ["LLM_API_KEY"]

EXPECTED_SCORE = 4
TASK = (
    'Grade this answer. Question: "What is overfitting?" (max 4). '
    'Answer: "The model memorizes training data and fails on new data." '
    'Return ONLY JSON: {"score": number, "comment": string}'
)

# 1. Ask OpenRouter for the list of all models (no key needed) and keep the free ones
all_models = httpx.get(f"{base}/models", timeout=30).json()["data"]
free_models = [m["id"] for m in all_models if m["id"].endswith(":free")]
print(f"{len(free_models)} free models found\n")


def test(model):
    """Send the grading task to one model and judge its reply."""
    start = time.time()
    try:
        r = httpx.post(
            f"{base}/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={"model": model, "temperature": 0, "messages": [{"role": "user", "content": TASK}]},
            timeout=90,
        )
    except httpx.HTTPError as e:
        return {"model": model, "status": "ERR", "seconds": time.time() - start, "note": type(e).__name__}
    seconds = time.time() - start
    if r.status_code != 200:
        return {"model": model, "status": r.status_code, "seconds": seconds, "note": "no answer"}

    reply = (r.json()["choices"][0]["message"]["content"] or "").strip()
    try:
        grade = json.loads(reply)           # clean JSON?
        clean = True
    except json.JSONDecodeError:
        grade, clean = {}, False
    score = grade.get("score")
    return {
        "model": model, "status": 200, "seconds": seconds,
        "score": score, "correct": score == EXPECTED_SCORE, "clean_json": clean,
        "note": reply.replace("\n", " ")[:70],
    }


# 2. Test all models at the same time (8 in parallel)
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    results = list(pool.map(test, free_models))

# 3. Print a table: models that passed all three checks first, then by speed
results.sort(key=lambda x: (not (x.get("correct") and x.get("clean_json")), x["status"] != 200, x["seconds"]))
print(f"{'model':<52}{'status':<8}{'time':<8}{'score':<7}{'correct':<9}{'json':<6}")
for x in results:
    ok = lambda v: "yes" if v else ("no" if v is False else "-")
    print(f"{x['model']:<52}{str(x['status']):<8}{x['seconds']:<8.1f}{str(x.get('score', '-')):<7}{ok(x.get('correct')):<9}{ok(x.get('clean_json')):<6}")

best = [x for x in results if x.get("correct") and x.get("clean_json")]
if best:
    print(f"\nBest choice: {best[0]['model']}  ({best[0]['seconds']:.1f}s, correct score, clean JSON)")
