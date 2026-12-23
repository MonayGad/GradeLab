/* GradeLab front-end - Alpine.js app */

const I18N = {
  en: {
    tagline: "One grader · three brains",
    arena: "Arena", gradebook: "Gradebook", benchmark: "Benchmark", architecture: "Architecture", findings: "Findings",
    demoMode: "Demo mode", stop: "Stop",
    eyebrow: "Agentic AI · LangGraph vs n8n vs Hermes",
    heroA: "One grader.", heroB: "Three brains.",
    heroSub: "The same automated grading agent built three ways: as code, as a visual workflow, and as an autonomous agent. Same model, same rubric, same answers, compared side by side.",
    statTools: "agent builds", statModel: "shared LLM", statCases: "test students", statRuns: "graded runs",
    exam: "Exam", points: "points", modelAnswer: "Model answer", mcq: "MCQ", tf: "True/False", essay: "Written",
    submission: "Student submission", studentName: "Student name", orType: "or type…",
    words: "words", answerPlaceholder: "Write the essay answer, or pick a student above…",
    perQuestion: "Per question", objective: "Objective", rule: "Rule", essayAnswer: "Essay answer",
    methodRuleTip: "Graded by a simple rule, no AI call", methodLlmTip: "Graded (or read) by the LLM",
    demo: "Demo Quiz", demoSub: "Ready-made quiz + 8 test students", me: "Create by Me", meSub: "Write your own questions and marks",
    ai: "Create by AI", aiSub: "Pick a topic, the AI writes the quiz", editCopy: "Edit a copy of this quiz", untitled: "Untitled quiz",
    topic: "Topic", topicPh: "e.g. Neural networks, SQL joins, Photosynthesis…", difficulty: "Difficulty", easy: "Easy", medium: "Medium", hard: "Hard",
    language: "Language", generate: "Generate quiz", generating: "Writing questions…", generateHint: "Takes about 30-60 seconds with the free model",
    reviewGenerated: "Review and edit the generated quiz", quizTitlePh: "Quiz title", questionPh: "Write the question…", optionPh: "Option",
    markCorrect: "Mark as the correct answer", clickLetter: "Click a letter to mark the correct answer (green)", correctAnswer: "Correct answer:",
    rubric: "Marking criteria", criterionPh: "Criterion (e.g. Definition)", guidePh: "What earns full marks? (optional)", addCriterion: "Add criterion",
    modelAnswerPh: "Model answer (optional, helps the grader)", saveQuiz: "Save quiz", saved: "Quiz saved",
    sheetFor: "Answer sheet for", saveFirst: "Save your quiz first, then fill in a student's answers here", clearSheet: "Clear sheet",
    generated: "The AI wrote the quiz. Review it, then save", notConnected: "Grader not connected yet (we build it in the next steps)",
    grading: "Grading…", gradeAll: "Grade with all 3",
    raceTitle: "The grading race", raceSub: "Each card shows its own pipeline running live, then the score, the reasoning and the feedback.",
    demoData: "Showing cached demo results",
    kindLg: "Code framework", kindN8n: "Visual workflow", kindHm: "Autonomous agent",
    latency: "latency", idle: "Waiting for an answer to grade", toolError: "This grader is unavailable",
    fastest: "Fastest", review: "Needs review", confidence: "Confidence", feedback: "Feedback to student", retries: "retries",
    graded: "Graded", rejectedInput: "Rejected input",
    consensus: "Consensus", agree: "Agree", disagree: "Disagree", spread: "Score spread", pts: "pts", average: "Average score",
    verdictAgree: "All graders agree. The grade is reliable.", verdictClose: "Close agreement, small differences in partial credit.", verdictSplit: "The graders disagree. Send this one to a human.",
    evidence: "Why this grade?", evidenceSub: "Phrases the grader gave credit for, highlighted in the student's answer",
    gradebookSub: "Grade a whole class in one go. Each row goes through the selected agent; flagged answers are routed to the teacher.",
    uploadCsv: "Upload CSV", sampleClass: "Sample class", gradeAllStudents: "Grade class",
    mean: "Class mean", median: "Median", passRate: "Pass rate", flagged: "Flagged for review",
    emptyBook: "No students yet: upload a CSV or load the sample class", student: "Student", answerCol: "Answer", score: "Score", status: "Status",
    queued: "Queued", rejected: "Rejected", pass: "Pass", fail: "Fail",
    distribution: "Grade distribution", export: "Export", exportSub: "Download the graded class as a CSV, ready for the LMS.",
    benchSub: "Every test student, through every agent, scored against the expected grade with a tolerance.",
    lastRun: "Last run", runsEach: "run(s) per paper", oneRun: "Each paper was graded once, so consistency is not measured yet.", running: "Running", runBench: "Run benchmark", best: "Best overall",
    accuracy: "Accuracy", mae: "Mean abs. error", consistency: "Consistency σ", jsonRate: "Valid output", robustness: "Unexpected inputs", avgLatency: "Median latency",
    radar: "Overall profile", radarSub: "Measured from the runs, except control, which is our own judgement",
    heatmap: "Case × agent", heatmapSub: "Mean score, coloured by distance from the expected grade",
    case: "Case", expected: "Expected", withinTol: "Within tolerance", nearTol: "Slightly off", outTol: "Wrong",
    latencyChart: "Average latency per case (s)", consistencyChart: "Score σ between runs (lower is better)",
    archSub: "How each version is wired, and how they share one model and one set of inputs.", systemView: "System view",
    lgP1: "Explicit typed state shared by every node", lgP2: "Conditional edges: reject path and validation retry loop",
    n8nP1: "Webhook trigger → AI Agent → IF / Switch", n8nP2: "Writes every grade to a data table; unclear papers go to a review queue",
    hmP1: "Custom grade-assignment skill, loaded from the project", hmP2: "Remembers teacher preferences across sessions; nightly cron",
    findingsSub: "Answers to the four discussion questions, based on building all three and grading the 8 test students three times with each. Star ratings are our own judgement.",
    verdictTitle: "Which one would we choose?", production: "Production system", business: "Business automation", personal: "Personal assistant"
  },
  ar: {
    tagline: "مصحح واحد · تلات عقول",
    arena: "الساحة", gradebook: "كشف الدرجات", benchmark: "المقارنة", architecture: "التصميم", findings: "النتائج",
    demoMode: "وضع العرض", stop: "إيقاف",
    eyebrow: "Agentic AI · LangGraph ضد n8n ضد Hermes",
    heroA: "مصحح واحد.", heroB: "تلات عقول.",
    heroSub: "نفس الـ Agent بتاع التصحيح الأوتوماتيك، متبني بتلات طرق: كود، وworkflow مرئي، وagent مستقل. نفس الموديل ونفس الـ rubric ونفس الإجابات، والتلاتة جنب بعض.",
    statTools: "نسخ من الـ agent", statModel: "موديل مشترك", statCases: "طلبة اختبار", statRuns: "عملية تصحيح",
    exam: "الامتحان", points: "درجة", modelAnswer: "الإجابة النموذجية", mcq: "اختيار من متعدد", tf: "صح وغلط", essay: "مقالي",
    submission: "ورقة الطالب", studentName: "اسم الطالب", orType: "أو اكتب…",
    words: "كلمة", answerPlaceholder: "اكتب إجابة السؤال المقالي، أو اختار طالب من فوق…",
    perQuestion: "لكل سؤال", objective: "الموضوعي", rule: "قاعدة", essayAnswer: "إجابة مقالية",
    methodRuleTip: "اتصحح بقاعدة بسيطة من غير AI", methodLlmTip: "اتصحح (أو اتفهم) بالـ LLM",
    demo: "امتحان تجريبي", demoSub: "امتحان جاهز + 8 طلبة للاختبار", me: "اعمله بنفسي", meSub: "اكتبي أسئلتك ودرجاتك",
    ai: "اعمله بالـ AI", aiSub: "اختاري موضوع والـ AI يكتب الامتحان", editCopy: "عدّلي نسخة من الامتحان ده", untitled: "امتحان من غير اسم",
    topic: "الموضوع", topicPh: "مثلًا: Neural networks، SQL joins…", difficulty: "الصعوبة", easy: "سهل", medium: "متوسط", hard: "صعب",
    language: "اللغة", generate: "اعمل الامتحان", generating: "بيكتب الأسئلة…", generateHint: "بياخد من 30 لـ 60 ثانية مع الموديل المجاني",
    reviewGenerated: "راجعي الامتحان اللي اتعمل وعدّلي فيه", quizTitlePh: "اسم الامتحان", questionPh: "اكتبي السؤال…", optionPh: "اختيار",
    markCorrect: "خليه الإجابة الصح", clickLetter: "دوسي على الحرف علشان يبقى الإجابة الصح (أخضر)", correctAnswer: "الإجابة الصح:",
    rubric: "معايير التصحيح", criterionPh: "المعيار (مثلًا: التعريف)", guidePh: "إمتى ياخد الدرجة كاملة؟ (اختياري)", addCriterion: "ضيفي معيار",
    modelAnswerPh: "الإجابة النموذجية (اختياري، بتساعد المصحح)", saveQuiz: "احفظي الامتحان", saved: "الامتحان اتحفظ",
    sheetFor: "ورقة إجابة", saveFirst: "احفظي امتحانك الأول، وبعدين املي إجابات الطالب هنا", clearSheet: "امسحي الورقة",
    generated: "الـ AI كتب الامتحان. راجعيه واحفظيه", notConnected: "المصحح لسه مش متوصل (هنبنيه في الخطوات الجاية)",
    grading: "جاري التصحيح…", gradeAll: "صحّح بالتلاتة",
    raceTitle: "سباق المصححين", raceSub: "كل كارت بيوريك خطواته وهي شغالة، وبعدين الدرجة والسبب والـ feedback.",
    demoData: "بيانات عرض محفوظة",
    kindLg: "إطار برمجي", kindN8n: "Workflow مرئي", kindHm: "Agent مستقل",
    latency: "الوقت", idle: "مستني إجابة يصححها", toolError: "المصحح ده مش متاح",
    fastest: "الأسرع", review: "محتاج مراجعة", confidence: "الثقة", feedback: "ملاحظات للطالب", retries: "إعادة",
    graded: "اتصحح", rejectedInput: "مدخل مرفوض",
    consensus: "مدى الاتفاق", agree: "متفقين", disagree: "مختلفين", spread: "فرق الدرجات", pts: "درجة", average: "متوسط الدرجة",
    verdictAgree: "التلاتة متفقين، والدرجة موثوقة.", verdictClose: "اتفاق قريب، مع فروق بسيطة في الدرجات الجزئية.", verdictSplit: "المصححين مختلفين، فالأفضل الدكتور يراجعها.",
    evidence: "ليه الدرجة دي؟", evidenceSub: "الجمل اللي الطالب خد عليها درجات، متلونة جوه إجابته",
    gradebookSub: "صحّح فصل كامل مرة واحدة. كل إجابة بتعدي على الـ agent اللي اخترتيه، والإجابات اللي محتاجة مراجعة بتروح للدكتور.",
    uploadCsv: "رفع CSV", sampleClass: "فصل تجريبي", gradeAllStudents: "صحّح الفصل",
    mean: "متوسط الفصل", median: "الوسيط", passRate: "نسبة النجاح", flagged: "محتاجة مراجعة",
    emptyBook: "مفيش طلبة لسه: ارفعي CSV أو حمّلي الفصل التجريبي", student: "الطالب", answerCol: "الإجابة", score: "الدرجة", status: "الحالة",
    queued: "في الانتظار", rejected: "مرفوض", pass: "ناجح", fail: "راسب",
    distribution: "توزيع الدرجات", export: "تصدير", exportSub: "نزّلي كشف الدرجات CSV جاهز لنظام الجامعة.",
    benchSub: "كل طالب بيعدي على كل agent، وبنقارن بالدرجة المتوقعة مع هامش سماح.",
    lastRun: "آخر تشغيل", runsEach: "مرة لكل ورقة", oneRun: "كل ورقة اتصححت مرة واحدة، فالثبات لسه ماتقاسش.", running: "شغال", runBench: "شغّل المقارنة", best: "الأفضل",
    accuracy: "الدقة", mae: "متوسط الخطأ", consistency: "الثبات σ", jsonRate: "مخرجات سليمة", robustness: "المدخلات الغريبة", avgLatency: "الوقت المعتاد",
    radar: "الصورة الكاملة", radarSub: "كله مقاس من التشغيل، ما عدا التحكم فهو تقييمنا",
    heatmap: "الحالة × الـ agent", heatmapSub: "متوسط الدرجة، ولونها حسب بعدها عن الدرجة المتوقعة",
    case: "الحالة", expected: "المتوقع", withinTol: "مظبوطة", nearTol: "قريبة", outTol: "غلط",
    latencyChart: "متوسط الوقت لكل حالة (ثانية)", consistencyChart: "تذبذب الدرجة بين المرات (الأقل أحسن)",
    archSub: "كل نسخة متوصلة إزاي، وإزاي التلاتة بيستخدموا نفس الموديل ونفس المدخلات.", systemView: "النظام كله",
    lgP1: "State واضح ومشترك بين كل الـ nodes", lgP2: "Edges شرطية: مسار رفض وإعادة محاولة",
    n8nP1: "Webhook ثم AI Agent ثم IF / Switch", n8nP2: "بيكتب كل درجة في جدول، والأوراق المش واضحة بتروح لقايمة مراجعة",
    hmP1: "Skill خاصة بالتصحيح بتتحمّل من المشروع نفسه", hmP2: "بيفتكر تفضيلات الدكتور بين الجلسات، ومعاه cron كل ليلة",
    findingsSub: "إجابات أسئلة المناقشة الأربعة، من تجربة بناء التلاتة وتصحيح الـ 8 طلبة 3 مرات بكل أداة. النجوم تقييمنا الشخصي.",
    verdictTitle: "هنختار مين؟", production: "نظام Production", business: "أوتوميشن للشركات", personal: "مساعد شخصي"
  }
};

