# Quizora v18 — English interface

Five courses and eleven quizzes. All original question banks are preserved. The interface, course and quiz metadata, topic labels, results and PDF report headings are in English. Questions, answer options and explanations retain their original languages.

## Azure AI Apps and Agents Developer Associate

Three English practice quizzes, each with 30 questions and detailed final explanations:

- Quiz 01 — AI Fundamentals and Microsoft Foundry: `?quiz=azure-ai-quiz-01`
- Quiz 02 — Model Optimization, Responsible AI and AI Agents: `?quiz=azure-ai-quiz-02`
- Quiz 03 — MCP, Knowledge-Enhanced Agents and Multi-Agent Orchestration: `?quiz=azure-ai-quiz-03`

Course selection: `?formation=azure-ai`. The new question bank is `data/azure-ai/mcp-orchestration-language.json`.

## Run locally

```bash
python -m http.server 8080
```

Open http://localhost:8080/ in a browser.

## Deploy to Azure Static Web Apps

Copy the contents of this archive into the existing repository root. Preserve the existing `.github` workflow and Azure configuration. Commit to the deployment branch. No build or API is required.

All existing course and quiz URL identifiers are unchanged.

## Privacy and quiz behavior

Participant details and answers stay in browser memory. Answers are locked after selection; scores and explanations are displayed only after completion. The individual PDF is generated locally. Question banks are publicly accessible on a static host; this is not a secure examination system.

Version: 18.0.0
