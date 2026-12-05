# build.md — Student Records & Admissions Assistant
## Native Stack: Next.js 14, Node.js 20, PostgreSQL 16 + pgvector, Nginx (ISPConfig), PM2 — No Docker.

## 1. Set up the server (one time)
Follow `../docs/vps_setup_guide.md`: FQDN, ISPConfig install, create the `bsi_db`
database and user. `deploy.sh` also installs pgvector.

## 2. Deploy the app
```bash
git clone <repo-url> /opt/admissions-bot
cd /opt/admissions-bot
./deploy.sh admissions-bot
```
`deploy.sh` installs Node 20, pgvector, creates the RAG tables + an
`enrollments` table, migrates, builds, and starts PM2.

## 3. Configure the environment
```bash
cd /opt/admissions-bot/app
cp .env.example .env
# DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL
```

## 4. Load the knowledge base
Convert admissions guides, fee schedules, and policies to `.md`, put them in
`docs/training/`, then `pm2 restart admissions-bot`. See `sop.md`.

## 5. Nginx + SSL
Enable Let's Encrypt and paste the proxy block from `vps_setup_guide.md`.

## Deliverables by tier
- **DIY ($97–$197):** the 4 files + video. No support.
- **DFY ($497–$997):** + custom school persona + document-ingestion guide + 1 week email support.
- **DFY+ ($2,500+):** + full deployment, student-data hardening, document ingestion, SSL, 1-hour onboarding call.
