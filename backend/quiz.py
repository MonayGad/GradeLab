"""Quizzes: check that a quiz is well formed, and ask the LLM to write one.

A quiz ("exam") looks like tests/cases.json -> "exam":
    {title, total, questions: [
        {id, type: "mcq", points, text, options: {A: .., B: ..}, correct: "B"},
        {id, type: "tf",  points, text, correct: true},
        {id, type: "essay", points, text, rubric: [{id, name, max, guide}], model_answer},
    ]}
"""
from fastapi import HTTPException

from backend.llm import chat_json

TYPE_ALIASES = {"mcq": "mcq", "multiple_choice": "mcq", "tf": "tf", "true_false": "tf", "truefalse": "tf",
                "essay": "essay", "written": "essay", "open": "essay"}


def _bool(value):
    if isinstance(value, bool):
        return value
    return str(value).strip().lower() in ("true", "t", "yes", "1", "صح")


def normalize_exam(raw):
    """Return a clean copy of a quiz, or raise HTTP 400 explaining what is wrong."""
    if not isinstance(raw, dict):
        raise HTTPException(400, "Quiz must be a JSON object")
    questions = []
    for n, q in enumerate(raw.get("questions") or [], start=1):
        where = f"Question {n}"
        qtype = TYPE_ALIASES.get(str(q.get("type", "")).lower())
        text = str(q.get("text", "")).strip()
        if not qtype:
            raise HTTPException(400, f"{where}: type must be mcq, tf or written")
        if not text:
            raise HTTPException(400, f"{where}: the question text is empty")
        clean = {"id": f"q{n}", "type": qtype, "text": text}

        if qtype == "mcq":
            options = {str(k).strip().upper(): str(v).strip() for k, v in (q.get("options") or {}).items() if str(v).strip()}
            correct = str(q.get("correct", "")).strip().upper()
            if len(options) < 2:
                raise HTTPException(400, f"{where}: an MCQ needs at least 2 options")
            if correct not in options:
                raise HTTPException(400, f"{where}: the correct answer must be one of {', '.join(options)}")
            clean.update(options=options, correct=correct, points=max(1, int(q.get("points") or 1)))

        elif qtype == "tf":
            clean.update(correct=_bool(q.get("correct")), points=max(1, int(q.get("points") or 1)))

        else:
            rubric = []
            for i, c in enumerate(q.get("rubric") or [], start=1):
                name = str(c.get("name", "")).strip() or f"Criterion {i}"
                rubric.append({"id": f"c{i}", "name": name, "max": max(1, int(c.get("max") or 1)), "guide": str(c.get("guide", "")).strip()})
            if not rubric:  # no breakdown given: one criterion worth the whole question
                rubric = [{"id": "c1", "name": "Answer quality", "max": max(1, int(q.get("points") or 5)), "guide": ""}]
            clean.update(rubric=rubric, points=sum(c["max"] for c in rubric), model_answer=str(q.get("model_answer", "")).strip())

        questions.append(clean)

    if not questions:
        raise HTTPException(400, "The quiz has no questions")
    title = str(raw.get("title", "")).strip() or "Untitled quiz"
    return {"id": raw.get("id") or "custom", "title": title, "course": str(raw.get("course", "")).strip(),
            "total": sum(q["points"] for q in questions), "questions": questions}


GENERATE_PROMPT = """You are an experienced university teacher writing a quiz.

Topic: {topic}
Difficulty: {difficulty}
Language of the questions: {language}

Write exactly:
- {mcq} multiple-choice questions (type "mcq"), 4 options A-D, exactly one correct, {mcq_points} points each
- {tf} true/false questions (type "tf"), {tf_points} points each
- {essay} written questions (type "essay"), {essay_points} points each, with a rubric of 2-4 criteria whose "max" values add up to {essay_points}, and a short model answer

Rules: questions must be clear and unambiguous, test understanding (not trivia), and not repeat each other.
Mix the position of the correct MCQ letter and mix true and false answers.

Return ONLY this JSON (no prose, no markdown):
{{"title": "...", "questions": [
  {{"type": "mcq", "text": "...", "options": {{"A": "...", "B": "...", "C": "...", "D": "..."}}, "correct": "B", "points": {mcq_points}}},
  {{"type": "tf", "text": "...", "correct": true, "points": {tf_points}}},
  {{"type": "essay", "text": "...", "rubric": [{{"name": "...", "max": 4, "guide": "what earns full marks"}}], "model_answer": "...", "points": {essay_points}}}
]}}"""


async def generate_exam(req):
    """Ask the LLM for a quiz, then validate it like any other quiz."""
    topic = str(req.get("topic", "")).strip()
    if not topic:
        raise HTTPException(400, "Write a topic first")
    counts = {k: max(0, min(10, int(req.get(k) or 0))) for k in ("mcq", "tf", "essay")}
    if not sum(counts.values()):
        raise HTTPException(400, "Choose at least one question")
    points = {k: max(1, int(req.get(f"{k}_points") or d)) for k, d in (("mcq", 2), ("tf", 1), ("essay", 10))}
    prompt = GENERATE_PROMPT.format(
        topic=topic, difficulty=req.get("difficulty") or "medium", language=req.get("language") or "English",
        **counts, **{f"{k}_points": v for k, v in points.items()},
    )
    raw = await chat_json([{"role": "user", "content": prompt}], temperature=0.7)
    exam = normalize_exam(raw)
    exam["course"] = topic
    return exam
