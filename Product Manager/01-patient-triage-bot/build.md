# build.md — HIPAA Patient Triage & FAQ Bot
## Native Stack: Next.js 14, Node.js 20, PostgreSQL 16 + pgvector, Nginx (ISPConfig), PM2 — No Docker.

## 1. Set up the server (one time)
Follow `../docs/vps_setup_guide.md`: set the FQDN, install ISPConfig, create the
`bsi_db` database and user. Then install pgvector (deploy.sh does this too).

## 2. Deploy the app
```bash
git clone <repo-url> /opt/triage-bot
cd /opt/triage-bot
./deploy.sh triage-bot
```
`deploy.sh` installs Node 20, pgvector, creates the RAG tables + a
`encounters` triage table, migrates, builds, and starts PM2.

## 3. Configure the environment
```bash
cd /opt/triage-bot/app
cp .env.example .env
# DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL
```

## 4. Load the knowledge base
Convert the clinic's FAQs, intake forms, and care protocols to `.md`, put them
in `docs/training/`, then `pm2 restart triage-bot`. See `sop.md`.

## 5. Nginx + SSL
Enable Let's Encrypt and paste the proxy block from `vps_setup_guide.md`.

## Deliverables by tier
- **DIY ($97–$197):** the 4 files + video. No support.
- **DFY ($497–$997):** + custom clinic persona (name, hours, services) + data-ingestion guide + 1 week email support.
- **DFY+ ($2,500+):** + full deployment, HIPAA-minded server hardening, document ingestion, SSL, 1-hour onboarding call.
