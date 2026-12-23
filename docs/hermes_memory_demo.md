# Hermes persistent memory demo (run with `python -m tools.memory_demo`)

## Session 1: the teacher states a preference once
> Remember this grading preference of mine for all future grading sessions: always start the feedback with the student's first name, and if the student answered the written question in Arabic, write the whole feedback in Egyptian Arabic. Save it to memory.

Hermes: `Memory updated.`

Hermes' `MEMORY.md` now contains:
```
Grading preference: start feedback with student's first name; if written answer is in Arabic, write feedback entirely in Egyptian Arabic.
```

## Session 2: a new Hermes process grades Salma's paper (preference NOT repeated)
Score: 20/20

Feedback: Salma، إجاباتك على الأسئلة الاختيارية صحيحة بالكامل. إجابة المقال ممتازة، عرّفت الـ overfitting بدقة وقدمت تقنيتين صحيحتين لمنعه. شغلك رائع.

LangGraph and n8n have no built-in memory: every run starts from zero, so the same preference would have to be coded into their prompts.
