const APP_VERSION = "18.0.0";
const catalog = {
  "azure-ai-quiz-01": "data/azure-ai/fundamentals-foundry.json",
  "azure-ai-quiz-02": "data/azure-ai/optimization-agents.json",
  "azure-ai-quiz-03": "data/azure-ai/mcp-orchestration-language.json",
  "caip-quiz-complet-1": "data/caip/quiz-complet-1.json",
  "caip-quiz-complet-2": "data/caip/quiz-complet-2.json",
  "spark-general": "data/spark/questions.json",
  "inar-introduction-ia": "data/inar/introduction-ia.json",
  "inar-fondamentaux-ia": "data/inar/fondamentaux-ia.json",
  "pl300-quiz-01": "data/pl300/fondamentaux-power-bi.json",
  "pl300-quiz-02": "data/pl300/modelisation-dax.json",
  "pl300-quiz-03": "data/pl300/rapports-visualisations.json"
};

// Compatibilité avec les anciens liens partagés.
// CAIP contient désormais plusieurs quiz : l’ancien lien ?quiz=caip
// affiche donc la liste des quiz au lieu de lancer directement un quiz.
const quizAliases = {
  spark: "spark-general"
};

const formations = {
  "azure-ai": {
    kicker: "Microsoft Azure • AI Apps and Agents",
    title: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    description: "Three 30-question quizzes in English covering AI fundamentals, Microsoft Foundry, model optimization, responsible AI, agent tools, orchestration, Azure Language and speech.",
    className: "inar",
    image: "assets/images/formations/inar.svg",
    imageAlt: "Artificial intelligence illustration",
    quizzes: [{ id: "azure-ai-quiz-01", kicker: "Quiz 01 • 30 questions", title: "Quiz 01 — AI Fundamentals and Microsoft Foundry", description: "AI workloads, Foundry resources and projects, agents, tools, SDKs and responsible AI." },
      { id: "azure-ai-quiz-02", kicker: "Quiz 02 • 30 questions", title: "Quiz 02 — Model Optimization, Responsible AI and AI Agents", description: "Prompt engineering, RAG, fine-tuning, responsible AI, Foundry Agent Service, custom tools, MCP and Foundry IQ." },
      { id: "azure-ai-quiz-03", kicker: "Quiz 03 • 30 questions", title: "Quiz 03 — MCP, Knowledge-Enhanced Agents and Multi-Agent Orchestration", description: "MCP and agent tools, Foundry IQ and RAG, workflows, Microsoft Agent Framework, multi-agent orchestration, Azure Language and speech." }]
  },
  caip: {
    kicker: "Artificial intelligence",
    title: "Certified Artificial Intelligence Professional (CAIP) — PECB",
    description: "Two comprehensive 40-question quizzes covering all CAIP training domains.",
    className: "caip",
    image: "assets/images/formations/caip.png",
    imageAlt: "Artificial intelligence illustration",
    quizzes: [
      {
        id: "caip-quiz-complet-1",
        kicker: "Comprehensive quiz 1 • 40 questions",
        title: "CAIP — Comprehensive assessment 1",
        description: "AI fundamentals, data, machine learning, NLP, deep learning, generative AI, vision, robotics, security, ethics and governance."
      },
      {
        id: "caip-quiz-complet-2",
        kicker: "Comprehensive quiz 2 • 40 questions",
        title: "CAIP — Comprehensive assessment 2",
        description: "A second comprehensive set covering the same core CAIP competency domains."
      }
    ]
  },
  pl300: {
    kicker: "Microsoft Power BI • PL-300",
    title: "Design and manage analytics solutions using Power BI (Microsoft PL-300)",
    description: "Three quizzes covering data preparation, semantic modeling, DAX, report design and visualization.",
    className: "pl300",
    image: "assets/images/formations/powerbi.svg",
    imageAlt: "Power BI illustration",
    quizzes: [
      { id: "pl300-quiz-01", kicker: "Quiz 01 • 20 questions", title: "Quiz 01: Power BI Fundamentals and Data Preparation", description: "Roles, tools, Microsoft Fabric, Import mode, DirectQuery, Power Query and transformations." },
      { id: "pl300-quiz-02", kicker: "Quiz 02 • 20 questions", title: "Quiz 02: Semantic Modeling, DAX and Visual Calculations", description: "Relationships, parameters, DAX, filter context, time intelligence and visual calculations." },
      { id: "pl300-quiz-03", kicker: "Quiz 03 • 20 questions", title: "Quiz 03: Power BI Report Design, Visualizations and Filters", description: "Report structure, layout, accessibility, visual selection, filters and slicers." }
    ]
  },
  inar: {
    kicker: "Artificial Intelligence — State of the Art",
    title: "State of the Art in Artificial Intelligence (AI): Concepts, Challenges, Technologies and Business Strategies",
    description: "Two quizzes covering AI fundamentals, machine learning, deep learning, LLMs, multimodality and RAG.",
    className: "inar",
    image: "assets/images/formations/inar.svg",
    imageAlt: "Artificial intelligence illustration",
    quizzes: [
      {
        id: "inar-fondamentaux-ia",
        kicker: "Quiz 01 • 20 questions",
        title: "Quiz 01: AI Fundamentals",
        description: "Definitions, applications, history, AI types, and symbolic, connectionist and hybrid approaches."
      },
      {
        id: "inar-introduction-ia",
        kicker: "Introduction to AI • 20 questions",
        title: "Introduction to Artificial Intelligence",
        description: "From the origins of AI to LLMs: narrow and general AI, AI families, machine learning, deep learning, Transformers, training, multimodality and RAG."
      }
    ]
  },
  spark: {
    kicker: "Big Data",
    title: "Apache Spark : Programming with Apache Spark — Databricks",
    description: "Assess your Apache Spark skills, core concepts and distributed application development.",
    className: "spark",
    image: "assets/images/formations/spark.png",
    imageAlt: "Apache Spark illustration",
    quizzes: [
      {
        id: "spark-general",
        kicker: "Apache Spark Quiz",
        title: "Programming with Apache Spark",
        description: "Spark architecture, DataFrames, transformations, actions, partitions and distributed processing."
      }
    ]
  }
};