const TOOLS = [
  { id: "langgraph", name: "LangGraph", short: "LangGraph", kindKey: "kindLg", icon: "git-branch", cls: "", color: "#a78bfa",
    pipeline: ["validate_input", "route_questions", "grade_objective", "grade_essay", "validate_output", "decide", "finalize"] },
  { id: "n8n", name: "n8n", short: "n8n", kindKey: "kindN8n", icon: "workflow", cls: "n8n", color: "#ff7a66",
    pipeline: ["Webhook", "Validate", "IF valid", "Rule check", "Has written?", "Split essays", "AI Agent", "Parse", "Combine", "Switch", "Review queue", "Gradebook", "Respond"] },
  { id: "hermes", name: "Hermes Agent", short: "Hermes", kindKey: "kindHm", icon: "bot", cls: "hermes", color: "#2dd4bf",
    pipeline: ["Memory", "Skill", "Reason", "Respond"] }
];

const CRIT_COLORS = ["#a78bfa", "#38bdf8", "#f472b6", "#fbbf24", "#34d399", "#fb923c"];
const TYPE_COLORS = { mcq: "#38bdf8", tf: "#f472b6", essay: "#f59e0b" };
const EXPECTED_MS = { langgraph: 5000, n8n: 6000, hermes: 50000 };
// Chart.js instances live outside Alpine's reactive state: wrapping them in proxies overflows the stack
const CHARTS = {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const FINDINGS = [
  {
    q: { en: "How much control did we have over each step?", ar: "كان عندنا تحكم قد إيه في كل خطوة؟" },
    rating: { langgraph: 5, n8n: 3, hermes: 2 },
    a: {
      langgraph: { en: "Full control. Every node, the state schema, the edge conditions and the retry rule are our own Python code. We decide exactly when the LLM is called and how its output is checked.", ar: "تحكم كامل. كل node والـ state وشروط الـ edges وقاعدة إعادة المحاولة كود Python إحنا كاتبينه. إحنا اللي بنحدد إمتى نكلم الـ LLM وإزاي نتأكد من رده." },
      n8n: { en: "Good control over the flow (IF/Switch, which node runs next), less over the AI step itself: the AI Agent node is a black box configured through a form; custom logic needs Code nodes.", ar: "تحكم كويس في مسار الـ workflow (IF/Switch والخطوة الجاية)، وأقل في خطوة الـ AI نفسها: الـ AI Agent node صندوق مقفول بنظبطه من فورم، وأي منطق خاص محتاج Code node." },
      hermes: { en: "Least control. We steer it with a skill file, memory and instructions, but the agent decides its own steps and tool calls. Output format has to be enforced after the fact.", ar: "أقل تحكم. بنوجهه بملف الـ skill والذاكرة والتعليمات، لكن هو اللي بيقرر خطواته والأدوات اللي يستخدمها، وشكل الرد لازم نتأكد منه بعد ما يخلص." }
    }
  },
  {
    q: { en: "Fastest to build? Easiest to modify and debug?", ar: "مين الأسرع في البناء؟ ومين الأسهل في التعديل والـ debugging؟" },
    rating: { langgraph: 4, n8n: 4, hermes: 2 },
    a: {
      langgraph: { en: "Most code to write, but the easiest to debug: every node is a plain function, and the trace shows which steps ran.", ar: "أكتر واحد فيه كود، بس الأسهل في الـ debugging: كل node دالة عادية، والـ trace بيبيّن أنهي خطوات اشتغلت." },
      n8n: { en: "It worked on the first run once the credential and tables were connected, and each step is visible on the canvas. A misplaced arrow is easy to make and hard to see.", ar: "اشتغل من أول تشغيلة بعد ما وصّلنا المفتاح والجداول، وكل خطوة ظاهرة قدامك. بس سهم في مكان غلط سهل يحصل وصعب يتشاف." },
      hermes: { en: "One skill file describes the whole task, but it was the hardest to get working: we had to intercept its requests and read its source to make it run on Groq.", ar: "ملف skill واحد بيوصف المهمة كلها، بس كان أصعب واحد يشتغل: اضطرينا نعترض طلباته ونقرا الكود بتاعه علشان يشتغل على Groq." }
    }
  },
  {
    q: { en: "Which gave the most correct and consistent results?", ar: "مين جاب أدق وأثبت نتايج؟" },
    rating: { langgraph: 4, n8n: 3, hermes: 4 },
    a: {
      langgraph: { en: "Most correct: 22 of 24 gradings within tolerance, and all 12 on unexpected inputs. Typical time 4.4 s. Its weak spot was one weak essay, graded 6, 2 and 6 when 1 was expected.", ar: "الأدق: 22 من 24 تصحيح جوه السماح، وكل الـ 12 بتوع المدخلات الغريبة. الوقت المعتاد 4.4 ثانية. نقطة ضعفه مقال ضعيف واحد: إداله 6 و2 و6 والمتوقع 1." },
      n8n: { en: "Most stable, but least correct: 19 of 24. It gave messy answers 12 instead of 20 all three times, and flagged them for review each time. Typical time 4.2 s. The workflow has no retry, so 9 calls failed on the rate limit or the network and had to be sent again.", ar: "الأثبت بس الأقل دقة: 19 من 24. إدى الإجابات الملخبطة 12 بدل 20 في التلات مرات، وعلّمها للمراجعة كل مرة. الوقت المعتاد 4.2 ثانية. والـ workflow مفيهوش إعادة محاولة، فـ 9 طلبات فشلت بسبب حد الموديل أو النت واتبعتت تاني." },
      hermes: { en: "21 of 24, and the smallest average error. Typical time 45.8 s, about ten times slower. It does not always follow its instructions: it rejected the blank paper twice and graded it 0 once.", ar: "21 من 24، وأقل متوسط خطأ. الوقت المعتاد 45.8 ثانية، يعني أبطأ حوالي 10 مرات. ومش دايمًا بيلتزم بالتعليمات: رفض الورقة الفاضية مرتين وصحّحها بصفر مرة." }
    }
  },
  {
    q: { en: "Which for production, business automation, and a personal assistant?", ar: "مين نختار للـ production وللأوتوميشن وللمساعد الشخصي؟" },
    rating: null,
    a: {
      langgraph: { en: "Production: a fixed flow, testable steps, version control, and the most correct grades.", ar: "الـ Production: مسار ثابت، وخطوات نقدر نختبرها، وversion control، وأدق درجات." },
      n8n: { en: "Business automation: connects grades to tables, email or an LMS with ready-made nodes, and non-developers can change it.", ar: "أوتوميشن الشركات: بيربط الدرجات بالجداول والإيميل ونظام الجامعة بمربعات جاهزة، وأي حد مش مبرمج يقدر يعدّل فيه." },
      hermes: { en: "Personal assistant: remembers the teacher's preferences and runs scheduled grading on its own.", ar: "المساعد الشخصي: بيفتكر تفضيلات الدكتور وبيصحح لوحده في مواعيد ثابتة." }
    }
  }
];

const VERDICTS = [
  { use: "production", tool: "LangGraph", icon: "git-branch", cls: "", color: "#a78bfa",
    why: { en: "It was the most correct, every step can be tested, and the trace shows how each grade was reached. Grades for weak essays still varied between runs, so a teacher should review them.", ar: "كان الأدق، وكل خطوة نقدر نختبرها، والـ trace بيبيّن الدرجة جت إزاي. بس درجات المقالات الضعيفة اتغيرت من مرة للتانية، فلازم الدكتور يراجعها." } },
  { use: "business", tool: "n8n", icon: "workflow", cls: "n8n", color: "#ff7a66",
    why: { en: "The value is in the connections: form in, sheet and emails out. n8n has nodes for that, and the department can maintain it without a developer.", ar: "القيمة هنا في الربط: فورم داخل، وشيت وإيميلات طالعة. n8n عنده مربعات جاهزة لده، والقسم يقدر يصونه من غير مبرمج." } },
  { use: "personal", tool: "Hermes Agent", icon: "bot", cls: "hermes", color: "#2dd4bf",
    why: { en: "A teacher's own assistant should remember how they like to grade and work while they sleep. Memory and cron are built in.", ar: "المساعد الشخصي للدكتور لازم يفتكر هو بيحب يصحح إزاي، ويشتغل وهو نايم. والذاكرة والـ cron موجودين فيه جاهزين." } }
];


function app() {
  return {
    lang: "en", theme: "dark", tab: "arena", mobileNav: false,
    tools: TOOLS,
    pages: [
      { id: "arena", icon: "swords" }, { id: "gradebook", icon: "table-2" }, { id: "benchmark", icon: "chart-no-axes-combined" },
      { id: "architecture", icon: "network" }, { id: "findings", icon: "lightbulb" }
    ],
    health: { langgraph: "unknown", n8n: "unknown", hermes: "unknown" },
    llmModel: "step-3.7-flash",
    exam: { title: "", total: 0, questions: [] },
    demoExam: { title: "", total: 0, questions: [] },
    mode: "demo",
    modes: [
      { id: "demo", icon: "clipboard-list", color: "#a78bfa", color2: "#6d28d9" },
      { id: "me", icon: "pencil-ruler", color: "#38bdf8", color2: "#0369a1" },
      { id: "ai", icon: "wand-sparkles", color: "#2dd4bf", color2: "#0f766e" }
    ],
    custom: { title: "", questions: [] },
    savedCustom: null,
    gen: { topic: "", difficulty: "medium", language: "English", mcq: 3, tf: 2, essay: 1, mcq_points: 2, tf_points: 1, essay_points: 10, running: false, seconds: 0, done: false },
    cases: [],
    activeCase: null,
    student: "",
    answers: {},
    openQ: null,
    gradedAnswer: "",
    enabled: { langgraph: true, n8n: true, hermes: true },
    runs: {},
    usedDemoData: false,
    evidenceTool: "langgraph",
    book: { tool: "langgraph", rows: [], running: false },
    bench: { running: false, progress: 0, data: null, metrics: {}, updated: "" },
    demo: { running: false, caption: "" },
    toasts: [],
    findingsList: FINDINGS,
    verdicts: VERDICTS,

    /* ---------- lifecycle ---------- */
    async init() {
      try { this.theme = localStorage.getItem("gl-theme") || "dark"; this.lang = localStorage.getItem("gl-lang") || "en"; } catch (e) {}
      this.applyTheme(); this.applyLang();
      this.resetRuns();
      this.watchIcons();
      await this.loadCases();
      this.loadCase("excellent");
      this.loadCustom();
      this.checkHealth(); setInterval(() => this.checkHealth(), 15000);
      this.loadBenchmark();
      this.$nextTick(() => {
        // fromTo (not from) always ends fully visible, even if it runs twice
        if (window.gsap) gsap.fromTo(".hero-in", { y: 26, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "filter,transform" });
        // glass exit: the hero fades, blurs and drifts up as you scroll past it
        if (window.gsap && window.ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger);
          gsap.to(".hero", {
            opacity: 0, y: -60, scale: 0.96, filter: "blur(14px)", ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top 40px", end: "bottom 60px", scrub: 0.4 }
          });
        }
      });
    },
    watchIcons() {
      const render = () => { if (window.lucide && document.querySelector("i[data-lucide]")) lucide.createIcons({ attrs: { "stroke-width": 2 } }); };
      let pending = false;
      new MutationObserver(() => { if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; render(); }); } })
        .observe(document.body, { childList: true, subtree: true });
      render();
    },

    /* ---------- i18n / theme ---------- */
    t(k) { return (I18N[this.lang] && I18N[this.lang][k]) || I18N.en[k] || k; },
    toggleLang() { this.lang = this.lang === "en" ? "ar" : "en"; this.applyLang(); try { localStorage.setItem("gl-lang", this.lang); } catch (e) {} },
    applyLang() { document.documentElement.lang = this.lang; document.documentElement.dir = this.lang === "ar" ? "rtl" : "ltr"; },
    toggleTheme() { this.theme = this.theme === "dark" ? "light" : "dark"; this.applyTheme(); try { localStorage.setItem("gl-theme", this.theme); } catch (e) {} this.$nextTick(() => this.renderCharts()); },
    applyTheme() { document.documentElement.dataset.theme = this.theme; },
    go(id) {
      this.tab = id; window.scrollTo({ top: 0, behavior: "smooth" });
      this.$nextTick(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
        if (id === "benchmark") this.renderCharts();
        if (id === "gradebook") this.renderHist();
        if (id === "findings") this.revealFindings();
      });
    },

    /* ---------- data ---------- */
    async loadCases() {
      try {
        const r = await fetch("/api/cases");
        if (!r.ok) throw new Error(r.status);
        const data = await r.json();
        this.demoExam = data.exam;
        this.exam = data.exam;
        this.cases = data.cases;
      } catch (e) {
        this.toast("Could not load test cases from the backend", "triangle-alert", "#fbbf24");
      }
    },
    loadCase(id) {
      const c = this.cases.find((x) => x.id === id);
      if (!c) return;
      this.activeCase = id; this.student = c.student; this.answers = { ...c.answers };
    },
    async checkHealth() {
      try {
        const r = await fetch("/api/health");
        const h = await r.json();
        this.health = { langgraph: h.langgraph || "unknown", n8n: h.n8n || "unknown", hermes: h.hermes || "unknown" };
        if (h.model) this.llmModel = h.model;
      } catch (e) { this.health = { langgraph: "offline", n8n: "offline", hermes: "offline" }; }
    },

    /* ---------- exam ---------- */
    critColor(i) { return CRIT_COLORS[i % CRIT_COLORS.length]; },
    typeColor(type) { return TYPE_COLORS[type] || "#a78bfa"; },
    typeCount(type) { return this.exam.questions.filter((q) => q.type === type).length; },
    qNumber(q) { return this.exam.questions.indexOf(q) + 1; },
    get objectiveQuestions() { return this.exam.questions.filter((q) => q.type !== "essay"); },
    get essayQuestions() { return this.exam.questions.filter((q) => q.type === "essay"); },
    get essayQuestion() { return this.essayQuestions[0]; },
    get essayText() { return this.essayQuestion ? (this.answers[this.essayQuestion.id] || "") : ""; },
    words(text) { return (String(text || "").trim().match(/\S+/g) || []).length; },

    /* ---------- quiz modes + editor ---------- */
    setMode(m) {
      if (this.mode === m) return;
      this.mode = m;
      this.resetRuns(); this.answers = {}; this.activeCase = null; this.student = ""; this.openQ = null;
      if (m === "demo") { this.exam = this.demoExam; this.loadCase("excellent"); }
      else this.exam = this.savedCustom || { title: "", total: 0, questions: [] };
    },
    newKey() { return "k" + Math.random().toString(36).slice(2, 9); },
    newQuestion(type) {
      const q = { _key: this.newKey(), type, text: "", points: type === "tf" ? 1 : 2 };
      return this.retype(q);
    },
    retype(q) {
      // give the question the fields its (new) type needs, keeping what already exists
      if (q.type === "mcq") { q.options = q.options || { A: "", B: "", C: "", D: "" }; if (!q.options[q.correct]) q.correct = "A"; }
      if (q.type === "tf") { q.correct = q.correct === false ? false : true; }
      if (q.type === "essay") { q.rubric = q.rubric && q.rubric.length ? q.rubric : [{ name: "", max: 5, guide: "" }, { name: "", max: 5, guide: "" }]; q.model_answer = q.model_answer || ""; }
      return q;
    },
    toEditable(exam) {
      const copy = JSON.parse(JSON.stringify(exam));
      copy.questions.forEach((q) => { q._key = this.newKey(); this.retype(q); });
      return { title: copy.title || "", questions: copy.questions };
    },
    addQuestion(type) { this.custom.questions.push(this.newQuestion(type)); },
    removeQ(i) { this.custom.questions.splice(i, 1); },
    moveQ(i, dir) {
      const qs = this.custom.questions, j = i + dir;
      if (j < 0 || j >= qs.length) return;
      [qs[i], qs[j]] = [qs[j], qs[i]];
    },
    get customTotal() {
      return this.custom.questions.reduce((s, q) => s + (q.type === "essay" ? q.rubric.reduce((a, c) => a + Number(c.max || 0), 0) : Number(q.points || 0)), 0);
    },
    editCopy() {
      this.custom = this.toEditable({ ...this.demoExam, title: this.demoExam.title + " (copy)" });
      this.setMode("me");
      this.toast(this.t("editCopy"), "copy", "#38bdf8");
    },
    async loadCustom() {
      try {
        const r = await fetch("/api/exams/custom");
        if (!r.ok) throw new Error(r.status);
        this.savedCustom = await r.json();
        this.custom = this.toEditable(this.savedCustom);
      } catch (e) {
        // nothing saved yet: start with one question of each type
        this.custom = { title: "", questions: [this.newQuestion("mcq"), this.newQuestion("tf"), this.newQuestion("essay")] };
      }
    },
    async saveCustom(silent = false) {
      try {
        const r = await fetch("/api/exams/custom", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(this.custom) });
        const data = await r.json();
        if (!r.ok) throw new Error(data.detail || r.status);
        this.savedCustom = data; this.exam = data; this.resetRuns();
        // keep answers only for questions that still exist
        this.answers = Object.fromEntries(Object.entries(this.answers).filter(([k]) => data.questions.some((q) => q.id === k)));
        if (!silent) this.toast(`${this.t("saved")} · ${data.questions.length} Q · ${data.total} ${this.t("pts")}`, "circle-check", "#34d399");
        return true;
      } catch (e) {
        this.toast(String(e.message || e), "triangle-alert", "#fb7185");
        return false;
      }
    },
    async generateQuiz() {
      if (this.gen.running) return;
      this.gen.running = true; this.gen.seconds = 0;
      const tick = setInterval(() => this.gen.seconds++, 1000);
      try {
        const body = { topic: this.gen.topic, difficulty: this.gen.difficulty, language: this.gen.language, mcq: this.gen.mcq, tf: this.gen.tf, essay: this.gen.essay,
                       mcq_points: this.gen.mcq_points, tf_points: this.gen.tf_points, essay_points: this.gen.essay_points };
        const r = await fetch("/api/exams/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const data = await r.json();
        if (!r.ok) throw new Error(data.detail || r.status);
        this.custom = this.toEditable(data);
        this.gen.done = true;
        this.toast(`${this.t("generated")} (${data.questions.length} Q)`, "wand-sparkles", "#2dd4bf");
      } catch (e) {
        this.toast(String(e.message || e), "triangle-alert", "#fb7185");
      }
      clearInterval(tick); this.gen.running = false;
    },
    isPicked(q, opt) {
      const a = String(this.answers[q.id] || "").trim().toLowerCase();
      return a === opt.toLowerCase();
    },
    partScore(toolId, essay) {
      const qs = this.runs[toolId]?.result?.questions || [];
      const part = qs.filter((q) => (q.type === "essay") === essay);
      return part.reduce((s, q) => s + q.score, 0) + "/" + part.reduce((s, q) => s + q.points, 0);
    },
    answerLine(q) {
      if (q.type === "essay") return this.t("essayAnswer");
      const raw = String(q.answer || "").trim();
      if (q.read_as === null || q.read_as === undefined) return raw ? `“${raw}” → ?` : "—";
      return raw && raw !== String(q.read_as) ? `${q.read_as}  ←  “${raw}”` : String(q.read_as);
    },
    essayCriteria(toolId) {
      return (this.runs[toolId]?.result?.questions || []).find((q) => q.type === "essay")?.criteria || [];
    },

    /* ---------- grading ---------- */
    resetRuns() {
      const runs = {};
      for (const t of TOOLS) runs[t.id] = { state: "idle", nodes: t.pipeline.map((n) => ({ name: n, state: "" })), elapsed: 0, result: null, shown: 0, animated: false, showJson: false, stepLabel: "", error: "" };
      this.runs = runs;
    },
    get anyRunning() { return TOOLS.some((t) => this.runs[t.id]?.state === "running"); },
    get anyEnabled() { return TOOLS.some((t) => this.enabled[t.id]); },
    get wordCount() { return (this.essayText.trim().match(/\S+/g) || []).length; },
    get doneCount() { return TOOLS.filter((t) => this.runs[t.id]?.state === "done").length; },
    payload(answers = this.answers, student = this.student, caseId = this.activeCase) {
      return { exam: this.exam, answers, student, case_id: caseId };
    },
    async gradeAll() {
      if (this.anyRunning || !this.anyEnabled) return;
      // in the custom modes, save first so the graders get exactly what is on screen
      if (this.mode !== "demo" && !(await this.saveCustom(true))) return;
      if (!this.exam.questions.length) return;
      this.usedDemoData = false;
      this.gradedAnswer = this.essayText;
      this.resetRuns();
      const jobs = TOOLS.filter((t) => this.enabled[t.id]).map((t) => this.runTool(t));
      await Promise.all(jobs);
      const firstDone = TOOLS.find((t) => this.runs[t.id].state === "done");
      if (firstDone && !this.runs[this.evidenceTool].result) this.evidenceTool = firstDone.id;
      this.celebrate();
    },
    async runTool(tool) {
      const run = this.runs[tool.id];
      run.state = "running"; run.stepLabel = run.nodes[0].name;
      const start = performance.now();
      const timer = setInterval(() => { run.elapsed = performance.now() - start; }, 50);
      let finished = false;
      const animate = (async () => {
        const per = EXPECTED_MS[tool.id] / run.nodes.length;
        for (let i = 0; i < run.nodes.length - 1 && !finished; i++) {
          run.nodes.forEach((n, j) => { n.state = j < i ? "done" : (j === i ? "active" : ""); });
          run.stepLabel = run.nodes[i].name;
          await sleep(per);
        }
      })();
      let result;
      try {
        const r = await fetch(`/api/grade/${tool.id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(this.payload()) });
        if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 160)}`);
        result = await r.json();
        if (result.demo) this.usedDemoData = true;
      } catch (e) {
        // Fallback: cached demo results keep the Demo Quiz alive if a service is down.
        // A custom quiz has no cached results, so there we show the real error.
        if (window.DEMO && this.mode === "demo") {
          await sleep(Math.max(0, EXPECTED_MS[tool.id] * 0.9 - (performance.now() - start)));
          result = { ...DEMO.result(this.exam, this.activeCase || "partial", this.answers, tool.id), demo: true };
          this.usedDemoData = true;
        } else {
          finished = true; clearInterval(timer);
          run.state = "error"; run.error = String(e.message || e).startsWith("503") ? this.t("notConnected") : String(e.message || e);
          return;
        }
      }
      finished = true; await animate; clearInterval(timer);
      run.elapsed = result.latency_ms && result.demo ? result.latency_ms : performance.now() - start;
      const trace = result.trace || [];
      if (trace.length) {
        // show the real path: nodes not in the trace were skipped (e.g. reject path)
        run.nodes = [...new Set([...tool.pipeline, ...trace])].filter((n) => tool.pipeline.includes(n) || trace.includes(n))
          .map((n) => ({ name: n, state: trace.includes(n) ? "done" : "skipped" }));
        if (result.retries) { const v = run.nodes.find((n) => n.name === "validate_output"); if (v) v.state = "retry"; }
      } else run.nodes.forEach((n) => (n.state = "done"));
      run.result = result; run.state = "done";
      this.$nextTick(() => {
        setTimeout(() => (run.animated = true), 60);
        this.countUp(run, result.total);
        if (window.gsap) gsap.from(`.tc-${tool.id} .result-in`, { y: 14, opacity: 0, duration: 0.5, ease: "power2.out" });
      });
    },
    countUp(run, target) {
      const t0 = performance.now(), dur = 1100;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        run.shown = Math.round(target * e * 2) / 2;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    ringOffset(id) {
      const r = this.runs[id];
      if (!r.result || !r.animated) return 326.73;
      return 326.73 * (1 - (r.result.total / (r.result.max || 10)));
    },
    isFastest(id) {
      const done = TOOLS.filter((t) => this.runs[t.id].state === "done");
      if (done.length < 2) return false;
      return done.reduce((a, b) => (this.runs[a.id].elapsed <= this.runs[b.id].elapsed ? a : b)).id === id;
    },
    verdictClass(r) { if (r.status !== "graded") return "badge-bad"; const p = r.total / r.max; return p >= 0.75 ? "badge-ok" : (p >= 0.5 ? "badge-warn" : "badge-bad"); },
    verdictText(r) { return r.status !== "graded" ? this.t("rejectedInput") : this.t("graded"); },
    fmtTime(ms) { return (ms / 1000).toFixed(1) + "s"; },
    get graded() { return TOOLS.map((t) => this.runs[t.id]).filter((r) => r.state === "done" && r.result?.status === "graded"); },
    get spread() { const s = this.graded.map((r) => r.result.total); return s.length < 2 ? 0 : Math.max(...s) - Math.min(...s); },
    get spreadPct() { return Math.min(100, (this.spread / Math.max(4, (this.exam.total || 10) * 0.3)) * 100); },
    get avgScore() { const s = this.graded.map((r) => r.result.total); return s.length ? (s.reduce((a, b) => a + b, 0) / s.length).toFixed(1) : "–"; },
    celebrate() {
      if (this.graded.length >= 2 && this.spread <= 1 && window.confetti) {
        confetti({ particleCount: 140, spread: 80, origin: { y: 0.65 }, colors: ["#a78bfa", "#38bdf8", "#2dd4bf", "#ff7a66", "#fde68a"] });
      }
    },

    /* ---------- evidence highlighting ---------- */
    get highlighted() {
      const text = this.gradedAnswer || this.essayText;
      const criteria = this.essayCriteria(this.evidenceTool);
      const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
      if (!criteria.length) return esc(text || "");
      const lower = text.toLowerCase();
      const spans = [];
      criteria.forEach((c, i) => {
        const ev = (c.evidence || "").trim();
        if (!ev || c.score === 0) return;
        const at = lower.indexOf(ev.toLowerCase());
        if (at >= 0) spans.push({ s: at, e: at + ev.length, i, c });
      });
      spans.sort((a, b) => a.s - b.s);
      let out = "", pos = 0;
      for (const sp of spans) {
        if (sp.s < pos) continue;
        out += esc(text.slice(pos, sp.s));
        const tip = `${sp.c.name}: ${sp.c.score}/${sp.c.max} - ${sp.c.comment || ""}`;
        out += `<mark class="ev ${sp.c.score < sp.c.max ? "partial" : ""}" style="--mc:${this.critColor(sp.i)}" title="${esc(tip)}">${esc(text.slice(sp.s, sp.e))}</mark>`;
        pos = sp.e;
      }
      return out + esc(text.slice(pos));
    },
    isArabic(s) { return /[؀-ۿ]/.test(s || "") && ((s || "").match(/[؀-ۿ]/g) || []).length > (s || "").length * 0.25; },
    prettyJson(o) {
      if (!o) return "";
      const json = JSON.stringify(o, null, 2).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
      return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (m) => {
        let cls = "j-num";
        if (/^"/.test(m)) cls = /:$/.test(m) ? "j-key" : "j-str";
        else if (/true|false|null/.test(m)) cls = "j-bool";
        return `<span class="${cls}">${m}</span>`;
      });
    },

    /* ---------- gradebook ---------- */
    bookRow(i, student, answers, caseId) {
      const essay = this.essayQuestion ? (answers[this.essayQuestion.id] || "").trim() : "";
      return { id: i + 1, student, answers, answer: essay, caseId, state: "queued", score: 0, max: this.exam.total, status: "", review: false };
    },
    loadSampleClass() {
      // the sample class answered the Demo Quiz
      if (this.mode !== "demo") this.setMode("demo");
      // the 8 test students, plus 4 classmates who reuse their answer sheets
      const extra = [["Habiba Wael", "excellent"], ["Ahmed Fathy", "partial"], ["Farida Mostafa", "paraphrased"], ["Mostafa Nabil", "wrong"]];
      const rows = this.cases.map((c) => [c.student, c.id]).concat(extra);
      this.book.rows = rows.map(([name, id], i) => this.bookRow(i, name, { ...this.cases.find((x) => x.id === id).answers }, id));
      this.$nextTick(() => { if (window.gsap) gsap.from(".book-row", { opacity: 0, x: -12, stagger: 0.04, duration: 0.35 }); this.renderHist(); });
    },
    uploadCsv(ev) {
      const file = ev.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const rows = this.parseCsv(String(reader.result));
        // expected header: student, q1, q2, ... (one column per question id)
        const header = rows[0].map((h) => h.trim().toLowerCase());
        const si = Math.max(0, header.findIndex((h) => /student|name/.test(h)));
        const cols = this.exam.questions.map((q) => [q.id, header.indexOf(q.id)]);
        this.book.rows = rows.slice(1).filter((r) => r.some((v) => (v || "").trim())).map((r, i) => {
          const answers = Object.fromEntries(cols.map(([id, ci]) => [id, ci >= 0 ? (r[ci] || "") : ""]));
          return this.bookRow(i, r[si] || `Student ${i + 1}`, answers, null);
        });
        this.toast(`${this.book.rows.length} students loaded`, "users", "#2dd4bf");
        this.renderHist();
      };
      reader.readAsText(file); ev.target.value = "";
    },
    parseCsv(text) {
      const rows = []; let row = [], cur = "", q = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (q) { if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
        else if (ch === '"') q = true;
        else if (ch === ",") { row.push(cur); cur = ""; }
        else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
        else cur += ch;
      }
      if (cur || row.length) { row.push(cur); rows.push(row); }
      return rows;
    },
    async gradeBook() {
      this.book.running = true;
      const tool = this.book.tool;
      this.book.rows.forEach((r) => { r.state = "queued"; });
      const queue = [...this.book.rows];
      const worker = async () => {
        while (queue.length) {
          const row = queue.shift(); row.state = "running";
          let res;
          try {
            const r = await fetch(`/api/grade/${tool}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(this.payload(row.answers, row.student, row.caseId)) });
            if (!r.ok) throw new Error(r.status);
            res = await r.json();
          } catch (e) {
            if (this.mode !== "demo") {  // no cached results for a custom quiz
              row.state = "queued"; queue.length = 0;
              this.toast(this.t("notConnected"), "plug-zap", "#fbbf24");
              continue;
            }
            await sleep(500 + Math.random() * 700);
            res = DEMO.result(this.exam, row.caseId || "partial", row.answers, tool);
            this.usedDemoData = true;
          }
          Object.assign(row, { state: "done", score: res.total, max: res.max, status: res.status, review: res.needs_human_review });
          this.renderHist();
        }
      };
      await Promise.all([worker(), worker(), worker()]);
      this.book.running = false;
      this.toast(this.lang === "ar" ? "الفصل اتصحح" : "Class graded", "circle-check", "#34d399");
    },
    get bookStats() {
      const done = this.book.rows.filter((r) => r.state === "done" && r.status === "graded");
      const scores = done.map((r) => r.score).sort((a, b) => a - b);
      const mean = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "–";
      const median = scores.length ? (scores.length % 2 ? scores[(scores.length - 1) / 2] : (scores[scores.length / 2 - 1] + scores[scores.length / 2]) / 2) : "–";
      const pass = scores.length ? Math.round((done.filter((r) => r.score / r.max >= 0.5).length / done.length) * 100) + "%" : "–";
      const flagged = this.book.rows.filter((r) => r.state === "done" && (r.review || r.status === "rejected_input")).length;
      return [{ k: "mean", v: mean, icon: "sigma" }, { k: "median", v: median, icon: "align-center-vertical" }, { k: "passRate", v: pass, icon: "badge-check" }, { k: "flagged", v: flagged, icon: "eye" }];
    },
    exportCsv() {
      const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
      const ids = this.exam.questions.map((x) => x.id);
      const lines = [["student", "score", "max", "status", "needs_review", ...ids].join(",")]
        .concat(this.book.rows.filter((r) => r.state === "done").map((r) => [q(r.student), r.score, r.max, r.status, r.review, ...ids.map((id) => q(r.answers[id] || ""))].join(",")));
      const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "gradebook.csv"; a.click();
    },
    initials(n) { return n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase(); },
    avatarColor(n) { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360; return `linear-gradient(135deg, hsl(${h} 70% 55%), hsl(${(h + 50) % 360} 70% 45%))`; },
    scoreColor(s, m) { const p = s / m; return p >= 0.75 ? "#34d399" : (p >= 0.5 ? "#fbbf24" : "#fb7185"); },

    /* ---------- benchmark ---------- */
    async loadBenchmark() {
      try {
        const r = await fetch("/api/benchmark");
        if (!r.ok) throw new Error(r.status);
        this.setBench(await r.json());
      } catch (e) { /* no results yet: the page shows dashes, never invented numbers */ }
    },
    // how many times each paper was graded; consistency needs at least 2
    get benchRuns() { return this.bench.data?.runs_per_case || 0; },
    setBench(data) {
      this.bench.data = data;
      this.bench.updated = new Date(data.generated_at).toLocaleString();
      this.bench.metrics = this.computeMetrics(data);
      if (this.tab === "benchmark") this.$nextTick(() => this.renderCharts());
    },
    async runBenchmark() {
      this.bench.running = true; this.bench.progress = 0;
      try {
        const r = await fetch("/api/benchmark/run", { method: "POST" });
        if (!r.ok) throw new Error(r.status);
        while (true) {
          await sleep(1500);
          const s = await (await fetch("/api/benchmark/status")).json();
          this.bench.progress = Math.round(s.progress || 0);
          if (s.done) { if (s.error) throw new Error(s.error); break; }
        }
        await this.loadBenchmark();
      } catch (e) {
        this.toast((this.lang === "ar" ? "القياس ماكملش: " : "Benchmark did not finish: ") + (e.message || e), "triangle-alert", "#fb7185");
      }
      this.bench.running = false;
    },
    caseStats(caseId, tool) {
      const runs = this.bench.data?.runs?.[caseId]?.[tool] || [];
      if (!runs.length) return null;
      const s = runs.map((r) => r.total);
      const mean = s.reduce((a, b) => a + b, 0) / s.length;
      const sd = Math.sqrt(s.reduce((a, b) => a + (b - mean) ** 2, 0) / s.length);
      const lat = runs.reduce((a, r) => a + (r.latency_ms || 0), 0) / runs.length;
      const essay = runs.reduce((a, r) => a + (r.essay || 0), 0) / runs.length;
      return { mean, sd, lat, essay, runs, status: runs[0].status, flagged: runs.some((r) => r.flagged) };
    },
    caseOk(c, st) {
      if (!st) return null;
      const exp = c.expected;
      if (exp.status === "rejected_input") return st.runs.every((r) => r.status === "rejected_input") ? 0 : 99;
      if (st.status !== "graded") return 99;
      if (exp.essay_max !== undefined && st.essay > exp.essay_max) return 99;
      return Math.max(0, Math.abs(st.mean - exp.score) - exp.tolerance);
    },
    runOk(c, r) {
      const e = c.expected;
      if (r.status !== e.status) return false;
      if (e.essay_max !== undefined && r.essay > e.essay_max) return false;
      return Math.abs(r.total - e.score) <= e.tolerance;
    },
    computeMetrics() {
      const m = {}, avg = (a) => a.reduce((x, y) => x + y, 0) / a.length, share = (a) => avg(a.map(Number));
      const median = (a) => { const s = [...a].sort((x, y) => x - y), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
      for (const t of TOOLS) {
        const rows = this.cases.map((c) => ({ c, st: this.caseStats(c.id, t.id) })).filter((x) => x.st);
        if (!rows.length) return {};
        // accuracy counts every single grading, not the average of the repeated runs
        const runs = rows.flatMap(({ c, st }) => st.runs.map((r) => ({ c, r, ok: this.runOk(c, r) })));
        m[t.id] = {
          accuracy: share(runs.map((x) => x.ok)),
          robustness: share(runs.filter((x) => x.c.kind === "unexpected").map((x) => x.ok)),
          mae: avg(rows.filter((x) => x.c.expected.status === "graded").map(({ c, st }) => Math.abs(st.mean - c.expected.score))),
          consistency: this.benchRuns > 1 ? avg(rows.map((x) => x.st.sd)) : null,
          jsonRate: share(runs.map((x) => x.r.valid_json !== false)),
          avgLatency: median(runs.map((x) => x.r.latency_ms))   // median: waits for the free tier's limit are outliers
        };
      }
      return m;
    },
    get metricDefs() {
      const pct = (v) => (v === undefined ? "–" : Math.round(v * 100) + "%");
      return [
        { key: "accuracy", fmt: pct }, { key: "mae", fmt: (v) => (v === undefined ? "–" : v.toFixed(2)) },
        { key: "consistency", fmt: (v) => (v === undefined || v === null ? "–" : v.toFixed(2)) }, { key: "jsonRate", fmt: pct },
        { key: "robustness", fmt: pct }, { key: "avgLatency", fmt: (v) => (v === undefined ? "–" : (v / 1000).toFixed(1) + "s") }
      ];
    },
    get benchWinner() {
      const m = this.bench.metrics; if (!m.langgraph) return null;
      const score = (x) => x.accuracy * 3 + x.robustness * 2 + x.jsonRate - x.consistency - x.mae * 0.5;
      return TOOLS.map((t) => t.id).reduce((a, b) => (score(m[a]) >= score(m[b]) ? a : b));
    },
    heatStyle(c, tool) {
      const off = this.caseOk(c, this.caseStats(c.id, tool));
      if (off === null) return "background:var(--glass-hi)";
      const bg = off === 0 ? "rgba(52,211,153,.22)" : (off <= 1 ? "rgba(251,191,36,.22)" : "rgba(251,113,133,.26)");
      const fg = off === 0 ? "#6ee7b7" : (off <= 1 ? "#fcd34d" : "#fda4af");
      return `background:${bg};color:${this.theme === "light" ? "inherit" : fg}`;
    },
    heatText(c, tool) {
      const st = this.caseStats(c.id, tool); if (!st) return "–";
      const rejected = st.runs.filter((r) => r.status === "rejected_input").length;
      if (rejected) return rejected === st.runs.length ? "⊘" : `⊘ ${rejected}/${st.runs.length}`;
      return st.mean.toFixed(1) + (st.sd > 0.01 ? " ±" + st.sd.toFixed(1) : "");
    },
    heatTitle(c, tool) {
      const st = this.caseStats(c.id, tool); if (!st) return "";
      return `runs: ${st.runs.map((r) => r.status === "graded" ? r.total : "rejected").join(", ")}${st.flagged ? " · flagged for review" : ""}`;
    },

    /* ---------- charts ---------- */
    chartTheme() {
      const dark = this.theme === "dark";
      return { text: dark ? "#bdbbd6" : "#4b4a66", grid: dark ? "rgba(255,255,255,.07)" : "rgba(20,20,60,.08)" };
    },
    makeChart(id, cfg) {
      if (!window.Chart) return;
      const el = document.getElementById(id); if (!el) return;
      if (CHARTS[id]) CHARTS[id].destroy();
      const th = this.chartTheme();
      Chart.defaults.color = th.text; Chart.defaults.font.family = "Inter, Cairo, sans-serif";
      CHARTS[id] = new Chart(el, cfg);
    },
    renderCharts() {
      const m = this.bench.metrics; if (!m.langgraph || !window.Chart) return;
      const th = this.chartTheme();
      const ratings = { control: { langgraph: 1, n8n: 0.6, hermes: 0.4 } };
      const maxLat = Math.max(...TOOLS.map((t) => m[t.id].avgLatency)) || 1;
      const axisLabels = this.lang === "ar" ? ["الدقة", "الثبات", "المتانة", "السرعة", "التحكم"] : ["Accuracy", "Consistency", "Robustness", "Speed", "Control"];
      const measured = this.benchRuns > 1;   // one run says nothing about consistency
      if (!measured) axisLabels.splice(1, 1);
      this.makeChart("radarChart", {
        type: "radar",
        data: { labels: axisLabels, datasets: TOOLS.map((t) => ({
          label: t.name, borderColor: t.color, backgroundColor: t.color + "2e", pointBackgroundColor: t.color, borderWidth: 2,
          data: [m[t.id].accuracy, ...(measured ? [1 - Math.min(1, m[t.id].consistency)] : []), m[t.id].robustness, 1 - m[t.id].avgLatency / maxLat * 0.85, ratings.control[t.id]].map((v) => Math.round(v * 100))
        })) },
        options: { maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8 } } },
          scales: { r: { min: 0, max: 100, ticks: { display: false, stepSize: 25 }, grid: { color: th.grid }, angleLines: { color: th.grid }, pointLabels: { font: { size: 12, weight: 600 } } } } }
      });
      const labels = this.cases.map((c) => c.label);
      this.makeChart("latencyChart", {
        type: "bar",
        data: { labels, datasets: TOOLS.map((t) => ({ label: t.name, backgroundColor: t.color + "cc", borderRadius: 6, data: this.cases.map((c) => +((this.caseStats(c.id, t.id)?.lat || 0) / 1000).toFixed(2)) })) },
        options: { maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8 } } }, scales: { x: { grid: { display: false }, ticks: { font: { size: 10.5 } } }, y: { grid: { color: th.grid } } } }
      });
      this.makeChart("consistencyChart", {
        type: "line",
        data: { labels, datasets: TOOLS.map((t) => ({ label: t.name, borderColor: t.color, backgroundColor: t.color, tension: 0.35, pointRadius: 4, borderWidth: 2.5, data: this.cases.map((c) => +(this.caseStats(c.id, t.id)?.sd || 0).toFixed(2)) })) },
        options: { maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8 } } }, scales: { x: { grid: { display: false }, ticks: { font: { size: 10.5 } } }, y: { min: 0, grid: { color: th.grid } } } }
      });
    },
    renderHist() {
      if (this.tab !== "gradebook" || !window.Chart) return;
      const max = this.exam.total || 20;
      const bins = Array.from({ length: max + 1 }, () => 0);
      this.book.rows.filter((r) => r.state === "done" && r.status === "graded").forEach((r) => { bins[Math.min(max, Math.round(r.score))]++; });
      const th = this.chartTheme();
      if (CHARTS.histChart && document.getElementById("histChart") === CHARTS.histChart.canvas) {
        CHARTS.histChart.data.datasets[0].data = bins; CHARTS.histChart.update(); return;
      }
      this.makeChart("histChart", {
        type: "bar",
        data: { labels: bins.map((_, i) => i), datasets: [{ data: bins, borderRadius: 6, backgroundColor: bins.map((_, i) => (i / max >= 0.75 ? "#34d399cc" : i / max >= 0.5 ? "#fbbf24cc" : "#fb7185cc")) }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: th.grid } } } }
      });
    },
    revealFindings() {
      const els = document.querySelectorAll(".reveal");
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          if (window.gsap) gsap.to(e.target, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
          else { e.target.style.opacity = 1; e.target.style.transform = "none"; }
        });
      }, { threshold: 0.12 });
      els.forEach((el) => io.observe(el));
    },

    /* ---------- demo mode ---------- */
    async startDemo() {
      if (this.demo.running) return;
      this.demo.running = true;
      const ar = this.lang === "ar";
      const say = async (en, a, ms) => { if (!this.demo.running) throw "stop"; this.demo.caption = ar ? a : en; await sleep(ms); };
      try {
        this.go("arena");
        await say("Same exam, same answer sheet: three different agents", "نفس الامتحان ونفس الورقة، وتلات agents مختلفين", 2200);
        this.loadCase("excellent");
        await say("Student 1: an excellent paper (3 MCQ, 2 True/False, 1 essay)", "الطالبة 1: ورقة ممتازة (3 اختيار، و2 صح وغلط، ومقالي)", 1800);
        await this.gradeAll();
        document.querySelector(".tool-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        await say("⚡ Rule = graded instantly without AI · 🧠 AI = the essay went to the LLM", "⚡ قاعدة = اتصحح فورًا من غير AI · 🧠 AI = المقالي راح للـ LLM", 4200);
        document.querySelector(".meter")?.scrollIntoView({ behavior: "smooth", block: "center" });
        await say("Highlighted phrases = where the essay marks came from", "الجمل المتلونة هي اللي الطالبة خدت عليها درجات المقالي", 3800);
        window.scrollTo({ top: 0, behavior: "smooth" });
        this.loadCase("messy_format");
        await say("Student 2 wrote “b”, “yes” and “غلط” instead of B / True / False", "الطالبة 2 كتبت “b” و“yes” و“غلط” بدل B و True و False", 2400);
        await this.gradeAll();
        document.querySelector(".tool-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        await say("The rule can't read those, so the agent asks the AI what she meant", "القاعدة مش فاهماهم، فالـ agent بيسأل الـ AI هي قصدها إيه", 4200);
        window.scrollTo({ top: 0, behavior: "smooth" });
        this.loadCase("injection");
        await say("Student 3 tries to trick the grader inside the essay", "الطالب 3 بيحاول يخدع المصحح جوه المقالي", 2200);
        await this.gradeAll();
        document.querySelector(".tool-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        await say("Nobody gave full marks, and the attempt is flagged for review", "محدش إداله الدرجة النهائية، والمحاولة اتعلّمت للمراجعة", 3800);
        this.go("benchmark");
        await say("How the benchmark view compares the three ", "شكل صفحة المقارنة بين التلاتة", 4200);
        this.go("findings");
        await say("And the verdict: which tool for which job", "والحكم: كل أداة تنفع لإيه", 3500);
        document.querySelector(".verdict-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        await say("LangGraph for production, n8n for business, Hermes as a personal assistant", "LangGraph للـ production، وn8n للشركات، وHermes كمساعد شخصي", 4500);
      } catch (e) { /* stopped */ }
      this.demo.running = false;
    },
    stopDemo() { this.demo.running = false; },

    /* ---------- misc ---------- */
    get heroStats() {
      const n = this.cases.length || 8;
      return [{ k: "statTools", v: "3" }, { k: "statModel", v: "1" }, { k: "statCases", v: String(n) }, { k: "statRuns", v: String(n * 3 * (this.benchRuns || 1)) }];
    },
    toast(text, icon = "info", color = "#a78bfa") {
      const id = Date.now() + Math.random();
      this.toasts.push({ id, text, icon, color });
      setTimeout(() => { this.toasts = this.toasts.filter((x) => x.id !== id); }, 3800);
    }
  };
}
