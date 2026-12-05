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

Part 3: The Ideal File Structure for the BSI Agent
This is what Hermes generates for every client. It’s clean, modular, and ready for native deployment.

text

Copy
[agent-name]/
├── agents.md              # The Brain: Persona, Guardrails, RAG Config
├── build.md               # The Builder: VPS & ISPConfig Setup Guide
├── sop.md                 # The User: How to use the chat interface
├── knowledge_base.md      # The Data: RAG training data
├── docker-compose.yml     # (Optional: Only if user prefers Docker)
├── app/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx   # Landing Page
│   │   │   └── api/chat/route.ts # DeepSeek API Integration
│   │   └── lib/
│   │       └── deepseek.ts # API Client
│   ├── .env.example
│   └── package.json
└── docs/
    └── training/
        └── data.md        # Additional training context