const englishQuizMetadata = {
  "caip-quiz-complet-1": [
    "CAIP — Comprehensive Quiz 1",
    "40 review questions covering the main topics from CAIP Days 1–4."
  ],
  "caip-quiz-complet-2": [
    "CAIP — Comprehensive Quiz 2",
    "40 additional review questions covering the main topics from CAIP Days 1–4."
  ],
  "spark-general": [
    "Apache Spark: Programming with Apache Spark — Databricks",
    "Practice quiz on Spark, DataFrames, transformations, actions and distributed processing."
  ],
  "inar-introduction-ia": [
    "State of the Art in AI — Introduction to Artificial Intelligence",
    "20 questions on AI, its families, machine learning, deep learning, LLMs, multimodality and RAG."
  ],
  "inar-fondamentaux-ia": [
    "Quiz 01: AI Fundamentals",
    "20 questions on AI definitions, applications, history, deployment conditions, AI types and symbolic and connectionist approaches."
  ],
  "pl300-quiz-01": [
    "Quiz 01: Power BI Fundamentals and Data Preparation",
    "Roles, analytics, Power BI Desktop and Service, Microsoft Fabric, data connections, Power Query and transformations."
  ],
  "pl300-quiz-02": [
    "Quiz 02: Semantic Modeling, DAX and Visual Calculations",
    "Relationships, parameters, DAX measures, filter context, time intelligence and visual calculations."
  ],
  "pl300-quiz-03": [
    "Quiz 03: Power BI Report Design, Visualizations and Filters",
    "Report design, visual selection, layout, accessibility, filters and slicers."
  ]
};
const englishCategories = {
  "Vision par ordinateur": "Computer Vision",
  "Apprentissage non supervisé": "Unsupervised Learning",
  "Flux de travail ML": "ML Workflow",
  "Apprentissage supervisé": "Supervised Learning",
  "IA générative et vision": "Generative AI and Vision",
  "Fondamentaux de l'IA": "AI Fundamentals",
  "Apprentissage avancé": "Advanced Learning",
  "NLP moderne et LLM": "Modern NLP and LLMs",
  "Science des données": "Data Science",
  "Robotique, sécurité et gouvernance": "Robotics, Security and Governance",
  "IA générative, vision et robotique": "Generative AI, Vision and Robotics",
  "Sécurité, éthique et gouvernance": "Security, Ethics and Governance",
  "Analyse et visualisation des données": "Data Analysis and Visualization",
  "NLP classique": "Traditional NLP",
  "Apprentissage automatique": "Machine Learning",
  "Entraînement et adaptation": "Training and Adaptation",
  "Introduction à l’IA": "Introduction to AI",
  "Familles d’IA": "AI Families",
  "Concepts clés": "Key Concepts",
  "Multimodalité": "Multimodality",
  "Histoire et évolution": "History and Evolution",
  "Types d’IA et résultats attendus": "AI Types and Expected Outcomes",
  "Définition et usages de l’IA": "AI Definition and Applications",
  "Conditions de déploiement": "Deployment Conditions",
  "Approches symbolique et connexionniste": "Symbolic and Connectionist Approaches",
  "Repères historiques": "Historical Milestones",
  "Architecture Spark": "Spark Architecture",
  "Exécution distribuée": "Distributed Execution",
  "Optimisation": "Optimization",
  "Évaluation paresseuse": "Lazy Evaluation",
  "Contexte de filtre": "Filter Context",
  "Configuration du modèle sémantique": "Semantic Model Configuration",
  "Intelligence temporelle": "Time Intelligence",
  "Calculs visuels": "Visual Calculations",
  "Calculs DAX": "DAX Calculations",
  "Nettoyage et transformation": "Cleaning and Transformation",
  "Connexion, stockage et profilage": "Connection, Storage and Profiling",
  "Fondamentaux de Power BI": "Power BI Fundamentals",
  "Choix des visualisations": "Visual Selection",
  "Structure et conception des rapports": "Report Structure and Design",
  "Filtres et segments": "Filters and Slicers"
};

