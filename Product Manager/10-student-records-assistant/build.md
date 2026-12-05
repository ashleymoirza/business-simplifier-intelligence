# build.md — Student Records & Admissions Assistant
## Stack (native): Next.js 14, Node.js 20, PostgreSQL 16 + pgvector, Nginx (ISPConfig), PM2 — no Docker.

## How this agent gets built and deployed
This file is a reference guide. The actual build and deployment is done in the
**DFY+** tier (we handle it for you). DIY and DFY buyers receive this blueprint
so they (or a developer) can see exactly what's involved.

1. **Server** — Ubuntu 22.04/24.04 VPS with ISPConfig (web, database, SSL).
2. **Database** — PostgreSQL 16 + pgvector, for searching the knowledge base.
3. **App** — a Next.js 14 chat interface calling the DeepSeek Flash v4 API.
4. **Knowledge base** — admissions guides and school policies stored as Markdown, searched with pgvector.
5. **Niche data** — a `enrollments` table to hold admissions and enrollment records.
6. **Runtime** — the app runs under PM2 and is served over HTTPS via Nginx.

## Deliverables by tier
- **DIY ($97):** this blueprint (`agents.md` + `build.md` + `sop.md`) + video. No support.
- **DFY ($497):** + a custom persona written for your school + data-ingestion guide + 1 week email support.
- **DFY+ ($2,500+):** + we build and deploy the working agent on your server, load your documents, set up SSL, and run a 1-hour onboarding call.
