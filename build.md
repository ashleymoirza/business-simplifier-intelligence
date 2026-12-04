# build.md — VPS Deployment

```bash
ssh deploy@YOUR_VPS_IP
```

```bash
sudo apt update && sudo apt upgrade -y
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

```bash
sudo mkdir -p /opt/business-simplifier
sudo chown deploy:deploy /opt/business-simplifier
git clone https://github.com/YOUR_ORG/business-simplifier-intelligence.git /opt/business-simplifier
cd /opt/business-simplifier
```

```bash
cp .env.example .env
nano .env
```

```bash
POSTGRES_USER=bsi_user
POSTGRES_PASSWORD=YOUR_STRONG_PASSWORD
POSTGRES_DB=bsi_db
OLLAMA_MODEL=qwen2.5-coder:7b-instruct-q4_K_M
NEXT_PUBLIC_SITE_URL=https://businesssimplifier.co.za
```

```bash
docker compose up -d --build
docker compose ps
```