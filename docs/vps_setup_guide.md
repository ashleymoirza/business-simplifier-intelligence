# BSI VPS Setup Guide: Native Node.js + ISPConfig
## Stack: Next.js 14, PostgreSQL 16, Nginx, PM2
## Target OS: Ubuntu 22.04 / 24.04

This guide deploys a BSI AI Agent to a VPS using the native stack (no Docker).
ISPConfig manages the web server, database, and Let's Encrypt SSL.

---

## Phase 1: Initial Server Configuration

1. **SSH into your VPS:**

   ```bash
   ssh root@YOUR_VPS_IP
   ```

2. **Set a Fully Qualified Domain Name (FQDN):**

   ISPConfig requires an FQDN (e.g. `agent.yourdomain.com`).

   ```bash
   hostnamectl set-hostname agent.yourdomain.com
   echo "127.0.0.1 agent.yourdomain.com" >> /etc/hosts
   hostname
   ```

3. **Create a deploy user:**

   ```bash
   adduser deploy
   usermod -aG sudo deploy
   exit
   # Log back in as deploy
   ssh deploy@YOUR_VPS_IP
   ```

---

## Phase 2: Install ISPConfig

The one-command installer provisions Nginx, PostgreSQL, Postfix, BIND, and
Let's Encrypt.

1. **Download the installer:**

   ```bash
   cd /tmp
   wget https://get.ispconfig.org -O ispconfig.ai.php
   ```

2. **Run the installer (unattended):**

   ```bash
   sudo bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
   ```

   This takes 10-15 minutes. When done it prints the admin URL
   (e.g. `https://YOUR_VPS_IP:8080`) and admin credentials.

---

## Phase 3: Create the Database

1. Log into ISPConfig at `https://YOUR_VPS_IP:8080`.
2. Go to **Sites → Databases**.
3. Create a database (e.g. `bsi_db`) and a user (e.g. `bsi_user`).
4. Save the credentials — you'll put them in the app's `.env` file.

---

## Phase 4: Deploy the App (Native)

1. **Clone the BSI Kit:**

   ```bash
   git clone https://github.com/ashleymoirza/BSI-Kit.git /opt/bsi
   cd /opt/bsi/app
   ```

2. **Install Node.js 20 via nvm:**

   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
   export NVM_DIR="$HOME/.nvm"
   [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
   nvm install 20
   npm install
   ```

3. **Configure environment** — create `app/.env`:

   ```env
   DATABASE_URL="postgresql://bsi_user:YOUR_PASSWORD@localhost:5432/bsi_db"
   DEEPSEEK_API_KEY="YOUR_API_KEY"
   ```

   Never commit real credentials; use `.env` (git-ignored) and copy from
   `.env.example`.

4. **Run migrations:**

   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start with PM2:**

   ```bash
   npm install -g pm2
   npm run build
   pm2 start npm --name "bsi-agent" -- start
   pm2 save
   pm2 startup   # follow the printed command to auto-start on reboot
   ```

---

## Phase 5: Nginx Proxy & SSL

1. In ISPConfig, go to **Sites → Your Domain**.
2. Enable **Let's Encrypt**.
3. Under **Nginx Settings → Custom Directives**, paste:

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
   }
   ```

4. Click **Save**. Your agent is live at `https://agent.yourdomain.com`.
