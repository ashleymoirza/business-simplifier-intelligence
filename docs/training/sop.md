# Your Business Simplifier — Owner's Guide

Welcome. You now own a complete, production-ready AI platform. No subscriptions, no lock-in, no middleman. This guide walks you through every step — from getting a server to having your AI employee live and working for your business.

You do not need to be a developer. Every step is written for a business owner who can follow instructions. If you get stuck, our support team is one email away.

---

## What You Received

When you purchased your package, you received:

| Item | What It Is |
|------|------------|
| **Source Code** | A complete Git repository with your AI platform |
| **build.md** | Step-by-step server deployment instructions (your technical blueprint) |
| **sop.md** | This guide — your day-to-day operations manual |
| **package.md** | Your package details and what is included |
| **agents.md** | Your AI agent's personality, knowledge, and rules |
| **Docker Files** | The containers that package everything for one-command deployment |

Everything is yours. You own the code, the configuration, and the infrastructure. There is no licence server phoning home. No kill switch.

---

## Part 1: Getting Your Server (VPS)

Your AI platform needs a server to live on. This is called a VPS (Virtual Private Server). Think of it as renting a small computer in a data centre that runs 24/7.

### Which Provider to Choose

We recommend these providers. All work perfectly with the Business Simplifier stack.

| Provider | Starting Price | Why We Recommend It |
|----------|---------------|---------------------|
| **Hetzner** (hetzner.com) | ~€4.50/month (~R95) | Best value. German data centres with excellent uptime. CX22 plan (2 vCPU, 4GB RAM) is ideal. |
| **DigitalOcean** (digitalocean.com) | $6/month (~R110) | Beginner-friendly interface. Great documentation. Choose the $12 droplet (2 vCPU, 2GB RAM + swap). |
| **Contabo** (contabo.com) | €5/month (~R105) | Generous specs for the price. Good for budget-conscious deployments. |
| **Afrihost / RSAWEB** | R150–R350/month | South African providers if you want local hosting. Higher latency to international users. |

### What to Order

When creating your server, select these options:

- **Operating System:** Ubuntu 24.04 LTS (always LTS — it means Long Term Support)
- **Plan:** Minimum 2GB RAM, 1 vCPU, 20GB SSD. **Recommended: 4GB RAM** (the AI model needs memory)
- **Region:** Closest to your customers. For South Africa: Hetzner Falkenstein (Germany) has good latency to ZA. For local-only traffic: Afrihost/RSAWEB in Johannesburg.
- **Authentication:** Choose SSH key if you have one, or password if you are starting fresh

### After You Order

Your provider will email you:
- **IP address** (e.g., `102.68.96.134`)
- **Root password** (or your SSH key will work automatically)
- **Data centre location**

Save these. You will need the IP address and password for the next step.

**Cost summary:** Your only recurring cost is the VPS hosting — roughly R100–R350/month depending on provider. That is it. No other fees from us.

---

## Part 2: Deploying Your Platform

This is where your `build.md` file takes over. It contains every command you need to type, in order, with explanations of what each command does and what to do if something goes wrong.

### The Short Version

Here is what `build.md` walks you through:

1. **Connect to your server** — SSH from your Mac or PC terminal
2. **Set up the hostname** — Your server needs a proper name for SSL to work
3. **Create a deploy user** — A secure user account (you will not use root day-to-day)
4. **Install Docker** — The tool that runs your app in isolated containers
5. **Download your code** — Clone the repository onto your server
6. **Configure your settings** — Set your database password and domain
7. **Start everything** — One command: `docker compose up -d --build`
8. **Install ISPConfig** — Your server management dashboard (handles Nginx, SSL, email)
9. **Point your domain** — Tell ISPConfig about your domain and enable HTTPS
10. **Go live** — Your site is running with a valid SSL certificate

### How to Follow build.md

Open `build.md` in any text editor or viewer. Then:

1. Open your terminal (on Mac: search for "Terminal" in Spotlight)
2. Follow each step **in order** — do not skip ahead
3. Type each command **exactly as shown** (copy-paste is safer)
4. Wait for each command to finish before typing the next one
5. Check the "Verify" sections to confirm each step worked

If a step fails, `build.md` includes the fix for every common error. If you encounter something not covered, email support@businesssimplifier.co.za with:
- Which step number you are on
- The exact error message (screenshot or copy-paste)
- Your VPS provider name

**Enterprise customers:** Your deployment is done for you. We will handle Part 2 entirely and hand you a live, working platform.

---

## Part 3: Managing Your Server with ISPConfig