const state = {
  quiz: null,
  current: 0,
  score: 0,
  participant: "Participant",
  email: "",
  completedAt: null,
  answers: [],
  locked: false
};

const $ = (id) => document.getElementById(id);
const screens = [$("home-screen"), $("quiz-screen"), $("result-screen")];

function showScreen(id) {
  screens.forEach(s => s.classList.toggle("hidden", s.id !== id));
}

function params() {
  return new URLSearchParams(window.location.search);
}

function selectedQuizId() {
  const requested = params().get("quiz");
  return quizAliases[requested] || requested;
}

function selectedFormationId() {
  return params().get("formation");
}

async function init() {
  console.info(`Quizora ${APP_VERSION} loaded`);
  $("current-year").textContent = new Date().getFullYear();

  const requestedQuiz = params().get("quiz");
  const quizId = selectedQuizId();
  const formationId = selectedFormationId();

  // Ancien lien CAIP : comme la formation contient maintenant plusieurs quiz,
  // on affiche la liste de ses quiz.
  if (requestedQuiz === "caip") {
    showQuizPicker("caip");
    return;
  }

  if (quizId && catalog[quizId]) {
    await loadQuiz(quizId);
    return;
  }

  if (formationId && formations[formationId]) {
    showQuizPicker(formationId);
    return;
  }

  showFormationPicker();
}

async function loadQuiz(quizId) {
  try {
    const response = await fetch(catalog[quizId], { cache: "no-store" });
    if (!response.ok) throw new Error("Unable to load the question bank.");
    state.quiz = await response.json();
    const localized = englishQuizMetadata[quizId];
    if (localized) [state.quiz.title, state.quiz.description] = localized;
    state.quiz.questions = state.quiz.questions.map(q => ({ ...q, category: englishCategories[q.category] || q.category }));

    $("formation-picker").classList.add("hidden");
    $("formation-title").textContent = state.quiz.title;
    $("formation-description").textContent = `${state.quiz.description} • ${state.quiz.questions.length} questions`;
    $("selected-training-summary").textContent = `Selected quiz: ${state.quiz.title}`;
    $("participant-form").classList.remove("hidden");
    $("privacy-note").classList.add("hidden");
    $("load-error").classList.add("hidden");
  } catch (error) {
    $("formation-title").textContent = "Loading error";
    $("load-error").textContent = "Run the application from a web server (see README.md). Details: " + error.message;
    $("load-error").classList.remove("hidden");
  }
}

function showFormationPicker() {
  $("formation-title").textContent = "Choose a course";
  $("formation-description").textContent = "Select a course to access its quizzes and question banks.";
  $("participant-form").classList.add("hidden");

  const picker = $("formation-picker");
  picker.innerHTML = Object.entries(formations).map(([id, meta]) => `
    <a class="training-card ${meta.className}" href="?formation=${id}">
      <span class="training-icon">
        <img class="training-image" src="${escapeHtml(meta.image)}?v=4" alt="${escapeHtml(meta.imageAlt || meta.title)}" loading="eager">
      </span>
      <span class="training-content">
        <span class="training-kicker">${escapeHtml(meta.kicker)}</span>
        <h2 class="training-title">${escapeHtml(meta.title)}</h2>
        <span class="training-description">${escapeHtml(meta.description)}</span>
        <span class="quiz-count">${meta.quizzes.filter(q => q.id).length} ${meta.quizzes.filter(q => q.id).length > 1 ? "quizzes available" : "quiz available"}${meta.quizzes.some(q => !q.id) ? " • more quizzes coming soon" : ""}</span>
      </span>
      <span class="training-arrow" aria-hidden="true">→</span>
    </a>
  `).join("");
  picker.classList.remove("hidden");
  $("privacy-note").classList.remove("hidden");
}

