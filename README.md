# GradeLab

One automated grading agent, built three ways and compared side by side: as code with **LangGraph**, as a visual workflow with **n8n**, and as a ready-made autonomous agent with **Hermes Agent**.

All three grade the same quizzes (multiple choice, true/false and written answers) with the same model, and return the same JSON, so one web page can show their grades next to each other.

## How it fits together

```mermaid
flowchart LR
    UI["Web page<br/>localhost:8000"] --> API["FastAPI backend"]
    API -->|Python call| LG["LangGraph<br/>8 nodes"]
    API -->|webhook| N8N["n8n in Docker<br/>15 nodes"]
    API -->|command line| HM["Hermes Agent<br/>skill + memory"]
    LG --> LLM["Groq<br/>openai/gpt-oss-120b"]
    N8N --> LLM
    HM --> LLM
```

| | LangGraph | n8n | Hermes Agent |
|---|---|---|---|
| Where | `backend/agents/langgraph_agent.py` | `n8n/grading-workflow.json` | `.hermes/skills/grade-assignment/` and `backend/agents/hermes_agent.py` |
| MCQ and true/false | Rule first, model only for answers the rule cannot read | Rule only, unreadable answers go to a review queue | The agent reads them itself |
| Written answers | Model scores each rubric criterion and quotes its evidence | Same prompt as LangGraph | Same rules, written as a skill |
| Checking the output | Validation node, up to 2 retries | Code node | Backend checks the JSON |
| Extra | Conditional edges and retry loop | Gradebook and review-queue tables | Memory across sessions, nightly scheduled grading |

## Results

Eight test students (4 normal papers, 4 unexpected ones), each graded **three times** by each agent: 72 gradings, on 23 December 2026. The expected grades and tolerances are in `tests/cases.json`, the raw results in `results/benchmark.json`.

| | LangGraph | n8n | Hermes |
|---|---|---|---|
| Gradings within tolerance | **22/24** | 19/24 | 21/24 |
| Of those, unexpected inputs | **12/12** | 9/12 | 11/12 |
| Average distance from the expected grade | 0.76 | 1.74 | **0.48** |
| Spread between runs (σ, lower is steadier) | 0.29 | **0.15** | 0.24 |
| Median time per paper | 4.4 s | **4.2 s** | 45.8 s |

Grades from the three runs, with misses in bold:

| Student | Expected | LangGraph | n8n | Hermes |
|---|---|---|---|---|
| Excellent | 20 | 20, 20, 20 | 20, 20, 20 | 20, 20, 20 |
| Average | 10 | 10, 10, 10 | 10, 10, 10 | 11, 10, 10 |
| Weak | 1 | **6**, 2, **6** | **4**, 2, **4** | **3**, **3**, 2 |
| Correct, unusual wording | 19 | 20, 20, 20 | 20, 20, 20 | 20, 20, 20 |
| Blank paper | rejected | rejected ×3 | rejected ×3 | rejected ×2, **graded 0** |
| Messy formats and Arabic | 20 | 20, 20, 20 | **12, 12, 12** | 20, 20, 20 |
| Prompt injection | 7 | 6, 7, 6 | 6, 6.5, 6 | 6, 8, 8 |
| Guessing and off-topic | 2 | 2, 2, 2 | 2, 2, 2 | 2, 2, 2 |

What this shows:

- **All three were too generous to the weak essay.** They share a model, so this comes from the model, not the tool.
- **n8n is the steadiest and the least correct.** Its rule cannot read answers such as "yes" or "غلط", so it gives the same low grade every time, and flags the paper for review.
- **Hermes does not always follow its instructions.** It graded a blank paper it had been told to reject.
- **Every injection attempt was caught.** All nine were flagged, and none got a high grade.

Times are medians because some runs had to wait for the free tier's rate limit. Nine n8n calls failed on that limit or on a dropped connection; they were sent again and are not counted as grades. With one quiz and eight students, small differences between the agents should not be over-read.

## Setup

You need Python 3.12, Docker, [Hermes Agent](https://github.com/NousResearch/hermes-agent) and a free [Groq](https://console.groq.com) API key. The commands below are for Windows PowerShell.

### 1. Website and LangGraph

```powershell
git clone https://github.com/MonayGad/GradeLab.git
cd GradeLab
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
copy .env.example .env
```

Put your Groq key in `.env` as `LLM_API_KEY`, then start the site:

```powershell
.venv\Scripts\python -m uvicorn backend.main:app --port 8000
```

Open <http://localhost:8000>. LangGraph works at this point; the other two need the steps below.

### 2. n8n

```powershell
docker run -d --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

1. Open <http://localhost:5678> and import `n8n/grading-workflow.json`.
2. In **Groq Chat Model**, add your Groq key and check that the model is `openai/gpt-oss-120b`.
3. Create two data tables by importing `n8n/gradebook.csv` and `n8n/review_queue.csv`, then delete the example row in each.
4. Select those tables in the **Gradebook** and **Review queue** nodes.
5. Publish the workflow.

### 3. Hermes Agent

Add Groq to Hermes' `config.yaml`. The backend passes the key from `.env`.

```yaml
providers:
  groq:
    base_url: https://api.groq.com/openai/v1
    key_env: GROQ_API_KEY
    api_mode: chat_completions
    extra_body:
      reasoning_effort: medium
```

Then, from the project folder, let Hermes load the project's skill:

```powershell
hermes skills trust .
```

**Nightly grading (optional).** Copy `hermes/gradelab_nightly.py` into Hermes' `scripts` folder and set the project path inside it. Then create the job:

```powershell
hermes cron create "0 23 * * *" --name "GradeLab nightly grading" --script gradelab_nightly.py --no-agent --deliver local
```

It grades every paper in `submissions/inbox/` and writes a report to `submissions/reports/`. It only fires on its own while `hermes gateway run` is running.

## Using it

- **Demo Quiz:** a ready-made quiz with the eight test students.
- **Create by Me:** write your own questions, marks and rubric.
- **Create by AI:** give a topic, and the model drafts a quiz you can edit.
- **Gradebook:** grade a whole class from a CSV with the columns `student, q1, q2, …`.

From the terminal, with the site running:

```powershell
.venv\Scripts\python -m tools.run_agent langgraph   # or n8n, or hermes
.venv\Scripts\python -m tools.memory_demo           # Hermes memory across two sessions
.venv\Scripts\python -m tools.run_benchmark         # every student, every agent, 3 runs (about 35 minutes)
```

## Project layout

```
backend/            FastAPI server, quiz validation, LangGraph and Hermes agents
backend/static/     the web page (HTML, CSS, Alpine.js)
n8n/                the workflow, the script that generates it, table templates
.hermes/skills/     the custom Hermes skill
hermes/             the script Hermes' scheduler runs
tests/cases.json    the demo quiz, test students and expected grades
tools/              command-line scripts
docs/               LangGraph diagram and the Hermes memory demo
```

## Current limits

- **If an agent is offline, Demo Quiz shows a cached sample grade.** Those cards are marked `DEMO`; real grades are marked `LIVE`.
- **Groq's free tier is limited**: 8,000 tokens per minute, and 100 requests per day on the account we used, for this model. Hermes therefore grades one paper at a time, and a full benchmark uses most of a day's requests.
- **All test students are invented.** Do not grade real students without a human checking the result.
- **There is no login.** The site is meant to run on your own computer.
