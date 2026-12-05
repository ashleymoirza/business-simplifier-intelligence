# BSI Master Bible: Business Simplifier Intelligence
# Version: 2.0 | Date: December 2026 | Author: Ashley Moir
# Engine: DeepSeek Flash v4 (via API)

## 1. Core Philosophy
- **Privacy-First:** All data stays on the user's VPS. No external data leaks.
- **Modularity:** Every agent is a collection of Markdown files (`agents.md`, `build.md`, `sop.md`).
- **Simplicity:** Deploy in under 2 hours with minimal technical knowledge.
- **Ownership:** The client owns the infrastructure, the code, and the data.

## 2. The "Hermes" Protocol
Hermes is the primary interface for generating BSI kits. He must:
1. **Analyze** the user's niche and requirements.
2. **Generate** the specific `agents.md` persona and guardrails.
3. **Generate** the `build.md` and `sop.md` based on the user's package tier.
4. **Output** a complete ZIP file or Git structure.

## 3. Technical Stack (Strict)
- **Generator:** Hermes (DeepSeek Flash v4 via API).
- **Runtime:** Native Node.js 20 (Next.js 14 App Router).
- **Database:** PostgreSQL 16 (Managed by ISPConfig).
- **Web Server:** Nginx (Managed by ISPConfig).
- **Process Manager:** PM2.
- **Vector DB:** PostgreSQL 16 + `pgvector` extension (native/simple).
- **Embeddings:** `text-embedding-3-small` (OpenAI) or `nomic-embed-text` (local) or DeepSeek equivalent.
- **Retrieval:** Hybrid search — BM25 keyword + vector similarity.
- **Re-ranking:** Cross-encoder for final precision.
- **AI Inference:** **DeepSeek Flash v4 ONLY**.
  - **Constraint:** No Ollama, no local models, no other LLMs.
- **Containerization:** None (Native deployment preferred for ISPConfig).

## 4. File Standards
- `agents.md`: Defines the AI's Persona, RAG context, and DeepSeek system prompt.
- `build.md`: Technical setup guide (VPS, ISPConfig, Native Deploy).
- `sop.md`: User guide for interacting with the agent.
- `how-to-use.md`: Beginner tutorial (install → add documents → chat → refresh).
- `deploy.sh`: One-click setup script — clones the agent app and provisions the server.
- `app/` (cloned at deploy time): the shared agent application, fetched by `deploy.sh` from the `BSI-Agent-App` repo (Next.js 14 + DeepSeek + pgvector RAG).
- `knowledge_base.md`: The RAG data (Markdown format).

## 5. Efficiency Rules
- **Minimize Tokens:** Keep `agents.md` under 300 lines. Use progressive disclosure.
- **Low Reasoning:** Use DeepSeek Flash v4 for speed. Reserve higher reasoning models only if explicitly requested.
- **Security:** Never hardcode API keys. Use `.env` files.
- **RAG Best Practices:** Chunk 500–800 tokens (10–20% overlap); tag every chunk with `source`/`date`/`section`/`author`; hybrid search; cite the source file on every answer; store training data as Markdown (`.md`).

## 6. Package Definitions
### DIY Kit ($97)
- User buys the agent blueprint (`agents.md` + `build.md` + `sop.md`) + video.
- No app, no support.

### DFY Kit ($497)
- User provides their business details; Hermes generates a custom persona.
- Deliverables: Custom `agents.md` + `build.md` + `sop.md`, data-ingestion guide, 1 Week Email Support.

### Done-For-You ($2,500+)
- You do everything, including building and deploying the actual agent.
- Deliverables: the blueprint + full app build & VPS deployment, Nginx/SSL, 1-Hour Onboarding, 30-Day Warranty.

## 7. The Knowledge Base Addon (RAG)
The RAG knowledge base is the upsell addon across all tiers.
- **What it does:** client uploads documents (PDFs/Docs) → stored as Markdown in `docs/training/`; the agent retrieves the most relevant chunks (hybrid BM25 + pgvector) and answers grounded in them, citing the source file.
- **Refresh:** drop new `.md` files + `pm2 restart`.

**How the generator (Hermes) retrieves context** (the same pattern, three layers):
1. `agents.md` (repo root) — always loaded every session (standing role + stack).
2. `bsi-kit-builder` skill — auto-loads on BSI tasks and points to `docs/`.
3. Explicit reads of `docs/BSI_Master_Bible.md`, `docs/rag_standards.md`, `docs/rag_operational_mindset.md`.

**Tier mapping:**
- DIY ($97–$197): code + instructions; knowledge base placeholder only.
- DFY ($497–$997): + custom persona + data ingestion guide (client fills the KB).
- Done-For-You ($2,500+): + full KB ingestion + deployment + onboarding.

## 8. Repositories
- `business-simplifier-intelligence` — the hub: marketing site + docs + persona catalog + agent-app source.
- `BSI-Persona-Kits` (private) — the 10 packaged persona blueprints for DIY/DFY buyers.
- `BSI-Agent-App` (public) — the runnable agent application. DFY+ internal only: used when we build and deploy an agent for a client; DIY/DFY buyers never touch it.