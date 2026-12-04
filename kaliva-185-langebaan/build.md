# build.md — Kaliva 185 Langebaan VPS Deployment Guide

Deploy the Kaliva 185 booking platform on Ubuntu 24.04 with ISPConfig 3.3.3p2, Docker, and a local Ollama model.

**Stack:** Next.js 16 (App Router) · React 19 · Prisma 7 · PostgreSQL 16 · Tailwind CSS · Ollama `qwen2.5-coder:7b-instruct-q4_K_M`

> **Prisma 7 note:** the connection URL lives in `prisma.config.ts`, not in `schema.prisma`, and the client is generated to `src/generated/prisma` via the `@prisma/adapter-pg` driver adapter. Migrations use `docker compose exec app npx prisma migrate deploy` as before.

---

## Prerequisites

| Resource  | Minimum          | Recommended                |
|-----------|------------------|----------------------------|
| OS        | Ubuntu 24.04 LTS | Ubuntu 24.04 LTS           |
| RAM       | 8 GB             | **20 GB** (for 7B models)  |
| CPU       | 2 vCPU           | 4 vCPU                     |
| Storage   | 40 GB SSD        | 200 GB SSD                 |
| Domain    | Pointed to VPS IP| Nameservers set            |

---

## Step 1: System Update and Firewall

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install ufw curl git -y

sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw allow 8080
sudo ufw enable
```

Type `y` when prompted.

## Step 2: Install Docker

```bash
sudo apt install ca-certificates curl -y
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin -y
sudo usermod -aG docker deploy
```

Log out and back in for the group change to take effect.

## Step 3: Clone the Repository

```bash
sudo mkdir -p /opt/kaliva-185
sudo chown deploy:deploy /opt/kaliva-185
git clone https://github.com/YOUR_ORG/kaliva-185-langebaan.git /opt/kaliva-185
cd /opt/kaliva-185
```

## Step 4: Configure Environment

```bash
cp app/.env.example app/.env
nano app/.env
```

Set:

```env
POSTGRES_USER=kaliva_user
POSTGRES_PASSWORD=YOUR_STRONG_PASSWORD
POSTGRES_DB=kaliva_db
OLLAMA_URL=http://ollama:11434
OLLAMA_MODEL=qwen2.5-coder:7b-instruct-q4_K_M
NEXT_PUBLIC_SITE_URL=https://kaliva185.co.za
NODE_ENV=production

# Admin CRM login (HTTP Basic). Required — admin routes return 503 if unset.
ADMIN_USER=admin
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD
```

## Step 5: Build and Start

```bash
docker compose up -d --build
```

This pulls the 7B model (approx. 4–5 GB) and starts PostgreSQL, Next.js, Ollama, and the agent engine.

Verify:

```bash
docker compose ps
```

All services should show `Up (healthy)`.

## Step 6: Install ISPConfig

```bash
cd /tmp
wget https://get.ispconfig.org -O ispconfig.ai.php
sudo bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
```

Do **not** install Nginx manually — ISPConfig manages it.

## Step 7: Configure ISPConfig Website

1. Open `https://YOUR_VPS_IP:8080` and log in.
2. **Sites → Add new website**
   - Domain: `kaliva185.co.za`
   - Auto-subdomain: `www.`
   - IP Address: your VPS IP
3. Save, then open **Options → Nginx Directives** and paste:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    proxy_connect_timeout 60s;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;
    proxy_cache off;
    proxy_buffering off;
}

location /_next/static/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_cache_valid 200 365d;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

location /images/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_cache_valid 200 1d;
    add_header Cache-Control "public, max-age=86400";
}
```

4. Save.

## Step 8: Enable SSL

1. **Sites → [kaliva185.co.za] → SSL**
2. Tick **Let's Encrypt SSL**
3. Save. ISPConfig provisions and auto-renews the certificate.

## Step 9: Verify

```bash
curl -I https://kaliva185.co.za
curl https://kaliva185.co.za/api/health
curl -X POST https://kaliva185.co.za/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is the check-in time?"}'
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| Site times out | `sudo ufw status` — ports 80/443 must be ALLOW |
| Ollama model not found | `docker compose exec ollama ollama pull qwen2.5-coder:7b-instruct-q4_K_M` |
| Agent engine fails | `docker compose logs agent-engine` |
| High RAM usage | Ensure only one model is loaded in Ollama |
| 502 Bad Gateway | `docker compose logs app`, then `docker compose restart app` |
| P1010: User denied access | `.env` DB name must match `POSTGRES_DB` in compose |
| `docker: unknown command: docker compose` | Use `docker-compose` (hyphen) on Mac |
| `php ispconfig.ai.php` printed source | Run with `bash`, not `php` |