function showQuizPicker(formationId) {
  const formation = formations[formationId];
  $("formation-title").textContent = formation.title;
  $("formation-description").textContent = `${formation.quizzes.filter(q => q.id).length} of ${formation.quizzes.length} quizzes available`;
  $("participant-form").classList.add("hidden");

  const picker = $("formation-picker");
  picker.innerHTML = `
    <a class="back-link" href="${window.location.pathname}">← All courses</a>
    ${formation.quizzes.map((quiz, index) => `
      <${quiz.id ? "a" : "div"} class="quiz-choice-card ${formation.className} ${quiz.id ? "" : "quiz-coming-soon"}" ${quiz.id ? `href="?quiz=${encodeURIComponent(quiz.id)}"` : `aria-disabled="true"`}>
        <span class="quiz-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="training-content">
          <span class="training-kicker">${escapeHtml(quiz.kicker)}</span>
          <h2 class="training-title">${escapeHtml(quiz.title)}</h2>
          <span class="training-description">${escapeHtml(quiz.description)}</span>
        </span>
        <span class="training-arrow" aria-hidden="true">${quiz.id ? "→" : "Coming soon"}</span>
      </${quiz.id ? "a" : "div"}>
    `).join("")}
  `;
  picker.classList.remove("hidden");
  $("privacy-note").classList.remove("hidden");
}

function startQuiz() {
  if (!state.quiz) return;

  const nameInput = $("participant-name");
  const emailInput = $("participant-email");
  const error = $("participant-error");
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  error.classList.add("hidden");
  error.textContent = "";

  if (!name) {
    error.textContent = "Please enter your name or ID.";
    error.classList.remove("hidden");
    nameInput.focus();
    return;
  }

  if (!email || !emailInput.checkValidity()) {
    error.textContent = "Please enter a valid email address.";
    error.classList.remove("hidden");
    emailInput.focus();
    return;
  }

  state.participant = name;
  state.email = email;
  state.current = 0;
  state.score = 0;
  state.answers = [];
  state.completedAt = null;
  state.locked = false;
  showScreen("quiz-screen");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  state.locked = false;
  $("next-btn").classList.add("hidden");
  const q = state.quiz.questions[state.current];
  $("progress-text").textContent = `Question ${state.current + 1} / ${state.quiz.questions.length}`;
  $("answer-progress").textContent = `Answers recorded: ${state.answers.length} / ${state.quiz.questions.length}`;
  $("progress-bar").style.width = `${(state.current / state.quiz.questions.length) * 100}%`;
  $("question-category").textContent = q.category || "Question";
  $("question-text").textContent = q.question;

  const answers = $("answers");
  answers.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => chooseAnswer(index));
    answers.appendChild(btn);
  });
}

function chooseAnswer(index) {
  if (state.locked) return;
  state.locked = true;

  const q = state.quiz.questions[state.current];
  const correct = index === q.correctIndex;
  if (correct) state.score++;
  state.answers.push({ questionId: q.id, chosenIndex: index, correct });

  // Pendant le quiz, aucune indication ne révèle si la réponse est correcte.
  // La réponse choisie est seulement mise en évidence de façon neutre.
  document.querySelectorAll(".answer-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === index) btn.classList.add("selected");
  });

  $("answer-progress").textContent = `Answers recorded: ${state.answers.length} / ${state.quiz.questions.length}`;
  $("next-btn").textContent = state.current === state.quiz.questions.length - 1 ? "Finish quiz" : "Next question";
  $("next-btn").classList.remove("hidden");
}

function nextQuestion() {
  if (state.current < state.quiz.questions.length - 1) {
    state.current++;
    renderQuestion();
  } else {
    showResult();
  }
}

function categoryStats() {
  const stats = new Map();
  state.quiz.questions.forEach((q, i) => {
    const category = q.category || "Other";
    if (!stats.has(category)) stats.set(category, { total: 0, correct: 0 });
    const item = stats.get(category);
    item.total += 1;
    if (state.answers[i]?.correct) item.correct += 1;
  });
  return [...stats.entries()].map(([category, values]) => ({
    category,
    total: values.total,
    correct: values.correct,
    percent: Math.round((values.correct / values.total) * 100)
  }));
}

