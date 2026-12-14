# Quizora v16 — English interface

Five courses and nine quizzes. All original question banks are preserved. The interface, course and quiz metadata, topic labels, results and PDF report headings are in English. Questions, answer options and explanations retain their original languages.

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

Version: 16.0.0
