# BSI Agent Kit — Step-by-Step Build Tutorial
# Business Simplifier Intelligence | Version 1.0 | December 2026

This tutorial walks you through building a complete, private, self-hosted AI
agent from scratch using the BSI stack. Follow it top to bottom; by the end you
have a deployable kit.

---

## What You'll Build

A 4-file kit that produces a working private AI agent for a client:

| File | Purpose |
|------|---------|
| `agents.md` | The agent's persona, DeepSeek system prompt, and RAG context (the "brain") |
| `build.md` | Native deployment guide (the "builder") |
| `sop.md` | End-user guide, including how to refresh the knowledge base (the "manual") |
| `deploy.sh` | One-shot deploy script — installs pgvector, sets up the DB, starts via PM2 |

Stack (strict — nothing else): Next.js 14, Node.js 20 (nvm), PostgreSQL 16 +
pgvector, Nginx (ISPConfig), PM2, DeepSeek Flash v4. No Docker, no local models.

---

## Prerequisites

- A persona chosen from `Business Development/BSI BD.md` (or a new niche).
- The standards files in `docs/` (these are your source of truth — read them first).
- A VPS with ISPConfig installed (see `docs/vps_setup_guide.md`).

---

## Step 1 — Discovery (define the persona)

For each agent, answer four questions before writing anything:

1. **Name** — what is the agent called? (e.g. "HR Policy & Handbook Assistant")
2. **Niche** — who is it for? (e.g. SMBs with staff)
3. **Primary goal** — what does it answer? (e.g. leave, benefits, policy)
4. **Privacy reason** — why can't they use public ChatGPT? (e.g. employee PII)

Write the answers down. They drive every file that follows.

---

## Step 2 — Load the standards

Read these before generating anything (they are the rules you must not break):

- `docs/BSI_Master_Bible.md` — stack, package tiers, RAG rules.
- `docs/rag_standards.md` — chunking, metadata, hybrid search, grounding.
- `docs/rag_operational_mindset.md` — hard tech boundaries (DeepSeek only, pgvector, native).

If you are generating kits inside Hermes, the `bsi-kit-builder` skill does this
step for you automatically.

---

## Step 3 — Generate the 4 files

Create a folder for the persona, e.g. `Business Development/Persona Kits/<nn>-<name>/`,
then write each file.

### 3.1 `agents.md` (the brain)

Must contain, in order:

1. **Role Definition** — persona, audience, tone, primary goal (from Step 1).
2. **System Prompt** — the DeepSeek Flash v4 prompt template.
3. **RAG Context** — this exact block is mandatory:

```markdown
## RAG Context
You have access to the following documents. Always ground your answers in these documents. If the answer is not in the documents, state: "I don't have that information in my current training data."

Documents:
- {retrieved_chunks}
```

4. **Guardrails** — privacy, scope, accuracy (cite the source), escalation.

### 3.2 `build.md` (the builder)

Native stack only. Include:
1. Clone the repo to `/opt/<agent>`.
2. Install Node 20 via nvm.
3. Install pgvector: `sudo apt-get install -y postgresql-16-pgvector`.
4. Enable the extension: `CREATE EXTENSION IF NOT EXISTS vector;`.
5. Configure `.env` (DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL).
6. Migrate, build, and start with PM2.
7. Nginx proxy + Let's Encrypt in ISPConfig.

### 3.3 `sop.md` (the manual)

Include a "Update / Refresh RAG Data" section telling the client:
1. Convert the PDF to Markdown (`pandoc file.pdf -o file.md`).
2. Upload to `docs/training/`.
3. Restart: `pm2 restart <agent>`.

### 3.4 `deploy.sh` (the one-shot script)

Must do, in order:
1. Install Node 20 (nvm).
2. Install `postgresql-16-pgvector`.
3. `CREATE EXTENSION IF NOT EXISTS vector;` in the database.
4. `npm install` + copy `.env.example` to `.env`.
5. Run migrations.
6. Build and start with PM2 (`pm2 start npm --name "<agent>" -- start`).

Then `chmod +x deploy.sh`.

Working examples already exist in `Business Development/Persona Kits/` — copy one
as a starting point instead of writing from blank.

---

## Step 4 — Set up RAG (knowledge base)

The RAG addon is what lets the agent answer from the client's own data.

1. **Ingest data** — client documents (PDFs/Docs) become Markdown files in `docs/training/`.
2. **Chunking** — split into 500–800 token chunks with 10–20% overlap (one `##` heading = one chunk).
3. **Metadata** — every chunk tagged with `source`, `date`, `section`, `author`.
4. **Embeddings** — `text-embedding-3-small` (OpenAI) or `nomic-embed-text` (local) or DeepSeek equivalent.
5. **Retrieval** — hybrid search (BM25 keyword + pgvector similarity), re-ranked with a cross-encoder.
6. **Refresh** — drop new `.md` files and `pm2 restart`.

---

## Step 5 — Deploy (native)

1. Set the VPS FQDN (`hostnamectl set-hostname agent.yourdomain.com`).
2. Install ISPConfig (one-command installer — see `docs/vps_setup_guide.md`).
3. Create the PostgreSQL database + user in ISPConfig.
4. Run `./deploy.sh` on the VPS.
5. Enable Let's Encrypt + paste the Nginx proxy block in ISPConfig.

The agent is now live at `https://agent.yourdomain.com`.

---

## Step 6 — Deliver by tier

| Tier | What you ship |
|------|---------------|
| DIY ($97–$197) | Code + instructions + video. Knowledge base is a placeholder. No support. |
| DFY ($497–$997) | + custom persona + data ingestion guide. 1 week email support. |
| Done-For-You ($2,500+) | + full KB ingestion + deployment + Nginx/SSL + 1-hour onboarding + warranty. |

Zip the kit folder, or push it to a per-client Git repo.

---

## Step 7 — Verify

Before you call it done, check every item:

- [ ] `agents.md` contains the mandatory RAG Context block.
- [ ] `build.md` is native-only (no Docker, no Ollama).
- [ ] `deploy.sh` installs pgvector and enables the `vector` extension.
- [ ] `sop.md` explains how to refresh the knowledge base.
- [ ] No real API keys or passwords anywhere (use `.env.example` placeholders).
- [ ] `deploy.sh` is executable (`chmod +x`).
- [ ] The site loads over HTTPS after deploy.

---

## Quick Reference Checklist

1. Pick the persona (name, niche, goal, privacy reason).
2. Read `docs/` standards.
3. Write `agents.md` (persona + prompt + RAG Context + guardrails).
4. Write `build.md` (native + pgvector).
5. Write `sop.md` (incl. RAG refresh steps).
6. Write `deploy.sh` (pgvector + DB + PM2) and `chmod +x`.
7. Set up RAG ingestion (`docs/training/` as Markdown).
8. Deploy via ISPConfig + PM2.
9. Deliver per tier.
10. Verify against the checklist above.
