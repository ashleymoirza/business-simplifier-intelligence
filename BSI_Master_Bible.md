# BSI Master Bible: Business Simplifier Intelligence
# Version: 1.0 | Date: December 2026

## 1. Core Philosophy
- **Privacy-First:** All data stays on the user's VPS.
- **Modularity:** Every agent is a collection of Markdown files.
- **Simplicity:** Deploy in under 2 hours.

## 2. The Tech Stack
- **Generator:** Hermes (via OpenRouter).
- **Runtime:** Node.js / Next.js.
- **Database:** PostgreSQL 16 (via ISPConfig or Docker).
- **AI Model:** Ollama (qwen2.5:0.5b or llama3).
- **Containerization:** Docker (Optional) or Native (via ISPConfig/PM2).

## 3. The Agent Creation Workflow
1. **Discovery:** User defines niche.
2. **Generation:** Hermes generates `agents.md`, `build.md`, `sop.md`.
3. **Assembly:** Files are zipped or pushed to Git.
4. **Delivery:** User deploys via `deploy.sh` or manual steps.

## 4. Package Definitions
(See `agents.md` in the website repo for detailed deliverables.)