function showResult() {
  showScreen("result-screen");
  state.completedAt = new Date();
  const total = state.quiz.questions.length;
  const percent = Math.round((state.score / total) * 100);
  $("participant-result").textContent = `${state.participant} — ${state.quiz.title}`;
  $("final-score").textContent = `${state.score} / ${total}`;
  $("final-message").textContent = `${percent}% correct answers. ${messageFor(percent)}`;
  $("result-meta").innerHTML = `
    <span><strong>Participant:</strong> ${escapeHtml(state.participant)}</span>
    <span><strong>Email:</strong> ${escapeHtml(state.email)}</span>
    <span><strong>Date:</strong> ${escapeHtml(formatDateTime(state.completedAt))}</span>
  `;

  $("theme-breakdown").innerHTML = `
    <h2>Results by topic</h2>
    <div class="theme-grid">
      ${categoryStats().map(item => `
        <div class="theme-stat">
          <strong>${escapeHtml(item.category)}</strong>
          <span>${item.correct} / ${item.total} • ${item.percent}%</span>
        </div>
      `).join("")}
    </div>
  `;
  $("pdf-error").classList.add("hidden");

  const review = $("review");
  review.innerHTML = "<h2>Detailed answer review</h2>";
  state.quiz.questions.forEach((q, i) => {
    const a = state.answers[i];
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `
      <h3>${i + 1}. ${escapeHtml(q.question)}</h3>
      <p class="${a.correct ? "review-ok" : "review-ko"}">${a.correct ? "✓ Correct answer" : "✗ Incorrect answer"}</p>
      <p><strong>Your answer:</strong> ${escapeHtml(q.options[a.chosenIndex])}</p>
      <p><strong>Correct answer:</strong> ${escapeHtml(q.options[q.correctIndex])}</p>
      <p><strong>Explanation:</strong> ${escapeHtml(q.correction)}</p>`;
    review.appendChild(div);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function formatDateTime(date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeStyle: "short"
  }).format(date);
}

function sanitizeFilename(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70) || "participant";
}

function wrapPdfText(text, maxChars = 92) {
  const paragraphs = String(text).replace(/\r/g, "").split("\n");
  const lines = [];
  paragraphs.forEach((paragraph, paragraphIndex) => {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (!words.length) {
      lines.push("");
    } else {
      let line = "";
      words.forEach(word => {
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length <= maxChars) {
          line = candidate;
        } else {
          if (line) lines.push(line);
          if (word.length > maxChars) {
            for (let i = 0; i < word.length; i += maxChars) lines.push(word.slice(i, i + maxChars));
            line = "";
          } else {
            line = word;
          }
        }
      });
      if (line) lines.push(line);
    }
    if (paragraphIndex < paragraphs.length - 1) lines.push("");
  });
  return lines;
}

function win1252Byte(char) {
  const code = char.codePointAt(0);
  if (code <= 0x7F || (code >= 0xA0 && code <= 0xFF)) return code;
  const map = {
    0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84,
    0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88,
    0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
    0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93,
    0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
    0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
    0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
  };
  return map[code] ?? 0x3F;
}

function pdfHex(text) {
  let hex = "";
  for (const char of String(text)) {
    hex += win1252Byte(char).toString(16).padStart(2, "0").toUpperCase();
  }
  return `<${hex}>`;
}

