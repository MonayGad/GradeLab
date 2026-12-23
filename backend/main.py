"""GradeLab backend: serves the UI and routes grading requests to the three agents."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.agents import hermes_agent, langgraph_agent
from backend.llm import API_KEY, LLMError
from backend.quiz import generate_exam, normalize_exam

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / ".env")

STATIC = Path(__file__).resolve().parent / "static"
CASES_FILE = ROOT / "tests" / "cases.json"
CUSTOM_EXAM_FILE = ROOT / "data" / "custom_exam.json"
RESULTS_FILE = ROOT / "results" / "benchmark.json"
PROGRESS_FILE = ROOT / "results" / "benchmark_progress.json"
_benchmark = None   # the running benchmark process, if any
N8N_URL = os.getenv("N8N_WEBHOOK_URL", "http://localhost:5678/webhook/grade")
MODEL = os.getenv("LLM_MODEL", "step-3.7-flash")

app = FastAPI(title="GradeLab")
app.mount("/static", StaticFiles(directory=STATIC), name="static")


@app.middleware("http")
async def no_cache(request, call_next):
    # the UI changes often while we build it: always serve the latest files
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/")
def index():
    return FileResponse(STATIC / "index.html")


@app.get("/api/cases")
def cases():
    return json.loads(CASES_FILE.read_text(encoding="utf-8"))


@app.get("/api/exams/custom")
def load_custom_exam():
    if not CUSTOM_EXAM_FILE.exists():
        raise HTTPException(404, "no custom quiz saved yet")
    return json.loads(CUSTOM_EXAM_FILE.read_text(encoding="utf-8"))


@app.post("/api/exams/custom")
def save_custom_exam(exam: dict = Body(...)):
    clean = normalize_exam(exam)
    CUSTOM_EXAM_FILE.parent.mkdir(exist_ok=True)
    CUSTOM_EXAM_FILE.write_text(json.dumps(clean, ensure_ascii=False, indent=2), encoding="utf-8")
    return clean


@app.post("/api/exams/generate")
async def generate_custom_exam(req: dict = Body(...)):
    try:
        return await generate_exam(req)
    except LLMError as e:
        raise HTTPException(502, f"The AI could not write the quiz: {e}")


@app.get("/api/health")
async def health():
    status = {"langgraph": "online" if API_KEY else "offline", "n8n": "offline",
              "hermes": "online" if shutil.which(hermes_agent.HERMES) and API_KEY else "offline",
              "model": MODEL.split("/")[-1].replace(":free", "")}
    base = N8N_URL.split("/webhook")[0]
    try:
        async with httpx.AsyncClient(timeout=2) as client:
            r = await client.get(f"{base}/healthz")
            status["n8n"] = "online" if r.status_code == 200 else "offline"
    except httpx.HTTPError:
        pass
    return status


async def grade_with_n8n(exam, answers, student):
    """Version 2: hand the paper to the n8n workflow's webhook and return what it answers."""
    try:
        async with httpx.AsyncClient(timeout=180) as client:
            r = await client.post(N8N_URL, json={"exam": exam, "answers": answers, "student": student})
    except httpx.HTTPError as e:
        raise HTTPException(503, f"n8n is not reachable at {N8N_URL}: {type(e).__name__}")
    if r.status_code == 404:
        raise HTTPException(503, "n8n workflow is not published yet (webhook /grade not found)")
    if r.status_code != 200:
        raise HTTPException(502, f"n8n workflow failed ({r.status_code}): {r.text[:300]}")
    result = r.json()
    result.update(tool="n8n", model=MODEL.split("/")[-1].replace(":free", ""))
    return result


@app.post("/api/grade/{tool}")
async def grade(tool: str, req: dict = Body(...)):
    exam = normalize_exam(req.get("exam") or {})
    answers = req.get("answers") or {}
    try:
        if tool == "langgraph":
            return await langgraph_agent.grade(exam, answers, req.get("student", ""))
        if tool == "n8n":
            return await grade_with_n8n(exam, answers, req.get("student", ""))
        if tool == "hermes":
            return await hermes_agent.grade(exam, answers, req.get("student", ""))
    except LLMError as e:
        raise HTTPException(502, f"The model did not answer: {e}")
    raise HTTPException(404, f"Unknown grader: {tool}")


@app.get("/api/benchmark")
def benchmark():
    if not RESULTS_FILE.exists():
        raise HTTPException(404, "no benchmark results yet")
    return json.loads(RESULTS_FILE.read_text(encoding="utf-8"))


@app.post("/api/benchmark/run")
def run_benchmark():
    """Start tools/run_benchmark.py in the background (about 35 minutes)."""
    global _benchmark
    if _benchmark is None or _benchmark.poll() is not None:
        PROGRESS_FILE.parent.mkdir(exist_ok=True)
        PROGRESS_FILE.write_text('{"progress": 0, "done": false}', encoding="utf-8")
        _benchmark = subprocess.Popen([sys.executable, "-m", "tools.run_benchmark"], cwd=ROOT)
    return {"started": True}


@app.get("/api/benchmark/status")
def benchmark_status():
    status = json.loads(PROGRESS_FILE.read_text(encoding="utf-8")) if PROGRESS_FILE.exists() else {"progress": 0, "done": True}
    if not status["done"] and (_benchmark is None or _benchmark.poll() is not None):
        status.update(done=True, error=status.get("error", "The benchmark stopped before it finished"))
    return status
