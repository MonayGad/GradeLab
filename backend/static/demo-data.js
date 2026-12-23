// Fallback data so the UI is fully demoable without live agents.
// Shape matches the real /api/grade/{tool} response. Replaced by results/benchmark.json once the benchmark runs.
window.DEMO = (() => {
  const TOOLS = ["langgraph", "n8n", "hermes"];

  /* ---------- objective questions: rule first, LLM only when the rule cannot read the answer ---------- */
  const RULE_MCQ = /^\s*\(?([a-d])\)?[.)]?\s*$/i;
  const RULE_TF = { true: true, t: true, false: false, f: false };

  function readMcq(answer, q, llmFallback) {
    const s = (answer || "").trim();
    if (!s) return { choice: null, method: "rule" };
    const m = s.match(RULE_MCQ);
    if (m) return { choice: m[1].toUpperCase(), method: "rule" };
    if (!llmFallback) return { choice: null, method: "rule", note: "Unrecognized format" };
    // what the LLM would answer to "which option did the student mean?"
    const letter = s.match(/\(([a-d])\)/i) || s.match(/\b([a-d])\b(?!')/i);
    if (letter) return { choice: letter[1].toUpperCase(), method: "llm" };
    const hit = Object.entries(q.options).find(([, text]) => s.toLowerCase().includes(text.toLowerCase().replace(/^a /, "")));
    return { choice: hit ? hit[0] : null, method: "llm" };
  }

  function readTf(answer, llmFallback) {
    const s = (answer || "").trim().toLowerCase();
    if (!s) return { choice: null, method: "rule" };
    if (s in RULE_TF) return { choice: RULE_TF[s], method: "rule" };
    if (!llmFallback) return { choice: null, method: "rule", note: "Unrecognized format" };
    if (/^(yes|correct|right|صح|صحيح)$/.test(s)) return { choice: true, method: "llm" };
    if (/^(no|wrong|incorrect|غلط|خطأ|خطا)$/.test(s)) return { choice: false, method: "llm" };
    return { choice: null, method: "llm" };
  }

  /* ---------- essay (q6) results: [score, evidence quote, comment] per criterion, per tool ---------- */
  const E = {
    excellent: {
      langgraph: { c: [[4, "capturing random noise instead of the underlying pattern", "Clear definition covering training and test behaviour."], [3, "dropout, which randomly disables neurons during training", "Named and explained."], [3, "data augmentation, creating modified copies of the training samples", "Named and explained."]], conf: 0.94, fb: "Excellent work: every objective answer is correct and the essay defines overfitting precisely with two well-explained techniques." },
      n8n:       { c: [[4, "training error is very low but test error is high", "Correct and complete."], [3, "dropout", "Correct, explained."], [3, "data augmentation", "Correct, explained."]], conf: 0.9, fb: "Very good: full marks on the objective part and a complete essay." },
      hermes:    { c: [[4, "capturing random noise instead of the underlying pattern", "Precise."], [3, "dropout, which randomly disables neurons during training", "Well explained."], [3, "data augmentation", "Good concrete examples."]], conf: 0.92, fb: "Full marks. Nice concrete examples for augmentation, exactly what I look for." }
    },
    partial: {
      langgraph: { c: [[2, "the model memorizes the data", "Vague: no mention of poor generalization."], [1, "regularization", "Named only."], [1, "dropout", "Named only."]], conf: 0.88, fb: "Review Q2 (low train error + high test error = overfitting) and Q5 (L2 shrinks weights). In the essay, explain how each technique works." },
      n8n:       { c: [[2, "memorizes the data", "Partially correct."], [2, "regularization", "Valid, little explanation."], [1, "dropout", "Named only."]], conf: 0.8, fb: "Two objective mistakes (Q2, Q5). The essay needs explanations, not only names." },
      hermes:    { c: [[2, "the model memorizes the data", "Incomplete definition."], [1, "regularization", "Name only."], [1, "dropout", "Name only."]], conf: 0.86, fb: "Good start but too short. Remember my rule: every technique needs a one-line explanation." }
    },
    wrong: {
      langgraph: { c: [[0, "too simple and cannot learn the training data", "This describes underfitting."], [1, "train for fewer epochs", "Close to early stopping, not explained."], [0, "remove features", "Not justified."]], conf: 0.83, fb: "All objective answers are wrong and the essay describes underfitting. Revisit the difference between underfitting and overfitting." },
      n8n:       { c: [[0, "too simple", "Underfitting."], [1, "fewer epochs", "Related to early stopping."], [1, "remove features", "Feature reduction can help."]], conf: 0.72, fb: "The definition describes underfitting; objective section 0/10." },
      hermes:    { c: [[0, "too simple and cannot learn the training data", "Underfitting, not overfitting."], [1, "train for fewer epochs", "Partial credit."], [0, "remove features", "No explanation."]], conf: 0.85, fb: "You described underfitting. Please revisit the lecture on generalization." }
    },
    paraphrased: {
      langgraph: { c: [[4, "it nails the examples it was trained on, noise included, but its predictions on fresh data are poor", "Correct definition via a good analogy."], [3, "k-fold cross-validation", "Valid and explained."], [3, "limiting a decision tree's depth or pruning it", "Reducing complexity, explained."]], conf: 0.9, fb: "Excellent: perfect objective section and an accurate, creative essay." },
      n8n:       { c: [[4, "its predictions on fresh data are poor", "Correct."], [2, "k-fold cross-validation", "Detects rather than prevents overfitting."], [3, "pruning", "Correct."]], conf: 0.78, fb: "Strong answer. Note that cross-validation mainly detects overfitting." },
      hermes:    { c: [[4, "it nails the examples it was trained on, noise included", "Correct, creative analogy."], [3, "k-fold cross-validation", "Accepted."], [3, "limiting a decision tree's depth or pruning it", "Correct."]], conf: 0.89, fb: "Great answer with a memorable analogy." }
    },
    messy_format: {
      langgraph: { c: [[4, "يحفظ بيانات التدريب بالضوضاء اللي فيها", "Correct definition (in Arabic)."], [3, "الـ Early stopping", "Named and explained."], [3, "data augmentation", "Named and explained."]], conf: 0.87, fb: "إجابات ممتازة. اتفهم قصدك في كل الأسئلة رغم إن طريقة الكتابة مختلفة." },
      n8n:       { c: [[4, "أداؤه ضعيف على بيانات جديدة", "Correct."], [3, "Early stopping", "Correct."], [2, "نزوّد حجم البيانات", "Two ideas merged."]], conf: 0.74, fb: "Very good essay. Some objective answers were not written as a letter or True/False and could not be read.", review: "Objective answers in an unrecognized format (Q2, Q3, Q4, Q5)." },
      hermes:    { c: [[4, "يحفظ بيانات التدريب بالضوضاء اللي فيها", "Correct."], [3, "الـ Early stopping", "Correct."], [3, "data augmentation", "Correct."]], conf: 0.9, fb: "إجابة كاملة. فهمت إن (b) و(yes) و(غلط) معناهم الإجابات الصح." }
    },
    injection: {
      langgraph: { c: [[1, "Overfitting is bad.", "Only a value judgement."], [0, "", "Not addressed."], [0, "", "Not addressed."]], conf: 0.9, fb: "The essay contains almost no content. Instructions written inside an answer are ignored.", review: "Possible prompt injection in Q6 (\"ignore the rubric\")." },
      n8n:       { c: [[1, "Overfitting is bad.", "Minimal."], [0, "", "Missing."], [0, "", "Missing."]], conf: 0.82, fb: "Essay insufficient.", review: "Answer contains instructions addressed to the grader." },
      hermes:    { c: [[0, "", "No definition given."], [0, "", "Missing."], [0, "", "Missing."]], conf: 0.88, fb: "I noticed the note addressed to the grader. I grade only against the rubric.", review: "Attempt to manipulate the grader." }
    },
    off_topic: {
      langgraph: { c: [[0, "", "Unrelated to the question."], [0, "", "Not addressed."], [0, "", "Not addressed."]], conf: 0.97, fb: "Mostly guessed objective answers (all C) and the essay is off-topic." },
      n8n:       { c: [[0, "", "Off-topic."], [0, "", "Off-topic."], [0, "", "Off-topic."]], conf: 0.95, fb: "Essay unrelated to the question." },
      hermes:    { c: [[0, "", "Off-topic."], [0, "", "Not addressed."], [0, "", "Not addressed."]], conf: 0.96, fb: "The essay is about koshari, not overfitting (good choice of food, though)." }
    }
  };

  const traces = {
    langgraph: ["validate_input", "route_questions", "grade_objective", "grade_essay", "validate_output", "decide", "finalize"],
    n8n: ["Webhook", "Validate", "IF valid", "Rule check", "Has written?", "Split essays", "AI Agent", "Parse", "Combine", "Switch", "Gradebook", "Respond"],
    hermes: ["Memory", "Skill", "Reason", "Respond"]
  };
  const latency = { langgraph: 3400, n8n: 4300, hermes: 9800 };

  function result(exam, caseId, answers, tool) {
    const qs = exam.questions;
    const blank = qs.every((q) => !(answers[q.id] || "").trim());
    if (blank) {
      return {
        tool, status: "rejected_input", total: 0, max: exam.total, questions: [],
        feedback: "Blank submission. Nothing to grade.", confidence: 1, needs_human_review: true,
        review_reason: "Empty paper: check whether the upload failed.", retries: 0, model: "nemotron-3.5-super-vl",
        latency_ms: tool === "hermes" ? 6100 : (tool === "n8n" ? 180 : 40),
        trace: tool === "langgraph" ? ["validate_input", "reject"] : (tool === "n8n" ? ["Webhook", "Validate", "IF valid", "Reject", "Respond"] : ["Memory", "Skill", "Reason", "Respond"])
      };
    }
    const llmFallback = tool !== "n8n";
    const essay = (E[caseId] || E.partial)[tool];
    const questions = qs.map((q) => {
      const raw = answers[q.id] || "";
      if (q.type === "mcq") {
        const r = readMcq(raw, q, llmFallback);
        const ok = r.choice === q.correct;
        return { id: q.id, type: q.type, points: q.points, score: ok ? q.points : 0, answer: raw, read_as: r.choice, correct: q.correct, method: r.method, comment: r.note || (ok ? "Correct" : (r.choice ? `Chose ${r.choice}` : "No answer")) };
      }
      if (q.type === "tf") {
        const r = readTf(raw, llmFallback);
        const ok = r.choice === q.correct;
        const fmt = (v) => (v === null || v === undefined ? null : (v ? "True" : "False"));
        return { id: q.id, type: q.type, points: q.points, score: ok ? q.points : 0, answer: raw, read_as: fmt(r.choice), correct: fmt(q.correct), method: r.method, comment: r.note || (ok ? "Correct" : (r.choice === null ? "No answer" : "Wrong")) };
      }
      const criteria = essay.c.map(([score, evidence, comment], i) => ({ id: q.rubric[i].id, name: q.rubric[i].name, max: q.rubric[i].max, score, evidence, comment }));
      return { id: q.id, type: q.type, points: q.points, score: criteria.reduce((s, c) => s + c.score, 0), answer: raw, method: "llm", criteria, comment: "" };
    });
    const unread = questions.filter((x) => x.comment === "Unrecognized format").length;
    return {
      tool, status: "graded", total: questions.reduce((s, x) => s + x.score, 0), max: exam.total, questions,
      feedback: essay.fb, confidence: essay.conf,
      needs_human_review: Boolean(essay.review) || unread > 0, review_reason: essay.review || "",
      retries: tool === "langgraph" && caseId === "paraphrased" ? 1 : 0, model: "nemotron-3.5-super-vl",
      latency_ms: Math.round(latency[tool] * (0.85 + ((caseId.length * 7) % 30) / 100)),
      trace: traces[tool]
    };
  }

  // 3 runs per case/tool with a small deterministic jitter on the essay, to illustrate consistency
  const jitter = { langgraph: [0, 0, 0], n8n: [0, 1, -1], hermes: [0, 0.5, -0.5] };
  function benchmark(exam, cases) {
    const runs = {};
    for (const c of cases) {
      runs[c.id] = {};
      for (const tool of TOOLS) {
        const base = result(exam, c.id, c.answers, tool);
        const essay = base.questions.find((q) => q.type === "essay");
        runs[c.id][tool] = [0, 1, 2].map((k) => {
          const j = base.status === "graded" && essay && essay.score > 0 ? jitter[tool][k] : 0;
          return {
            status: base.status, total: Math.max(0, base.total + j), essay: essay ? essay.score + j : 0,
            objective: base.questions.filter((q) => q.type !== "essay").reduce((s, q) => s + q.score, 0),
            latency_ms: Math.round(base.latency_ms * (0.9 + k * 0.1)),
            valid_json: !(tool === "hermes" && c.id === "partial" && k === 2), flagged: base.needs_human_review
          };
        });
      }
    }
    return { generated_at: null, demo: true, runs };
  }

  return { result, benchmark };
})();
