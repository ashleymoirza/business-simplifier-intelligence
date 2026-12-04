File 4: build.md (Updated)
markdown

Copy
# build.md — Business Simplifier VPS Deployment Guide (Optimized for 20GB RAM)

Complete, sequential deployment guide for Ubuntu 24.04 with ISPConfig 3.3.3p2 and Qwen2.5-Coder 7B.

---

## Prerequisites

| Resource   | Minimum            | Recommended             |
|------------|--------------------|-------------------------|
| OS         | Ubuntu 24.04 LTS   | Ubuntu 24.04 LTS       |
| RAM        | 8 GB               | **20 GB** (for 7B models) |
| CPU        | 2 vCPU             | 4 vCPU                 |
| Storage    | 40 GB SSD          | 200 GB SSD             |
| Domain     | Pointed to VPS IP  | With nameservers set   |

---

## Step 1: System Update and Firewall

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install ufw curl git -y

# Unblock ports for Web, SSL, ISPConfig, and Ollama
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw allow 443
sudo ufw allow 8080
sudo ufw allow 11434
sudo ufw enable
Type y when prompted.

Step 2: Install Docker
bash

Copy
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
Log out and back in for the group change to take effect.

Step 3: Clone the Repository
bash

Copy
sudo mkdir -p /opt/business-simplifier
sudo chown deploy:deploy /opt/business-simplifier
sudo -u deploy git clone https://github.com/YOUR_ORG/business-simplifier-intelligence.git /opt/business-simplifier
cd /opt/business-simplifier
Step 4: Configure Environment
bash

Copy
cp .env.example .env
nano .env
Set the following:

env

Copy
POSTGRES_USER=bsi_user
POSTGRES_PASSWORD=YOUR_STRONG_PASSWORD
POSTGRES_DB=bsi_db
OLLAMA_MODEL=qwen2.5-coder:7b-instruct-q4_K_M
NEXT_PUBLIC_SITE_URL=https://businesssimplifier.co.za
Step 5: Build and Start
bash

Copy
docker compose up -d --build
This will:

Pull the qwen2.5-coder:7b model (approx. 4-5GB).
Start PostgreSQL, Next.js, Ollama, and the Agent Engine.
Verify:

bash

Copy
docker compose ps
All services should show Up (healthy).

Step 6: Install ISPConfig
bash

Copy
cd /tmp
wget https://get.ispconfig.org -O ispconfig.ai.php
sudo bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
Step 7: Configure ISPConfig
Create Website:

Navigate to Sites → Add new website.
Set Domain to businesssimplifier.co.za.
Proxy to Docker:

Go to Sites → [your site] → Options → Nginx Directives.
Paste the proxy directives from agents.md (Section 3).
Enable SSL:

Go to Sites → [your site] → SSL.
Check "Let's Encrypt" and save.
Step 8: Video UI Fix (Unmute/Expand)
To ensure the homepage video is unmuted and expandable:

Edit app/components/VideoHero.tsx:

tsx

Copy
// Add autoPlay, muted={false}, and controls
<video
  autoPlay
  loop
  muted={false}
  controls
  className="w-full h-full object-cover"
>
  <source src="/build-demo.mp4" type="video/mp4" />
</video>
Add a fullscreen button if needed using the Fullscreen API in React.

Troubleshooting
Error	Fix
Site times out	Check UFW: sudo ufw status
Ollama model not found	Run docker compose exec ollama ollama pull qwen2.5-coder:7b-instruct-q4_K_M
Agent Engine fails	Check logs: docker compose logs agent-engine
High RAM usage	Ensure only one model is loaded in Ollama

### Next Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update agents.md, add agent_engine.py, optimize docker-compose"
   git push origin main
Deploy to VPS:

bash

Copy
ssh deploy@YOUR_VPS_IP
cd /opt/business-simplifier
git pull
docker compose up -d --build
Test the Agent Engine: Upload a sample kaliva185_context.md to docs/training/ and restart the app:

bash

Copy
docker compose restart app
