#!/usr/bin/env bash
set -euo pipefail

# Attorney-Client Privileged Legal Assistant — native deploy (Node 20 + pgvector + PM2, no Docker)
APP_NAME="${1:-legal-agent}"
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DB_NAME="${DB_NAME:-bsi_db}"

echo "[1/6] Node.js 20 via nvm..."
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] || curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
. "$NVM_DIR/nvm.sh"
nvm install 20

echo "[2/6] Install pgvector..."
sudo apt-get update -y
sudo apt-get install -y postgresql-16-pgvector

echo "[3/6] Enable pgvector in database..."
sudo -u postgres psql -d "$DB_NAME" -c "CREATE EXTENSION IF NOT EXISTS vector;" \
  || echo "-> DB '$DB_NAME' not local yet; run the extension after creating it in ISPConfig."

echo "[4/6] Install deps + env..."
cd "$APP_DIR/app"
npm install
[ -f .env ] || cp .env.example .env
echo "-> edit app/.env (DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL) then re-run."

echo "[5/6] Migrate (documents + chunks tables)..."
npx prisma migrate dev --name init || npx prisma db push

echo "[6/6] Build + start with PM2..."
npm run build
npm install -g pm2
pm2 start npm --name "$APP_NAME" -- start
pm2 save
pm2 startup

echo "Done. Configure Nginx proxy + Let's Encrypt in ISPConfig (see build.md)."
