# Product Manager — BSI Persona Catalog & Framework Guide
# Business Simplifier Intelligence | December 2026

This folder is the **product catalog**: 10 packaged persona products, each ready
to sell under the three-tier model (DIY, DFY, DFY+).

## What's inside

Each persona has its own folder with the 4 key files:

| File | What it is |
|------|-----------|
| `agents.md` | The agent's persona, DeepSeek system prompt, RAG context, guardrails |
| `build.md` | Niche-specific deployment guide + the DIY/DFY/DFY+ deliverables |
| `sop.md` | End-user guide, including how to refresh the knowledge base |
| `deploy.sh` | One-shot setup script — installs pgvector, creates the RAG + niche database schema, starts via PM2 |

## The 10 personas

1. HIPAA Patient Triage & FAQ Bot — private clinics
2. Attorney-Client Privileged Legal Assistant — SME law firms
3. POPIA Listing & CMA Bot — real estate agencies
4. Private Wealth & Client Query Bot — financial advisors
5. HR Policy & Handbook Assistant — SMBs
6. Confidential Contract & Tender Review Bot — construction/procurement
7. Accounting & Tax FAQ Bot — accounting firms
8. Tenant & Lease Assistant — property managers
9. Insurance Policy & Claims Triage Bot — insurance brokers
10. Student Records & Admissions Assistant — private schools

## How to use the framework (step by step)

**1. Pick the persona** closest to the client's niche.

**2. Customize `agents.md`** — replace the placeholders (`{Company Name}`,
`{Agency Name}`, etc.) with the client's name and details. Everything else
stays as-is; the persona, prompt, and guardrails are already written.

**3. Collect the client's documents** — PDFs, policies, listings, precedents,
whatever they want the agent to know. Convert them to Markdown (`.md`).

**4. Deploy** — hand the client `build.md` (to do it themselves) or run
`deploy.sh` for them (DFY+). The script sets up the server, the RAG database,
and a niche-specific table, then starts the agent.

**5. Load the knowledge base** — drop the `.md` files into `docs/training/`
and restart the agent (see `sop.md`).

**6. Deliver by tier:**

| Tier | You ship |
|------|----------|
| DIY ($97–$197) | The 4 files + a video. No support. |
| DFY ($497–$997) | + custom persona + data-ingestion guide + 1 week support. |
| DFY+ ($2,500+) | + you load the documents, deploy, set up SSL, and run a 1-hour onboarding call. |

## Reference

- `../docs/BSI_Master_Bible.md` — the master rules (stack, packages, RAG).
- `../docs/bsi_setup_tutorial.md` — the full infrastructure walkthrough.
- `../docs/rag_standards.md` — chunking, metadata, hybrid search rules.
- `../Business Development/BSI BD.md` — the market research behind these 10.
