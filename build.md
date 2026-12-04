# build.md — Business Simplifier VPS Deployment Guide

Complete, sequential deployment guide for Ubuntu 24.04 with ISPConfig 3.3.3p2.
Follow each step in order. Every step includes what to type, what to expect, and what to do if it fails.

---

## Prerequisites

| Resource   | Minimum            | Recommended             |
|------------|--------------------|-------------------------|
| OS         | Ubuntu 24.04 LTS   | Ubuntu 24.04 LTS       |
| RAM        | 2 GB               | 4 GB (required for Ollama) |
| CPU        | 1 vCPU             | 2 vCPU                 |
| Storage    | 20 GB SSD          | 40 GB SSD              |
| Domain     | Pointed to VPS IP  | With nameservers set   |

You need: a VPS from any provider (Hetzner, Contabo, DigitalOcean, or a local SA provider), a domain name, and SSH access as root.

---

## Step 1: SSH Into Your VPS

From your Mac terminal:

```bash
ssh root@YOUR_VPS_IP
```

Enter your root password. You should land at:

```
root@your-server:~#
```

If it says "Permission denied (publickey)": your server requires key-based auth. Either use `ssh -i ~/.ssh/your_key root@YOUR_VPS_IP` or add your public key via your hosting provider's web dashboard.

If you accidentally type `root@YOUR_VPS_IP` without the `ssh` prefix, the shell tries to run it as a command. Always type `ssh root@IP`.

---

## Step 2: Set the FQDN (Hostname)

ISPConfig requires your hostname to be a fully qualified domain name (at least two dots). A bare hostname like `server1` or a bare domain like `businesssimplifier.co.za` will be rejected.

```bash
hostnamectl set-hostname bsi.businesssimplifier.co.za
echo "127.0.0.1 bsi.businesssimplifier.co.za" >> /etc/hosts
```

Verify:

```bash
hostname
```

Must output `bsi.businesssimplifier.co.za` (two dots minimum).

---

## Step 3: Create the Deploy User

```bash
adduser deploy
```

It asks for a password (you see nothing as you type — that is normal) and some user info fields. For optional fields like phone number, press Enter to skip. A `chfn: invalid work phone` warning is harmless — the user is created fine.

```bash
usermod -aG sudo deploy
```

---

## Step 4: SSH Key Setup (Secure Access)

On your Mac (not the VPS):

```bash
ssh-keygen -t ed25519 -C "deploy@businesssimplifier.co.za"
ssh-copy-id deploy@YOUR_VPS_IP
```

Test passwordless login:

```bash
ssh deploy@YOUR_VPS_IP
```

Should drop you into a shell without asking for a password.

### Harden SSH (Optional but Recommended)

Back on the VPS as root:

```bash
nano /etc/ssh/sshd_config
```

Set these values:

```
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
```

Then:

```bash
systemctl restart sshd
```

From this point forward, use `ssh deploy@YOUR_VPS_IP` for all access.

---

## Step 5: System Update and Firewall

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install ufw curl git -y

sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw allow 443
sudo ufw allow 8080
sudo ufw enable
```

Type `y` when prompted to confirm enabling the firewall. Port 8080 is for the ISPConfig admin panel.

---

## Step 6: Install Docker

Run each block in order:

```bash
sudo apt install ca-certificates curl -y
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

Add the Docker repository:

```bash
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
```

Install Docker:

```bash
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin -y
sudo usermod -aG docker deploy
```

Log out and back in (or run `newgrp docker`) for the group change to take effect.

Verify:

```bash
docker --version
docker compose version
```

Both should return version numbers.

> **On VPS:** Use `docker compose` (with space). The Compose plugin is included in Docker CE.
> **On Mac:** Use `docker-compose` (with hyphen). MacPorts installs Compose separately.

---

## Step 7: Clone the Repository

```bash
sudo mkdir -p /opt/business-simplifier
sudo chown deploy:deploy /opt/business-simplifier
sudo -u deploy git clone https://github.com/YOUR_ORG/business-simplifier-intelligence.git /opt/business-simplifier
```

If it says "Permission denied": you forgot `chown`. Run it, then retry.

If it says "Permission denied (publickey)": the deploy user has no GitHub SSH key. Use the HTTPS URL as shown above.