function makePdfDocument(pages) {
  const objects = [];
  const pageIds = pages.map((_, i) => 5 + i * 2);
  objects[1] = `<< /Type /Catalog /Pages 2 0 R >>`;
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`;
  objects[3] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;
  objects[4] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`;

  pages.forEach((content, index) => {
    const pageId = 5 + index * 2;
    const contentId = pageId + 1;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
  });

  let pdf = "%PDF-1.4\n%Quizora\n";
  const offsets = [0];
  for (let id = 1; id < objects.length; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += "0000000000 65535 f \n";
  for (let id = 1; id < objects.length; id++) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new TextEncoder().encode(pdf);
}

function buildResultPdf() {
  const total = state.quiz.questions.length;
  const percent = Math.round((state.score / total) * 100);
  const completedAt = state.completedAt || new Date();
  const pages = [];
  let commands = [];
  let y = 790;
  const left = 48;
  const lineHeight = 12;

  function textLine(text, options = {}) {
    const { font = "F1", size = 9.5, indent = 0, gapAfter = 0 } = options;
    if (y < 55) newPage();
    commands.push(`BT /${font} ${size} Tf ${left + indent} ${y} Td ${pdfHex(text)} Tj ET`);
    y -= lineHeight;
    y -= gapAfter;
  }

  function wrapped(text, options = {}) {
    const { maxChars = 92, ...rest } = options;
    wrapPdfText(text, maxChars).forEach(line => textLine(line || " ", rest));
  }

  function newPage() {
    if (commands.length) pages.push(commands.join("\n"));
    commands = [];
    y = 790;
    commands.push(`BT /F2 9 Tf ${left} 815 Td ${pdfHex("Quizora - Results report")} Tj ET`);
    commands.push(`BT /F1 8 Tf 440 815 Td ${pdfHex(`Page ${pages.length + 1}`)} Tj ET`);
  }

  newPage();
  textLine("QUIZORA", { font: "F2", size: 18, gapAfter: 4 });
  textLine("Individual results report", { font: "F2", size: 14, gapAfter: 10 });
  wrapped(`Course / quiz: ${state.quiz.title}`, { font: "F2", size: 10.5, gapAfter: 3, maxChars: 82 });
  wrapped(`Participant: ${state.participant}`, { size: 10 });
  wrapped(`Email address: ${state.email}`, { size: 10 });
  wrapped(`Date: ${formatDateTime(completedAt)}`, { size: 10, gapAfter: 5 });
  textLine(`Final score: ${state.score} / ${total} (${percent} %)`, { font: "F2", size: 13, gapAfter: 3 });
  wrapped(messageFor(percent), { size: 10, gapAfter: 8 });
  textLine("Results by topic", { font: "F2", size: 12, gapAfter: 4 });
  categoryStats().forEach(item => {
    wrapped(`${item.category} : ${item.correct} / ${item.total} (${item.percent} %)`, { size: 9.2, indent: 8, maxChars: 86 });
  });
  y -= 5;
  textLine("Detailed answers", { font: "F2", size: 13, gapAfter: 7 });

  state.quiz.questions.forEach((q, i) => {
    const answer = state.answers[i];
    if (y < 150) newPage();
    wrapped(`${i + 1}. ${q.question}`, { font: "F2", size: 10, maxChars: 84, gapAfter: 2 });
    textLine(answer.correct ? "Result: Correct answer" : "Result: Incorrect answer", { font: "F2", size: 9.5 });
    wrapped(`Your answer: ${q.options[answer.chosenIndex]}`, { size: 9.2, indent: 10, maxChars: 88 });
    wrapped(`Correct answer: ${q.options[q.correctIndex]}`, { size: 9.2, indent: 10, maxChars: 88 });
    wrapped(`Explanation: ${q.correction}`, { size: 9.2, indent: 10, maxChars: 88, gapAfter: 8 });
  });

  if (commands.length) pages.push(commands.join("\n"));
  return makePdfDocument(pages);
}

function downloadResultPdf() {
  const error = $("pdf-error");
  error.classList.add("hidden");
  error.textContent = "";

  try {
    if (!state.quiz || state.answers.length !== state.quiz.questions.length) {
      throw new Error("Complete the quiz before generating the report.");
    }

    const pdfBytes = buildResultPdf();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const quizName = sanitizeFilename(state.quiz.title);
    const participantName = sanitizeFilename(state.participant);
    const date = (state.completedAt || new Date()).toISOString().slice(0, 10);
    link.href = url;
    link.download = `quizora-${quizName}-${participantName}-${date}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch (err) {
    console.error(err);
    error.textContent = `Unable to generate the PDF: ${err.message}`;
    error.classList.remove("hidden");
  }
}

function messageFor(percent) {
  if (percent >= 80) return "Excellent understanding of the topics covered.";
  if (percent >= 60) return "Good understanding, with a few areas to strengthen.";
  return "Review several topics before moving on.";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

$("start-btn").addEventListener("click", startQuiz);
$("participant-name").addEventListener("keydown", e => { if (e.key === "Enter") $("participant-email").focus(); });
$("participant-email").addEventListener("keydown", e => { if (e.key === "Enter") startQuiz(); });
$("next-btn").addEventListener("click", nextQuestion);
$("restart-btn").addEventListener("click", startQuiz);
$("pdf-btn").addEventListener("click", downloadResultPdf);
$("home-btn").addEventListener("click", () => { window.location.href = window.location.pathname; });

init();
