# How To: Build & Deploy a Next.js \+ Prisma \+ PostgreSQL App (Intel Mac → VPS)

This is a complete, sequential guide. Follow each step in order. Every step includes why you're doing it, what to type, what to expect, and what to do if it fails.  
---

## Your Tech Stack

| Layer | Technology |
| :---- | :---- |
| Frontend | Next.js 14 (App Router), Tailwind CSS, React |
| Backend | Node.js, Next.js API Routes |
| Database | PostgreSQL 16 (via Prisma ORM v6) |
| Containerization | Docker \+ Docker Compose |
| Docker Runtime (Mac) | Colima |
| Package Manager (Mac) | MacPorts |
| Web Server (VPS) | Nginx (managed by ISPConfig) |
| SSL | Let's Encrypt (via ISPConfig) |
| DNS | BIND (via ISPConfig) |
| Email | Postfix \+ Dovecot \+ Rspamd (via ISPConfig) |
| Control Panel (VPS) | ISPConfig 3.3.3p2 |
| VCS | Git \+ GitHub CLI |

---

## Part A — Mac (Local Development)

You're setting up your Intel MacBook from scratch so you can develop and test locally.  
---

### Step 1: Install Xcode Command Line Tools

Why: Every other tool (compiling C code for MacPorts, git, etc.) depends on these. Without them, nothing else will work.

What to type:

```

ashleymoir@MacBookPro ~ % xcode-select --install
```

What happens: A macOS dialog appears on screen. Click Install. Wait \~5 minutes for it to finish.

Verify it worked:

```

ashleymoir@MacBookPro ~ % xcode-select -p
/Library/Developer/CommandLineTools
```

If it fails: Go to System Settings → Software Update → Command Line Tools. Install from there.  
---

### Step 2: Install MacPorts

Why: Your Mac is Intel. Homebrew 7.0 dropped Intel support entirely. MacPorts is the package manager that still works on Intel Macs. You'll use it to install Docker, Node.js, and GitHub CLI.

What to type (one command at a time, wait for each to finish):

```

ashleymoir@MacBookPro ~ % curl -O https://distfiles.macports.org/MacPorts/MacPorts-2.12.7.tar.bz2
```

Wait for download to complete. Then:

```

ashleymoir@MacBookPro ~ % tar xjf MacPorts-2.12.7.tar.bz2
ashleymoir@MacBookPro ~ % cd MacPorts-2.12.7
ashleymoir@MacBookPro MacPorts-2.12.7 % ./configure && make && sudo make install
```

When it asks for your password: Type it carefully. You will see nothing on screen as you type — that's normal. Press Enter once at the very end. If you accidentally press Enter before typing, it counts as a failed attempt. You get 3 tries.

If sudo fails 3 times: Run sudo \-k to reset the counter, then try again.

Make it permanent in your shell:

```

ashleymoir@MacBookPro MacPorts-2.12.7 % echo 'export PATH=/opt/local/bin:/opt/local/sbin:$PATH' >> ~/.zshrc
ashleymoir@MacBookPro MacPorts-2.12.7 % source ~/.zshrc
```

Verify:

```

ashleymoir@MacBookPro ~ % port version
MacPorts 2.12.7
```

If it says "command not found," open a new terminal window.  
---

### Step 3: Install Docker (CLI \+ Colima \+ Compose)

