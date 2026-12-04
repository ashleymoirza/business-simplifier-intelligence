#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# BSI Kit — Deploy Hermes: The Self-Improving AI
# Version: 1.0 | December 2026
#
# This script is the "secret sauce." It automates the entire
# deployment of a Hermes AI Agent Kit onto a fresh Ubuntu VPS.
#
# Usage:
#   bash deploy.sh                    # Standard DIY deployment
#   bash deploy.sh --ispconfig        # DFY deployment with ISPConfig
# ============================================================

RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'; NC='\033[0m'
log()  { echo -e "${CYAN}[BSI]${NC} $1"; }
ok()   { echo -e "${GREEN}[OK]${NC} $1"; }
err()  { echo -e "${RED}[ERR]${NC} $1"; }

REPO_URL="${REPO_URL:-}"
INSTALL_DIR="/opt/bsi"

for arg in "$@"; do [ "$arg" = "--ispconfig" ] && USE_ISPCONFIG=true; done

# ── Step 1: Prerequisites ──
log "Checking prerequisites..."
! command -v curl &>/dev/null && echo "Installing curl..." && apt update -qq && apt install -y -qq curl
! command -v git &>/dev/null && echo "Installing git..." && apt install -y -qq git
if ! command -v docker &>/dev/null; then
  apt install -y ca-certificates curl
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" > /etc/apt/sources.list.d/docker.list
  apt update -qq && apt install -y -qq docker-ce docker-ce-cli containerd.io docker-compose-plugin
fi
ok "Prerequisites met"

# ── Step 2: Collect info ──
echo "Enter the agent kit repo URL (e.g. https://github.com/you/BSI-Real-Estate-Kit.git):"
printf "> "; read -r REPO_URL
[ -z "$REPO_URL" ] && { err "URL required"; exit 1; }
AGENT_NAME=$(basename "$REPO_URL" .git)
echo "Enter a database password (min 16 chars):"
printf "> "; read -rs DB_PASSWORD; echo ""
echo "Enter your domain (or press Enter for IP-based):"
printf "> "; read -r DOMAIN_NAME

# ── Step 3: Clone ──
log "Cloning $AGENT_NAME into $INSTALL_DIR..."
mkdir -p "$INSTALL_DIR"
[ -d "$INSTALL_DIR/.git" ] && cd "$INSTALL_DIR" && git pull || git clone "$REPO_URL" "$INSTALL_DIR"
cd "$INSTALL_DIR"
ok "Cloned $AGENT_NAME"

# ── Step 4: Env ──
[ -f .env.example ] && cp .env.example .env
DB_NAME="${AGENT_NAME//-/_}"
sed -i "s|DATABASE_URL=.*|DATABASE_URL=\"postgresql://bsi:${DB_PASSWORD}@localhost:5432/${DB_NAME}?schema=public\"|" .env 2>/dev/null || true
[ -n "$DOMAIN_NAME" ] && sed -i "s|NEXTAUTH_URL=.*|NEXTAUTH_URL=\"https://${DOMAIN_NAME}\"|" .env 2>/dev/null || true
mkdir -p training public
ok "Environment set"

# ── Step 5: ISPConfig (DFY) ──
if [ "${USE_ISPCONFIG:-false}" = true ]; then
  log "DFY: Installing ISPConfig..."
  [ -n "$DOMAIN_NAME" ] && hostnamectl set-hostname "bsi.${DOMAIN_NAME}" && echo "127.0.0.1 bsi.${DOMAIN_NAME}" >> /etc/hosts
  cd /tmp && wget -q https://get.ispconfig.org -O ispconfig.ai.sh && bash ispconfig.ai.sh --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
  ok "ISPConfig ready at https://$(curl -s ifconfig.me):8080"
  cd "$INSTALL_DIR"
fi

# ── Step 6: Deploy ──
if [ -f docker-compose.yml ]; then
  log "Starting with Docker Compose..."; docker compose up -d --build
elif [ -f package.json ]; then
  log "Starting natively with PM2..."
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
  nvm install 20 && nvm use 20
  npm install -g pm2 && npm install && npm run build
  pm2 delete "$AGENT_NAME" 2>/dev/null || true
  pm2 start npm --name "$AGENT_NAME" -- start && pm2 save
fi
ok "Deployment started"

# ── Step 7: Verify ──
sleep 5
if curl -sf http://localhost:3000 >/dev/null 2>&1; then
  APP_URL="${DOMAIN_NAME:-http://$(curl -s ifconfig.me)}"
  ok "Hermes Agent is LIVE at http://$APP_URL"
  echo "Agent: $AGENT_NAME | Dir: $INSTALL_DIR"
else
  err "Port 3000 not responding. Run: docker compose logs app --tail=50"
fi