Verify:

```bash
ls /opt/business-simplifier/
```

Should show: `app/`, `docker-compose.yml`, `build.md`, `sop.md`, `package.md`, `agents.md`.

---

## Step 8: Configure Environment

```bash
cd /opt/business-simplifier
cp app/.env.example app/.env
nano app/.env
```

Fill in these values:

```env
DATABASE_URL="postgresql://bsi_user:YOUR_STRONG_PASSWORD@postgres:5432/bsi_db?schema=public"
POSTGRES_USER=bsi_user
POSTGRES_PASSWORD=YOUR_STRONG_PASSWORD
POSTGRES_DB=bsi_db
OLLAMA_URL=http://ollama:11434
OLLAMA_MODEL=qwen2.5:0.5b
NEXT_PUBLIC_SITE_URL=https://businesssimplifier.co.za
NODE_ENV=production
```

**Critical:** The database name in `DATABASE_URL` MUST match `POSTGRES_DB`. If they differ, you get `P1010: User was denied access`.

Replace `YOUR_STRONG_PASSWORD` with a real password (16+ characters, mixed case, numbers, symbols). Do NOT use `postgres` in production.

---

## Step 9: Build and Start

```bash
cd /opt/business-simplifier
docker compose up -d --build
```

This takes 3–10 minutes on first run (pulls base images, installs npm dependencies, builds Next.js).

Verify all services are running:

```bash
docker compose ps
```

Expected: `bsi-app`, `bsi-postgres`, and `bsi-ollama` all show `Up (healthy)`.

Pull the Ollama model (first time only):

```bash
docker compose exec ollama ollama pull qwen2.5:0.5b
```

Run database migrations:

```bash
docker compose exec app npx prisma migrate deploy
```

Test the app is responding:

```bash
curl http://localhost:3000/api/health
```

Should return JSON with `"status":"ok"`.

---

## Step 10: Install ISPConfig

**Do NOT install Nginx manually.** ISPConfig installs and manages its own Nginx, SSL, DNS, and email stack. If you already installed Nginx: `sudo apt remove nginx -y` before proceeding.

```bash
cd /tmp
wget https://get.ispconfig.org -O ispconfig.ai.php
sudo bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
```

**Run with `bash`, not `php` or `sh`.** The file is a shell script despite the `.php` extension. Running `php ispconfig.ai.php` prints the source code to your terminal instead of executing it.

What happens:

1. It warns that existing config will be lost. Type `yes`.
2. It checks your hostname (must be FQDN — set in Step 2).
3. It downloads and runs the full installer (~10–20 minutes).
4. It asks for your server's FQDN and an admin email.
5. It installs: Nginx, Postfix, Dovecot, Rspamd, BIND, MariaDB, Pure-FTPd, Roundcube, phpMyAdmin, Let's Encrypt.

When it finishes, it displays a URL and credentials:

```
https://YOUR_VPS_IP:8080
Login: admin
Password: (displayed on screen — save this immediately)
```

After ISPConfig installs, verify your Docker containers are still running:

```bash
cd /opt/business-simplifier && docker compose ps
```

If any stopped during the install, restart them:

```bash
docker compose up -d
```

---

## Step 11: Configure ISPConfig — Create a Website

Open `https://YOUR_VPS_IP:8080` in your browser. Your browser will show a certificate warning (ISPConfig uses a self-signed cert for the admin panel). Click through to proceed. Log in with the admin credentials from Step 10.

### 11a. Set Server FQDN

1. Navigate to **System → Server Config → [your server name]**
2. On the **Server** tab:
   - Set **Hostname:** `bsi.businesssimplifier.co.za`
   - Set **IP Address:** `YOUR_VPS_IP`
3. Click **Save**

### 11b. Create a Client

1. Navigate to **Client → Add new client**
2. On the **Address** tab, fill in:
   - **Company name:** Business Simplifier
   - **Contact name:** Your name
   - **Email:** your-email@businesssimplifier.co.za
   - **Username:** businesssimplifier
   - **Password:** (set a client panel password)
3. Click **Save**

### 11c. Create the Website