Why: Colima runs a lightweight Linux VM on your Mac. Docker containers run inside that VM. Docker Compose lets you define multi-container setups (you'll use it for PostgreSQL).

What to type:

```

ashleymoir@MacBookPro ~ % sudo port install docker colima docker-compose
```

This takes 2–5 minutes. Wait for it to finish.

Start Colima:

```

ashleymoir@MacBookPro ~ % colima start
```

Wait for it to finish. You'll see output ending with something like context=colima.

Verify:

```

ashleymoir@MacBookPro ~ % docker --version
Docker version 29.x.x, build ...
```

Critical rules for your Mac:

| Rule | Why |
| :---- | :---- |
| Always use docker-compose (with hyphen) | The MacPorts docker port doesn't include the Compose plugin. docker compose (with space) won't work. |
| If Colima fails with VZ/DHCP timeout | VZ (Apple's Virtualization.framework) has a bug on Intel. Use QEMU instead: colima delete && colima start \--vm-type qemu |
| If Docker says "Cannot connect to the Docker daemon" but Colima says "already running" | The VM is up but the Docker daemon inside it is dead. Fix: colima stop && colima start |

---

### Step 4: Stop Local Postgres (if installed via Homebrew)

Why: If you have a local Postgres running on port 5432 (from a previous install or tutorial), it will conflict with the Docker container you're about to start. Docker's Postgres also wants port 5432\.

What to type:

```

ashleymoir@MacBookPro ~ % brew services stop postgresql@16 2>/dev/null
```

If it says "service not found" or throws an error, that's fine — you don't have it installed.

Verify the port is free:

```

ashleymoir@MacBookPro ~ % lsof -i :5432
```

Should return nothing. If it shows a postgres process:

```

ashleymoir@MacBookPro ~ % brew services stop postgresql@16
```

⚠️ Do NOT just kill the process. brew services will auto-restart it within seconds. You must use brew services stop to permanently stop it.  
---

### Step 5: Install Node.js

Why: Next.js runs on Node.js. You need it to run your dev server and build your app.

What to type:

```

ashleymoir@MacBookPro ~ % sudo port install nodejs
```

Verify:

```

ashleymoir@MacBookPro ~ % node --version
v22.x.x
ashleymoir@MacBookPro ~ % npm --version
10.x.x
```

---

### Step 6: Install GitHub CLI

Why: Lets you create repos, push code, and manage GitHub from the terminal without opening a browser.

What to type:

```

ashleymoir@MacBookPro ~ % sudo port install gh
ashleymoir@MacBookPro ~ % gh auth login
```

It will ask:

1. What account? → Select [GitHub.com](https://github.com/)  
2. What protocol? → Select HTTPS  
3. Authenticate via? → Select Login with a web browser

A browser tab opens automatically. Authorize the request. Back in the terminal:

```

ashleymoir@MacBookPro ~ % gh auth status
Logged in to github.com as ashleymoirza
```

---

### Step 7: Scaffold the Project

Why: Creates a working Next.js 14 app with the App Router, Tailwind CSS, TypeScript, and ESLint pre-configured. This gives you a package.json with a dev script.

What to type:

```

ashleymoir@MacBookPro ~ % mkdir kaliva-185 && cd kaliva-185
ashleymoir@MacBookPro kaliva-185 % npx create-next-app@14 app --app --tailwind --typescript --eslint
```

Wait for it to finish (installs dependencies, \~2 min).

Verify:

```

ashleymoir@MacBookPro kaliva-185 % ls
app
```

```

ashleymoir@MacBookPro kaliva-185 % cd app
ashleymoir@MacBookPro app % cat package.json | grep dev
    "dev": "next dev"
```

Common mistake: Running npm run dev from kaliva-185/ instead of kaliva-185/app/. The package.json with scripts is in app/. Always check your prompt — it should say app %, not kaliva-185 %.  
---

### Step 8: Install Prisma \+ dotenv

Why: Prisma is your ORM — it generates a type-safe client that talks to PostgreSQL. dotenv loads your .env file into the environment so Prisma can read DATABASE\_URL.

What to type:

```

ashleymoir@MacBookPro app % npm install prisma@6 @prisma/client@6 dotenv
ashleymoir@MacBookPro app % npx prisma init --datasource-provider postgresql
```

Why version 6 specifically: Prisma 8 RC was shipping breaking changes every few days (missing prisma/config module, etc.). Version 6 is stable and works.

Verify:

```

ashleymoir@MacBookPro app % ls prisma/
schema.prisma
```

---

### Step 9: Fix prisma/schema.prisma

Why: prisma init sometimes creates an incomplete datasource block (missing the url line). Without it, every Prisma command fails with "Argument url is missing."

What to do: Open app/prisma/schema.prisma in your code editor. Make sure it reads exactly:

```

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

If the url line is missing, add it. This is the last time you'll edit this file (unless adding new models later).  
---

### Step 10: Set Up .env

Why: Stores your database connection string. Prisma reads it at runtime. It must match your Docker Compose config exactly.

What to do: Create/edit the file app/.env with this content:

```

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kaliva?schema=public"
```

Protect it from git:

```

ashleymoir@MacBookPro app % echo ".env" >> .gitignore
```

Critical rule: The database name (kaliva) in .env MUST match POSTGRES\_DB in docker-compose.yml. If they don't match, you get P1010: User was denied access.  
---

### Step 11: Create docker-compose.yml

Why: Defines your Postgres container. It lives in the project root (kaliva-185/), NOT in app/.

What to type:

```

ashleymoir@MacBookPro app % cd /Users/ashleymoir/kaliva-185
ashleymoir@MacBookPro kaliva-185 % cat > docker-compose.yml <<'EOF'
services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: kaliva
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d kaliva"]
      interval: 5s
      timeout: 2s
      retries: 5

volumes:
  postgres_data:
EOF
```

⚠️ You MUST use the heredoc format (cat \> file \<\<'EOF' on the first line, EOF on the last line). If you paste the YAML directly into the terminal without the heredoc, the shell tries to run each line as a command and you get services:: command not found, app:: command not found, etc.

Verify:

```

ashleymoir@MacBookPro kaliva-185 % cat docker-compose.yml
```

Should display the full YAML content.  
---

### Step 12: Start Postgres

What to type:

```

ashleymoir@MacBookPro kaliva-185 % docker-compose up -d
```

Wait \~10 seconds. Then:

```

ashleymoir@MacBookPro kaliva-185 % docker-compose ps
```

Expected output:

```

NAME                   IMAGE                STATUS
kaliva-185-postgres-1  postgres:16-alpine   Up (healthy)
```

If it says "port is already allocated":

```

ashleymoir@MacBookPro kaliva-185 % lsof -i :5432
```

Find the PID, stop the conflicting service (see Step 4).

If it says "Cannot connect to the Docker daemon":

```

ashleymoir@MacBookPro kaliva-185 % colima stop
ashleymoir@MacBookPro kaliva-185 % colima start
```

Wait for it to finish, then retry docker-compose up \-d.  
---

### Step 13: Run the Migration

What to type:

```

ashleymoir@MacBookPro kaliva-185 % cd app
ashleymoir@MacBookPro app % npx prisma migrate dev --name init
```

Expected output:

```

Datasource "db": PostgreSQL database "kaliva", schema "public" at "localhost:5432"

The following migration(s) have been created and applied from new schema changes:

migrations/
  └─ 20261203_init/
    └─ migration.sql

Your database is now in sync with your schema.
```

If it says "Could not find Prisma Schema": You're in the wrong directory. cd app first.

If it says "P1010: User was denied access": Your .env DB name doesn't match POSTGRES\_DB in docker-compose.yml. Fix and retry.

If it says "Cannot find module 'dotenv/config'": You forgot to install dotenv. Run npm install dotenv.  
---

### Step 14: Run the App

What to type:

```

ashleymoir@MacBookPro app % npm run dev
```

Expected output:

```

 ▲ Next.js 14.x.x
  - Local: http://localhost:3000

 ✓ Ready in 2s
```

Open http\://localhost:3000 in your browser. You should see the default Next.js page.

If it says "Missing script: dev": You're in the wrong folder. cd app first.  
---

### Step 15: Push to GitHub

Why: You need your code in a repo so you can clone it on your VPS.

What to type:

```

ashleymoir@MacBookPro app % cd /Users/ashleymoir/kaliva-185
ashleymoir@MacBookPro kaliva-185 % git init
ashleymoir@MacBookPro kaliva-185 % git remote add origin https://github.com/ashleymoirza/BSI.git
ashleymoir@MacBookPro kaliva-185 % git add .
ashleymoir@MacBookPro kaliva-185 % git commit -m "initial scaffold"
ashleymoir@MacBookPro kaliva-185 % git push -u origin main
```

If it says "not a git repository": You're not in the project root. cd /Users/ashleymoir/kaliva-185 first.

If it says "No such remote 'origin'": You forgot git remote add origin ....

If the repo is empty after pushing: You didn't commit. Run git add . && git commit \-m "initial" && git push.  
---

## Part B — VPS (Production, Ubuntu 24.04)

You're deploying your app to a live server.  
---

### Step 16: SSH Into Your VPS

What to type (from your Mac):

```

ashleymoir@MacBookPro ~ % ssh root@179.67.224.62
```

Enter your root password (or it uses your SSH key). You should land at:

```

root@saphraco-pilot:~#
```

If it says "Permission denied (publickey)": Your server requires key-based auth. Either:

* Use ssh \-i \~/.ssh/your\_key\_file root@179.67.224.62  
* Or log into your VPS provider's web dashboard → add your Mac's public key (cat \~/.ssh/id\_ed25519.pub) to the server's authorized keys.

If it says "Only root may add a user": You SSH'd in as a non-root user. Use ssh root@ip.

Common mistake: Typing root@179.67.224.62 without the ssh prefix. The shell tries to run it as a command. Always type ssh root@ip.

Another common mistake: Trying to ssh root@179.67.224.62 from the VPS itself. You're already on the server. Just run commands directly.  
---

### Step 17: Set the FQDN

Why: ISPConfig requires your hostname to be a subdomain (e.g. bsi.yourdomain.com). A bare hostname like saphraco-pilot or a bare domain like bsi.com will be rejected. It needs at least two dots.

What to type:

```

root@saphraco-pilot:~# hostnamectl set-hostname bsi.yourdomain.com
root@saphraco-pilot:~# echo "127.0.0.1 bsi.yourdomain.com" >> /etc/hosts
root@saphraco-pilot:~# hostname
bsi.yourdomain.com
```

Replace yourdomain.com with your actual domain.

Verify: hostname should output bsi.yourdomain.com (two dots minimum).  
---

### Step 18: Server Setup

What to type:

```

root@saphraco-pilot:~# adduser deploy
```

It will ask for a password (type it, you'll see nothing) and some user info. For the phone number field, just press Enter to skip (special characters cause a non-fatal chfn error — the user is still created fine).

```

root@saphraco-pilot:~# usermod -aG sudo deploy
root@saphraco-pilot:~# apt update && apt upgrade -y
root@saphraco-pilot:~# apt install ufw curl git -y
root@saphraco-pilot:~# ufw allow OpenSSH
root@saphraco-pilot:~# ufw allow 'Nginx Full'
root@saphraco-pilot:~# ufw allow 443
root@saphraco-pilot:~# ufw enable
```

Type y when prompted to confirm enabling the firewall.  
---

### Step 19: Install Docker

Why: You need Docker on the VPS to run your app and database in containers.

What to type (one command at a time):

```

root@saphraco-pilot:~# apt install ca-certificates curl
root@saphraco-pilot:~# install -m 0755 -d /etc/apt/keyrings
root@saphraco-pilot:~# curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
root@saphraco-pilot:~# chmod a+r /etc/apt/keyrings/docker.asc
```

Then add the repo:

```

root@saphraco-pilot:~# tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
```

Then install:

```

root@saphraco-pilot:~# apt update
root@saphraco-pilot:~# apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
root@saphraco-pilot:~# usermod -aG docker deploy
```

Note: On the VPS, use docker compose (with space). The Compose plugin is included in the Docker CE package. No hyphen needed.  
---

### Step 20: Deploy the App

Why: Clone your code from GitHub onto the VPS, create the Docker build files, and start everything.

What to type:

```

root@saphraco-pilot:~# mkdir -p /opt/bsi
root@saphraco-pilot:~# chown deploy:deploy /opt/bsi
root@saphraco-pilot:~# sudo -u deploy git clone https://github.com/ashleymoirza/BSI.git /opt/bsi
```

If it says "Permission denied": You forgot chown. Run it, then retry.

If it says "Permission denied (publickey)": The deploy user has no GitHub SSH key. Use HTTPS (as shown above).

If the clone is empty: You didn't push code from your Mac. Go back to Step 15\.

Verify:

```

root@saphraco-pilot:~# ls /opt/bsi/
```

Should show your project files (package.json, app/, prisma/, etc.)

Create the Dockerfile:

```

root@saphraco-pilot:~# cat > /opt/bsi/Dockerfile <<'EOF'
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
EXPOSE 3000
CMD ["npx", "next", "start"]
EOF
```

Create the production docker-compose.yml:

```

root@saphraco-pilot:~# cat > /opt/bsi/docker-compose.yml <<'EOF'
services:
  app:
    build: .
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:your-strong-password@postgres:5432/kaliva
    depends_on:
      postgres:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your-strong-password
      POSTGRES_DB: kaliva
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d kaliva"]
      interval: 5s
      timeout: 2s
      retries: 5

volumes:
  postgres_data:
EOF
```

⚠️ Replace your-strong-password with an actual strong password (16+ characters, mixed case, numbers, symbols). Do NOT use postgres in production.

Build and start:

```

root@saphraco-pilot:~# cd /opt/bsi
root@saphraco-pilot:/opt/bsi# docker compose up -d --build
```

This takes 3–10 minutes (pulls base images, installs npm dependencies, builds your Next.js app).

Verify:

```

root@saphraco-pilot:/opt/bsi# docker compose ps
```

Should show both app and postgres as Up (healthy).

```

root@saphraco-pilot:/opt/bsi# curl http://localhost:3000
```

Should return HTML (your app's homepage).  
---

### Step 21: Install ISPConfig

Why: ISPConfig is an open-source hosting control panel. It manages your web server (nginx), SSL certificates, DNS, email, and firewall in one web UI. It replaces the manual nginx \+ certbot setup.

⚠️ Do NOT install nginx via apt before this. ISPConfig installs its own nginx. If you already did: apt remove nginx \-y

What to type:

```

root@saphraco-pilot:/opt/bsi# cd /tmp
root@saphraco-pilot:/tmp# wget https://get.ispconfig.org -O ispconfig.ai.php
root@saphraco-pilot:/tmp# bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
```

⚠️ Run with bash, not php or sh. The file is a shell script despite the .php extension. If you run php ispconfig.ai.php, it will print the script source to your terminal instead of executing it.

What happens next:

1. It warns that existing config will be lost. Type yes.  
2. It checks your hostname (must be FQDN — set in Step 17).  
3. It downloads the full installer and runs it (\~10–20 minutes).  
4. It asks for your server's FQDN and an admin email.  
5. It installs: nginx, Postfix, Dovecot, Rspamd, BIND, MariaDB, Pure-FTPd, Roundcube, phpMyAdmin, Let's Encrypt.

When it finishes, it shows a URL like:

```

https://your-vps-ip:8080
```

⚠️ Your Docker containers are unaffected. If they stopped during the install, re-run:

```

cd /opt/bsi && docker compose up -d
```

---

### Step 22: Configure the ISPConfig Panel

Open https\://your-vps-ip:8080 in your browser. Log in with the admin credentials you set during install.

Do these in order:

1\. Set Server FQDN

Navigate to: System → Server → \[your server\]

* FQDN: bsi.yourdomain.com  
* IP: 179.67.224.62  
* Click Save

2\. Create a Client

Navigate to: Clients → Add new client

* Name: ashleymoir  
* IP: 179.67.224.62  
* Click Save

3\. Create a Website

Navigate to: Websites → Add new website

* Client: ashleymoir  
* Domain: yourdomain.com  
* Document root: /var/www/yourdomain.com/  
* Click Save

4\. Proxy to Your Docker App

Navigate to: Websites → \[your site\] → Nginx Settings → Custom Nginx Directives

Paste this:

```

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

Click Save. ISPConfig reloads nginx automatically.

5\. Enable SSL

Navigate to: Websites → \[your site\] → SSL tab

* Check Let's Encrypt  
* Click Save

It auto-provisions and auto-renews. Wait \~1 minute, then visit https\://yourdomain.com in your browser.

6\. Set Up DNS

Navigate to: DNS → Add new zone

* Domain: yourdomain.com

Add these records:

| Type | Name | Value |
| :---- | :---- | :---- |
| A | @ | 179.67.224.62 |
| A | www | 179.67.224.62 |
| MX | @ | yourdomain.com |
| TXT | @ | v=spf1 mx a \-all |

Click Save.

⚠️ At your domain registrar, point your nameservers to your VPS (e.g. ns1.yourdomain.com → 179.67.224.62). BIND on your VPS will then serve DNS.

7\. Create an Email Account

Navigate to: Emails → Add new email account

* Client: ashleymoir  
* Domain: yourdomain.com  
* Username: you  
* Password: (set one)  
* Click Save

8\. Configure the Firewall

Navigate to: System → Firewall

* Check Enable  
* Allowed TCP ports: 22, 80, 443, 587, 8080, 8081, 40110-40210  
* Allowed UDP ports: 53  
* Click Save

---

## You're Done

| What | Where |
| :---- | :---- |
| Local dev | http\://localhost:3000 (Mac) |
| Production | https\://yourdomain.com (VPS) |
| ISPConfig panel | https\://your-vps-ip:8080 |
| Webmail (Roundcube) | https\://yourdomain.com:8080 |
| phpMyAdmin | Via ISPConfig panel |

---

## Error Reference Table

| \# | Error | What It Means | How to Fix |
| :---- | :---- | :---- | :---- |
| 1 | apt: command not found | You're on a Mac, not Debian | Use MacPorts instead |
| 2 | Homebrew: Apple Silicon only | Homebrew 7.0 dropped Intel support | Use MacPorts |
| 3 | colima start — DHCP timeout | VZ driver bug on Intel Macs | colima delete && colima start \--vm-type qemu |
| 4 | docker run — socket not found | Colima daemon is dead | colima stop && colima start |
| 5 | Missing script: "dev" | You're in the wrong directory | cd app (where package.json lives) |
| 6 | Cannot find module 'dotenv/config' | dotenv not installed | npm install dotenv |
| 7 | Cannot find module 'prisma/config' | Prisma 8 RC is broken | Use prisma@6 instead |
| 8 | Argument "url" is missing | schema.prisma incomplete | Add url \= env("DATABASE\_URL") to datasource block |
| 9 | P1010: User was denied access | DB name in .env ≠ POSTGRES\_DB in compose | Make them match |
| 10 | docker: unknown command: docker compose | MacPorts port lacks Compose plugin | sudo port install docker-compose, use docker-compose (hyphen) |
| 11 | no configuration file provided: not found | docker-compose.yml doesn't exist in that dir | Create the file (Step 11\) |
| 12 | Bind for 0.0.0.0:5432 failed | Another process using port 5432 | lsof \-i :5432, stop the service |
| 13 | Postgres respawns after kill | brew services auto-restarts it | brew services stop postgresql@16 |
| 14 | Cannot connect to Docker daemon \+ "already running" | VM is up but Docker daemon inside is dead | colima stop && colima start |
| 15 | Could not find Prisma Schema | Running prisma migrate from wrong dir | cd app first |
| 16 | Only root may add a user | SSH'd in as non-root user | ssh root@ip |
| 17 | zsh: command not found: root@ip | Typed root@ip as a bare command | Prefix with ssh |
| 18 | Permission denied (publickey) | No SSH key authorized on server | ssh \-i key or add key via provider dashboard |
| 19 | chfn: invalid work phone | Special chars in phone field during adduser | Non-fatal. Ignore. User is created fine. |
| 20 | SSH to self from VPS | You're already on the server | Run commands directly |
| 21 | Permission denied on /opt/bsi | Directory owned by root | chown deploy:deploy /opt/bsi |
| 22 | .git: Permission denied | Same as above | chown deploy:deploy /opt/bsi |
| 23 | Permission denied (publickey) on git clone | deploy user has no GitHub SSH key | Use HTTPS URL |
| 24 | Wrong repo (live site) | Repo name collision with existing project | Create a new repo |
| 25 | No such file or directory (Dockerfile path) | Subfolder structure doesn't match | ls to check actual structure |
| 26 | Empty clone | Repo has no commits pushed | Push from Mac first (Step 15\) |
| 27 | not a git repository | Wrong directory / no git init | cd to project root, git init |
| 28 | No such remote 'origin' | Remote not added | git remote add origin ... |
| 29 | services:: command not found | Pasted YAML directly into terminal | Use heredoc: cat \> file \<\<'EOF' ... EOF |
| 30 | 404 on ispconfig\_stable.tar.gz | Wrong URL | Use autoinstaller from get.ispconfig.org |
| 31 | Could not open input file: ./ispconfig.ai.php | Piped a shell script to sh | Download to file, run with bash |
| 32 | php ispconfig.ai.php printed shell source | It's a shell script, not PHP | Run with bash not php |
| 33 | Host name is no FQDN | Hostname was a bare word like saphraco-pilot | hostnamectl set-hostname bsi.yourdomain.com |
| 34 | bsi.com rejected as FQDN | ISPConfig requires subdomain format | Use bsi.yourdomain.com (two dots minimum) |

# MASTER BIBLE: Business Simplifier Intelligence (BSI)

Version: 1.0 Date: December 2026 Author: Leo AI (Brave) & Hermes Agent Purpose: The definitive guide for creating, deploying, and managing AI Agents using the Business Simplifier framework. This document is the source of truth that Hermes uses to generate all project-specific markdown files.  
---

## Table of Contents

1. BSI Architecture & Philosophy  
2. The Agent Creation Workflow  
3. Core Files Generated by Hermes  
4. Project Structure Template  
5. Deployment Instructions  
6. Maintenance & Iteration

---

## 1\. BSI Architecture & Philosophy

### Core Philosophy

1. Modularity: Every agent is a collection of Markdown files (agents.md, build.md, sop.md) that define its behavior, construction, and operation.  
2. Self-Containment: The generated project is fully self-contained. It includes all instructions needed to build, run, and maintain the agent.  
3. Hermes-First: Hermes is the primary interface. Users interact with Hermes to describe their needs, and Hermes generates the files.  
4. OpenRouter Integration: Hermes uses OpenRouter to access powerful LLMs (like claude-3-opus or gpt-4) for high-quality generation, but deploys to qwen2.5:0.5b (via Ollama) for low-cost, local inference.

### The BSI Stack

* Generator: Hermes (via OpenRouter)  
* Runtime: Node.js / Next.js  
* Database: PostgreSQL  
* AI Model: Ollama (qwen2.5:0.5b or llama3)  
* Containerization: Docker

---

## 2\. The Agent Creation Workflow

When a user requests a new agent, Hermes follows this process:

1. Discovery: Hermes asks clarifying questions about the agent's role, knowledge base, and tools.  
2. Generation: Hermes uses OpenRouter to generate the following files:  
   * agents.md: The agent's persona, rules, and RAG configuration.  
   * build.md: The technical setup instructions (Docker, Nginx, etc.).  
   * sop.md: The Standard Operating Procedure for users.  
   * package.md: The commercial package details (if selling).  
3. Assembly: Hermes creates a new directory structure with these files.  
4. Delivery: Hermes provides the user with a Git repository link or a ZIP file.

---

## 3\. Core Files Generated by Hermes

### File 1: agents.md (The Agent's Brain)

This file is the most critical. It defines *who* the agent is.  
markdown  
Copy

```
# agents.md — [Agent Name] Configuration

## Role Definition
You are [Agent Name], an [Role/Job Title] for [Company Name].
Your primary goal is to [Primary Goal].

## Persona & Voice
- **Tone:** [e.g., Professional, Empathetic, Technical]
- **Language:** [e.g., English, South African English]
- **Style:** [e.g., Concise, Detailed, Conversational]

## Knowledge Base (RAG)
You have access to the following training data. Always ground your answers in this data.
- `knowledge_base.md`: [Description]
- `faq.md`: [Description]

## Tools & Capabilities
You can perform the following actions:
1. **Search Knowledge Base:** Use RAG to find relevant information.
2. **Generate Code:** Create scripts, configs, or code snippets.
3. **Execute Commands:** (If granted) Run shell commands via Hermes.

## Guardrails
- Never provide medical, legal, or financial advice.
- Never share personal data (PII).
- If you are unsure, say "I don't know" instead of hallucinating.

## System Prompt Template
```

SYSTEM: You are \[Agent Name\]. \[Role Definition\]. \[Persona & Voice\]

USER: {user\_query}

ASSISTANT:  
undefined

### File 2: build.md (The Builder's Guide)

This file tells Hermes (or the user) how to set up the infrastructure.  
markdown  
Copy

````
# build.md — [Agent Name] Infrastructure Setup

## Prerequisites
- Docker & Docker Compose installed
- VPS with Ubuntu 22.04+
- Domain name pointed to VPS IP

## Step 1: Clone Repository
```bash
git clone [repo-url]
cd [agent-name]
````

## Step 2: Configure Environment

Create .env file with:  
env  
Copy

```
DATABASE_URL="postgresql://user:pass@host:5432/db"
OLLAMA_URL="http://localhost:11434"
OPENROUTER_API_KEY="your-key"
```

## Step 3: Build & Run

bash  
Copy

```
docker compose up -d --build
```

## Step 4: Verify

Visit https\://your-domain.com and check the health endpoint /api/health.

\#\#\# File 3: \`sop.md\` (The User's Guide)

This file is for the end-user of the agent.

\`\`\`markdown  
\# sop.md — How to Use \[Agent Name\]

\#\# Overview  
\[Agent Name\] is an AI agent designed to \[Goal\].

\#\# Getting Started  
1\. Log in to the dashboard at \`https\://your-domain.com/dashboard\`.  
2\. Use the chat interface to interact with the agent.

\#\# Prompting Tips  
\- Be specific about your request.  
\- Provide context when possible.  
\- Use the \`\[ROLE\] \[TASK\] \[CONTEXT\] \[FORMAT\]\` structure.

\#\# Troubleshooting  
\- If the agent is unresponsive, check the Docker logs.  
\- If the answer is incorrect, refine your prompt.

---

## 4\. Project Structure Template

Hermes generates this structure for every new agent.  
text  
Copy

```
[agent-name]/
├── agents.md                 # Agent Definition & RAG Config
├── build.md                  # Infrastructure Setup
├── sop.md                    # User Guide
├── package.md                # Commercial Package Details
├── docker-compose.yml        # Docker Orchestration
├── app/
│   ├── Dockerfile
│   ├── .env.example
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx      # Landing Page
│   │   │   └── api/
│   │   │       └── chat/     # Chat API
│   │   └── lib/
│   │       └── ollama.ts     # Ollama Client
│   └── public/
│       └── images/
└── docs/
    └── training/
        └── knowledge_base.md # RAG Data
```

---

## 5\. Deployment Instructions

### Step 1: Provision VPS

Hermes can guide the user through VPS provisioning using the build.md file.

### Step 2: Deploy Agent

1. User clones the generated repo.  
2. User runs docker compose up \-d.  
3. User configures Nginx and SSL (via build.md).

### Step 3: Activate Agent

1. User uploads knowledge\_base.md to the /docs/training/ directory.  
2. User restarts the Docker container to load the new data.

---

## 6\. Maintenance & Iteration

### Updating an Agent

1. Update Knowledge: Edit docs/training/knowledge\_base.md.  
2. Update Persona: Edit agents.md.  
3. Rebuild: Run docker compose up \-d \--build.

### Monitoring

* Use docker compose logs to view agent activity.  
* Use the /api/health endpoint to check status.

---

## How Hermes Uses This

1. User Input: "I need an agent for my real estate business that answers questions about listings."  
2. Hermes Action:  
   * Reads MASTER\_BIBLE.md.  
   * Generates agents.md with a "Real Estate Agent" persona.  
   * Generates build.md with VPS setup steps.  
   * Generates sop.md for clients.  
   * Creates a sample knowledge\_base.md with placeholder listing data.  
   * Zips the project and provides it to the user.  
3. User Action: Downloads the zip, follows build.md, and deploys.

This framework makes Business Simplifier a true AI Agency in a Box. You are not just selling an agent; you are selling the capability to build and own AI agents.  
