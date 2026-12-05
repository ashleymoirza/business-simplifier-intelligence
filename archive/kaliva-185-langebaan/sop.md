# Kaliva 185 Langebaan — Owner's Guide

Welcome. You own a complete, self-hosted AI booking platform for Kaliva 185 Langebaan. No subscriptions, no per-booking fees, no data leaving your server. This guide covers the day-to-day: managing enquiries, keeping the knowledge base accurate, and handling the guest journey.

---

## What You Received

| Item | What It Is |
|------|------------|
| **Source Code** | Complete Git repository for the platform |
| **build.md** | Server deployment instructions |
| **sop.md** | This guide |
| **package.md** | Commercial and package details |
| **agents.md** | Your AI concierge's persona and rules |
| **knowledge_base.md** | Property facts the AI answers from |
| **Docker Files** | One-command deployment containers |

Everything runs on your VPS. Guest conversations never leave your infrastructure.

---

## Part 1: Accessing Your Platform

| What | Where |
|------|-------|
| Public website | `https://kaliva185.co.za` |
| AI concierge chat | `https://kaliva185.co.za/dashboard` |
| Server panel (ISPConfig) | `https://YOUR_VPS_IP:8080` |
| Server SSH | `ssh deploy@YOUR_VPS_IP` |
| Admin CRM | `https://kaliva185.co.za/admin/dashboard` (browser prompts for `ADMIN_USER` / `ADMIN_PASSWORD`) |

ISPConfig manages your domain, SSL certificates, DNS and email. You rarely need to touch it after setup.

---

## Part 2: How the AI Concierge Works

1. A guest asks a question in the chat.
2. The platform retrieves the most relevant sections from `docs/training/*.md`.
3. The local Ollama model (`qwen2.5-coder:7b-instruct-q4_K_M`) writes the reply using only that context.
4. The guest sees an answer with its source cited.

**The first reply after a restart takes 30–60 seconds** while the model loads. After that, replies take 2–5 seconds. This is normal.

### What the Concierge Will and Won't Do

| Will | Won't |
|------|-------|
| Describe rooms, amenities, rates, seasons | Confirm a price not in the knowledge base |
| Explain booking and cancellation policy | Take card details in chat |
| Recommend local attractions and directions | Promise refunds or upgrades |
| Hand off to your reservations team | Discuss other guests or staff |

Handoffs arrive as a warm message telling the guest your team will take over. Watch for these and respond promptly.

---

## Part 3: Managing Your Knowledge Base

The knowledge base is what makes the concierge accurate about **your** property. It lives in `docs/training/`.

### Adding or Updating Knowledge

```bash
ssh deploy@YOUR_VPS_IP
cd /opt/kaliva-185
nano docs/training/knowledge_base.md
```

Use `##` or `###` headings — each heading becomes a retrievable chunk:

```markdown
## Check-In & Check-Out
Check-in from 14:00. Check-out by 10:00.

## Pool & Braai Area
Guests have private access to the pool and covered braai area.
```

Then reload:

```bash
docker compose restart app
```

Confirm the new content loaded:

```bash
docker compose logs app | grep '\[RAG\]'
# Expected: [RAG] Loaded N chunks from M files
```

If the count did not change, the file is not being read — check it is in `docs/training/` with a `.md` extension and contains headings.

### What to Keep Current

| Update when… | Section to edit |
|--------------|-----------------|
| Rates change by season | Rates & Seasons |
| A room is renovated or removed | Rooms & Suites |
| Holiday or event dates change | Availability & Minimum Stays |
| Policies change | Booking, Cancellation & Payment |
| New local attraction opens | Local Area & Experiences |

**Be specific.** "The Ocean Suite sleeps 2, has a king bed, sea view and private deck" beats "the suite is nice."

---

## Part 4: Day-to-Day Operations

### Routine Checks

| Task | How Often | How |
|------|-----------|-----|
| Containers healthy | Weekly | `docker compose ps` — all "Up (healthy)" |
| Test concierge answers | Weekly | Ask 3 common guest questions |
| Review handoffs | Daily | Check chat dashboard for escalations |
| Database backup | Weekly | Command below |
| System updates | Monthly | `sudo apt update && sudo apt upgrade -y` |

### Database Backup

```bash
cd /opt/kaliva-185
docker compose exec postgres pg_dump -U kaliva_user kaliva_db > backup_$(date +%Y%m%d).sql
```

Restore:

```bash
docker compose exec -T postgres psql -U kaliva_user kaliva_db < backup_20261204.sql
```

### Updating the Platform

```bash
cd /opt/kaliva-185
git pull origin main
docker compose up -d --build
```

Downtime is under two minutes.

### Disk Space

```bash
docker system df
docker builder prune -f
docker image prune -a
```

---

## Part 5: Troubleshooting

| Symptom | Fix |
|---------|-----|
| Site down | `docker compose ps`, then `docker compose up -d` |
| Concierge gives wrong answers | Knowledge base is out of date — update and `docker compose restart app` |
| Concierge says it doesn't know | The topic is missing from `docs/training/` — add it |
| Slow first reply | Model loading; wait 60s |
| 502 Bad Gateway | `docker compose logs app`, then `docker compose restart app` |
| SSL padlock missing | ISPConfig → Sites → SSL → tick Let's Encrypt, save |
| Can't reach ISPConfig | `sudo ufw allow 8080`, then `https://YOUR_VPS_IP:8080` |
| Admin CRM asks for a login | Expected — set `ADMIN_USER` / `ADMIN_PASSWORD` in `app/.env`, then `docker compose restart app` |
| Admin CRM returns 503 | `ADMIN_PASSWORD` is empty. Set it and restart the app. |
| `prisma generate` fails at build | Prisma 7 needs `DATABASE_URL` present while loading `prisma.config.ts`; the Dockerfile sets a build-time default. |

---

## Part 6: Support

| Issue | Contact | Response |
|-------|---------|----------|
| General | hello@kaliva185.co.za | 24 hours |
| Technical | support@kaliva185.co.za | 12 hours |
| Site down | support@kaliva185.co.za (Priority) | 2 hours |
| Billing | accounts@kaliva185.co.za | 48 hours |

Include your domain, the exact error, and which step you were on.

---

## You Own This

The code, the configuration and the infrastructure are yours. Modify the design, add pages, change providers, or hire your own developer. There is no licence server and no kill switch.

Your only recurring cost is the VPS — roughly R100–R350/month.