1. Navigate to **Sites → Add new website**
2. Fill in:
   - **Client:** Business Simplifier (the client you just created)
   - **Domain:** `businesssimplifier.co.za`
   - **IP Address:** Select your VPS IP from the dropdown
   - **Auto-subdomain:** Select `www.` (creates www redirect automatically)
   - Leave **PHP** disabled (not needed — the app runs in Docker)
3. Click **Save**

ISPConfig creates the document root at `/var/www/businesssimplifier.co.za/` and generates a default Nginx vhost configuration file. The document root directory itself is not used for serving files — all traffic will be proxied to Docker in the next step.

Verify the site was created:

```bash
ls /var/www/businesssimplifier.co.za/
```

Should show a `web/` directory and other ISPConfig-managed folders.

---

## Step 12: Configure ISPConfig — Nginx Proxy to Docker

This is the critical step. ISPConfig's Nginx needs to forward all traffic to your Docker app running on port 3000.

1. Navigate to **Sites → [businesssimplifier.co.za]**
2. Click the **Options** tab
3. Find the **Nginx Directives** text area (this is where you put custom Nginx configuration that ISPConfig injects into the vhost)
4. **Delete anything already in the box**, then paste this exact configuration:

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

    # Timeouts for Ollama AI responses (first request loads the model — can take 60s)
    proxy_connect_timeout 60s;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;

    # WebSocket support for streaming AI responses
    proxy_cache off;
    proxy_buffering off;
}

# Cache Next.js static assets (immutable hashed filenames)
location /_next/static/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_cache_valid 200 365d;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

# Cache image assets
location /images/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_cache_valid 200 1d;
    add_header Cache-Control "public, max-age=86400";
}
```

5. Click **Save**

ISPConfig reloads Nginx automatically when you save. Wait 10 seconds, then test from the VPS:

```bash
curl -I http://businesssimplifier.co.za
```

Expected: `HTTP/1.1 200 OK` with HTML content. If you get a 502, the app container is not running — check `docker compose ps`.

If you get a 404 or the default ISPConfig page: the Nginx directives were not saved correctly. Go back to Sites → Options and verify the content is there.

---

## Step 13: Enable SSL (Let's Encrypt)

**Prerequisite:** Your domain's DNS A record must already point to your VPS IP address. Let's Encrypt validates domain ownership by making an HTTP request to your server on port 80. If DNS does not resolve to your VPS, certificate issuance will fail.

Verify DNS is ready:

```bash
dig +short businesssimplifier.co.za
```

Must return your VPS IP.

Then in ISPConfig:

1. Navigate to **Sites → [businesssimplifier.co.za]**
2. Click the **SSL** tab
3. Check the **Let's Encrypt SSL** checkbox
4. Click **Save**

ISPConfig automatically:
- Sends a certificate request to Let's Encrypt
- Performs the HTTP-01 challenge validation
- Downloads and installs the certificate
- Configures the Nginx vhost with `ssl_certificate` and `ssl_certificate_key` paths
- Sets up a cron job for automatic renewal (certificates are renewed before they expire)

Wait ~1–2 minutes for the certificate to be provisioned. Then visit `https://businesssimplifier.co.za` in your browser. You should see:
- The green padlock (valid SSL)
- Your Business Simplifier landing page

If SSL fails:
- Check DNS: `dig businesssimplifier.co.za` must return your VPS IP
- Check firewall: `sudo ufw status` must show port 80 and 443 allowed
- Check ISPConfig logs: `tail -50 /var/log/ispconfig/cron.log`
- Let's Encrypt rate limits: max 5 certificates per domain per week

---

## Step 14: DNS Configuration

At your domain registrar, create these records:

| Type  | Name | Value                              | TTL  |
|-------|------|------------------------------------|------|
| A     | @    | YOUR_VPS_IP                        | 3600 |
| A     | www  | YOUR_VPS_IP                        | 3600 |
| A     | bsi  | YOUR_VPS_IP                        | 3600 |
| MX    | @    | bsi.businesssimplifier.co.za       | 3600 |
| TXT   | @    | v=spf1 mx a -all                   | 3600 |

If using ISPConfig's BIND for DNS, point your registrar's nameservers to your VPS:
- `ns1.businesssimplifier.co.za` → YOUR_VPS_IP
- `ns2.businesssimplifier.co.za` → YOUR_VPS_IP

