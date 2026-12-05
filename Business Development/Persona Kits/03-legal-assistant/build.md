# build.md — Attorney-Client Privileged Legal Assistant
## Native Stack: Next.js 14, Node.js 20 (nvm), PostgreSQL 16 + pgvector, Nginx (ISPConfig), PM2 — No Docker.

ISPConfig setup (FQDN, one-command installer, database creation, Nginx proxy, Let's Encrypt) is in `vps_setup_guide.md` (website repo).

## 1. Deploy the App
```bash
git clone <repo-url> /opt/legal-agent
cd /opt/legal-agent/app
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm install 20
npm install
```

## 2. Enable pgvector (RAG)
```bash
sudo apt-get install -y postgresql-16-pgvector
sudo -u postgres psql -d bsi_db -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

## 3. Configure Environment
```bash
cp .env.example .env   # set DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL
```

## 4. Migrate + Start
```bash
npx prisma migrate dev --name init
npm run build
npm install -g pm2
pm2 start npm --name "legal-agent" -- start
pm2 save && pm2 startup
```

## 5. Nginx + SSL
Enable Let's Encrypt and paste the Nginx proxy block from `vps_setup_guide.md` (proxies `127.0.0.1:3000`).
Live at `https://legal.yourdomain.com`.