ISPConfig is your server's control panel. It is the web interface where you manage your domain, SSL certificates, email accounts, and DNS — without ever touching Nginx config files directly.

### How to Access ISPConfig

```
https://YOUR_VPS_IP:8080
```

Replace `YOUR_VPS_IP` with the IP address from your hosting provider. Your browser will show a security warning the first time (the admin panel uses a self-signed certificate). Click "Advanced" → "Proceed" — this is safe for your own server.

Log in with the admin credentials that were displayed during installation (Step 10 in `build.md`).

### What You Can Do in ISPConfig

#### Manage Your Website

**Sites → [your domain]**

This is where your website configuration lives. You will rarely need to change anything here after initial setup, but it is useful to know:

- **Domain** tab: Your domain name and document root
- **Options** tab: The Nginx proxy directives that forward traffic to your Docker app
- **SSL** tab: Where Let's Encrypt is enabled — ISPConfig renews certificates automatically

#### Check SSL Status

**Sites → [your domain] → SSL**

If the "Let's Encrypt" checkbox is ticked and saved, your certificate is active and auto-renewing. You never need to manually renew. ISPConfig handles this every 60 days.

To verify: visit `https://yourdomain.com` — the padlock icon should be green/locked.

#### Manage DNS Records

**DNS → [your zone]**

If you pointed your domain's nameservers to your VPS, ISPConfig manages your DNS records here. Common records you might need to add:

| Record | When You Need It |
|--------|-----------------|
| A record | Pointing a subdomain to your VPS (e.g., `api.yourdomain.com`) |
| CNAME | Alias for another domain |
| MX | Email routing (already configured if you followed build.md) |
| TXT | SPF/DKIM for email deliverability, or domain verification |

#### Manage Email Accounts

**Email → Email Mailbox**

Create professional email addresses on your domain (e.g., `hello@yourdomain.com`, `support@yourdomain.com`). ISPConfig runs Postfix + Dovecot — industry-standard email servers.

Access webmail at: `https://YOUR_VPS_IP:8080/webmail` (Roundcube interface)

#### Monitor Your Server

**Monitor → Show System State**

See CPU usage, RAM, disk space, and running services. If your server is running slowly, check here first — you may need to upgrade your VPS plan.

---

## Part 4: Using Your AI Dashboard

Once your platform is live, here is how to use it day-to-day.

### Your Public Website

Visit `https://yourdomain.com`. This is what your customers see:

- **Hero Section** — Your value proposition with a demo video
- **How It Works** — A 5-step guide showing how simple your process is
- **Packages** — Your pricing tiers (Starter, Pro, Enterprise)
- **FAQ** — Answers to common customer questions
- **Footer** — Contact information and legal links

Every element is customisable by editing the source code (or requesting changes from us on Enterprise plans).

### The AI Chat

Your AI agent is accessible via the chat API. It:

1. Receives a customer's question
2. Consults the system prompt (your agent's personality and rules)
3. Searches your knowledge base for relevant context
4. Generates a response using the Ollama AI model running on your server
5. Returns the answer — all within seconds

**Key point:** Everything runs on YOUR server. Customer conversations never leave your infrastructure. No data is sent to OpenAI, Google, or any third party.

#### Testing the Chat

From your terminal or any API tool (like Postman):

```bash
curl -X POST https://yourdomain.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What packages do you offer?"}'
```

You should receive a JSON response with the AI's answer, tailored to your business.

#### Checking System Health

```bash
curl https://yourdomain.com/api/health
```

Returns `{"status":"ok","timestamp":"..."}` if everything is running normally.

### Customising Your AI Agent

Your AI agent's behaviour is controlled by the `agents.md` file inside your `app/` directory. You can change:

| Setting | What It Controls | Where to Edit |
|---------|-----------------|---------------|
| **Agent Name** | How the AI introduces itself | `agents.md` → Role Definition |
| **Tone** | Professional, friendly, technical, etc. | `agents.md` → Persona & Voice |
| **System Prompt** | The core instructions the AI follows | `agents.md` → System Prompt Template |
| **Guardrails** | What the AI refuses to do or discuss | `agents.md` → Guardrails |
| **Escalation Rules** | When to refer customers to a human | `agents.md` → Escalation Rules |
| **Knowledge Base** | The documents the AI draws answers from | Upload via admin or `docs/training/` |

After editing `agents.md`, restart the app for changes to take effect:

```bash
cd /opt/business-simplifier
docker compose restart app
```

### Managing Your Knowledge Base

The knowledge base is what makes your AI agent smart about YOUR business. Without it, the agent gives generic answers. With it, the agent speaks with authority about your products, services, and processes.

#### Adding Knowledge

1. Prepare your content as Markdown (.md), plain text (.txt), or PDF files
2. Place them in the `docs/training/` directory on your server
3. Restart the app: `docker compose restart app`

#### What to Include

- Product descriptions and specifications
- Pricing details and package comparisons
- Frequently asked questions (the more the better)
- Company policies (refund, shipping, support hours)
- How-to guides for your services
- Industry-specific terminology

#### Best Practices

- **Be specific.** "Our Pro package includes 3 AI agents, custom branding, and ISPConfig setup" is better than "The Pro package has more features."
- **Update regularly.** When you change your pricing or add a service, update the knowledge base.
- **One topic per document.** A file about returns policy should not also cover shipping. This helps the AI find the right context.
- **Use plain language.** The AI performs best with clear, straightforward writing.

---

## Part 5: Day-to-Day Maintenance

Your platform is designed to run itself. Here is what to check and when.

### Routine Tasks

| Task | How Often | What to Do |
|------|-----------|------------|
| Check containers are running | Weekly | SSH in, run `docker compose ps` — all should show "Up (healthy)" |
| Review AI responses | Weekly | Test with common customer questions, verify accuracy |
| Update knowledge base | As needed | Add new content when products/services change |
| SSL certificate renewal | Never | ISPConfig handles this automatically |
| Database backup | Weekly | Run the backup command below |
| Docker image updates | Monthly | Pull latest security patches |
| VPS system updates | Monthly | `sudo apt update && sudo apt upgrade -y` |

### Database Backup

Protect your data. Run this weekly (or set up a cron job):

```bash
cd /opt/business-simplifier

# Create a dated backup
docker compose exec postgres pg_dump -U bsi_user bsi_db > backup_$(date +%Y%m%d).sql

# Download to your Mac for safekeeping
# (from your Mac terminal, not the VPS)
scp deploy@YOUR_VPS_IP:/opt/business-simplifier/backup_*.sql ~/Desktop/
```

To restore from a backup:

```bash
docker compose exec -T postgres psql -U bsi_user bsi_db < backup_20261204.sql
```

### Updating Your Platform

When we release updates (you will be notified via email):

```bash
cd /opt/business-simplifier
git pull origin main
docker compose up -d --build
docker compose exec app npx prisma migrate deploy
```

This pulls the latest code, rebuilds the app, and applies any database changes. Total downtime: under 2 minutes.

### Disk Space Management

Docker builds can accumulate cached layers. If your server runs low on disk:

```bash
# Check disk usage
df -h

# Check Docker's disk usage
docker system df

# Clean up old build cache (safe — does not affect running containers)
docker builder prune -f

# Remove unused images
docker image prune -a
```

---

## Part 6: Support & Getting Help

### Self-Service Troubleshooting

Before contacting support, try these quick checks:

| Symptom | Quick Fix |
|---------|-----------|
| Site is down | SSH in → `docker compose ps` → if anything is not "Up", run `docker compose up -d` |
| AI gives wrong answers | Update your knowledge base with correct information, restart app |
| SSL certificate expired | Should not happen (ISPConfig auto-renews). Check: Sites → SSL → re-tick Let's Encrypt |
| Slow AI responses | First request after restart takes 30–60s (model loading). Subsequent requests: 2–5s |
| "502 Bad Gateway" | App container crashed. `docker compose logs app` to see the error, then `docker compose restart app` |
| Can't access ISPConfig | Check firewall: `sudo ufw allow 8080`. Access via `https://YOUR_VPS_IP:8080` |

### Contact Us

| Issue Type | Contact | Response Time |
|------------|---------|---------------|
| General questions | hello@businesssimplifier.co.za | 24 hours |
| Technical support | support@businesssimplifier.co.za | 12 hours |
| Site is down (Enterprise) | support@businesssimplifier.co.za (Priority) | 2 hours |
| Sales & upgrades | sales@businesssimplifier.co.za | 24 hours |
| Billing | accounts@businesssimplifier.co.za | 48 hours |

When contacting support, include:
1. Your domain name
2. Your package tier (Starter / Pro / Enterprise)
3. The exact error message or screenshot
4. Which step in this guide you were following

---

## You Own This

This is not a rental. This is not a subscription. The code on your server is yours — you paid for it, you deployed it, you control it.

You can:
- Modify any part of the code
- Change the design and branding
- Add new features or pages
- Switch hosting providers at any time
- Hire your own developer to extend it

What you have built is a real AI-powered business asset. It works while you sleep, answers your customers' questions, and costs you nothing beyond basic server hosting.

Welcome to the future of business automation — on your terms.