Then in ISPConfig, navigate to **DNS → Add new DNS zone** and create the zone for `businesssimplifier.co.za` with the records above.

---

## Step 15: Set Up Email (Optional)

ISPConfig installed Postfix + Dovecot + Rspamd. To create a mailbox:

1. Navigate to **Email → Domain → Add new domain**
   - **Domain:** businesssimplifier.co.za
   - Click **Save**
2. Navigate to **Email → Email Mailbox → Add new mailbox**
   - **Name:** hello
   - **Domain:** businesssimplifier.co.za
   - **Password:** (set a strong password)
   - Click **Save**

Access webmail at Roundcube: `https://YOUR_VPS_IP:8080/webmail`

---

## Post-Deployment Checklist

```
[ ] SSH as deploy user works (root login disabled if hardened)
[ ] UFW firewall active: sudo ufw status
[ ] All Docker containers running: docker compose ps
[ ] Database migrations applied
[ ] Ollama model pulled (qwen2.5:0.5b)
[ ] ISPConfig website created for businesssimplifier.co.za
[ ] Nginx proxy directives saved (proxy_pass to 127.0.0.1:3000)
[ ] Let's Encrypt SSL active (green padlock in browser)
[ ] DNS A records propagated: dig businesssimplifier.co.za
[ ] Health endpoint: curl https://businesssimplifier.co.za/api/health → 200 OK
[ ] Chat endpoint: POST to /api/chat returns AI response
[ ] Video assets uploaded (replace build-demo.mp4 and video-poster.jpg)
```

---

## Useful Commands

```bash
# View logs
docker compose logs -f app
docker compose logs -f ollama
docker compose logs -f postgres

# Restart all services
docker compose restart

# Rebuild after code changes
cd /opt/business-simplifier && git pull && docker compose up -d --build

# Stop everything
docker compose down

# Check disk usage (Docker build cache can grow to 40GB+)
docker system df
docker builder prune -f

# Database shell
docker compose exec postgres psql -U bsi_user -d bsi_db

# Add swap if OOM during builds
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

---

## Troubleshooting

| # | Error | Fix |
|---|-------|-----|
| 1 | P1010: User was denied access | `.env` DB name must match `POSTGRES_DB` in compose |
| 2 | `docker compose` not found | Ensure Docker CE is installed (Step 6), not just `docker.io` |
| 3 | Permission denied (publickey) | Add SSH key via provider dashboard or use password auth temporarily |
| 4 | 404 on ispconfig download | Use `wget https://get.ispconfig.org -O ispconfig.ai.php` |
| 5 | `php ispconfig.ai.php` prints source | Run with `bash`, not `php` |
| 6 | Host name is no FQDN | `hostnamectl set-hostname bsi.businesssimplifier.co.za` (needs two dots) |
| 7 | Let's Encrypt fails | DNS must point to VPS IP. Check: `dig businesssimplifier.co.za` |
| 8 | Ollama HTTP 500 | Restart container: `docker compose restart ollama`, wait 10s |
| 9 | Nginx 502 Bad Gateway | App container is down. `docker compose ps` then `docker compose up -d` |
| 10 | Build killed (OOM) | Add swap (see Useful Commands above) |
| 11 | Port 3000 already in use | Find it: `lsof -i :3000`, stop the conflicting process |
| 12 | ISPConfig panel unreachable | Firewall: `sudo ufw allow 8080` |
| 13 | `services:: command not found` | You pasted YAML directly into terminal. Use heredoc: `cat > file <<'EOF'` |
| 14 | Nginx shows default page | Proxy directives not saved. Re-check Sites → Options → Nginx Directives |
| 15 | `chfn: invalid work phone` | Harmless warning during `adduser`. User was created fine. |

---

## Mac Local Development

See the [Business Simplifier Documentation.md](Business%20Simplifier%20Documentation.md) for complete Mac setup (MacPorts, Colima, Node.js, step-by-step from scratch).

Quick start if already set up:

```bash
cd ~/Business\ Simplifier\ Intelligence/app
colima start                              # Start Docker VM
docker-compose up -d postgres ollama      # Start DB + AI (hyphen on Mac)
npm install                               # Install deps
npx prisma generate                       # Generate Prisma client
npm run dev                               # http://localhost:3000
```
