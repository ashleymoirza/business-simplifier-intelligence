#!/usr/bin/env bash
set -euo pipefail

# HIPAA Patient Triage & FAQ Bot — native deploy (Node 20 + pgvector + PM2, no Docker)
APP_NAME="${1:-triage-bot}"
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DB_NAME="${DB_NAME:-bsi_db}"

echo "[1/7] Node.js 20 via nvm..."
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] || curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
. "$NVM_DIR/nvm.sh"
nvm install 20

echo "[2/7] Install pgvector..."
sudo apt-get update -y
sudo apt-get install -y postgresql-16-pgvector

echo "[3/7] Enable pgvector..."
sudo -u postgres psql -d "$DB_NAME" -c "CREATE EXTENSION IF NOT EXISTS vector;"

echo "[4/7] Create RAG schema (documents + chunks)..."
sudo -u postgres psql -d "$DB_NAME" <<'SQL'
CREATE TABLE IF NOT EXISTS documents (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  source TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS chunks (
  id SERIAL PRIMARY KEY,
  document_id INT REFERENCES documents(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  chunk_index INT,
  metadata JSONB,
  embedding vector(1536)
);
CREATE INDEX IF NOT EXISTS chunks_embedding_idx ON chunks USING hnsw (embedding vector_cosine_ops);
SQL

echo "[5/7] Create niche schema (triage encounters)..."
sudo -u postgres psql -d "$DB_NAME" <<'SQL'
CREATE TABLE IF NOT EXISTS encounters (
  id SERIAL PRIMARY KEY,
  patient_ref TEXT,
  chief_complaint TEXT,
  disposition TEXT,
  source_doc TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
SQL

echo "[6/7] Install deps + env..."
cd "$APP_DIR/app"
npm install
[ -f .env ] || cp .env.example .env
echo "-> edit app/.env (DATABASE_URL, DEEPSEEK_API_KEY, EMBEDDINGS_MODEL) then re-run."

echo "[7/7] Migrate + build + start with PM2..."
npx prisma migrate dev --name init || npx prisma db push
npm run build
npm install -g pm2
pm2 start npm --name "$APP_NAME" -- start
pm2 save
pm2 startup

echo "Done. Configure Nginx proxy + Let's Encrypt in ISPConfig (see build.md)."
