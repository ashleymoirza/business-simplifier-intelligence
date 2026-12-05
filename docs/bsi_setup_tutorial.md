# BSI Infrastructure — Full Setup Tutorial
# How to build & ship private AI agents, from zero to live
# Version 1.0 | December 2026

This is the complete walkthrough. It covers every part of the BSI system in
order. Use it yourself, and ship it to clients as the "setup addon".

---

## What you're building (30-second version)

You sell **private AI agents** that run on the client's own server. You make
each one from a small set of reusable files (a "kit"). The agent answers
questions using the client's own documents, and because everything runs on the
client's server, their data never leaves their control.

One agent = 4 files + one server + one AI brain.

---

## The parts (what everything does)

| Part | What it is | What it does |
|------|-----------|--------------|
| Hermes (your computer) | The generator | Turns a client's niche into a ready-to-ship kit |
| The kit (4 files) | agents.md, build.md, sop.md, deploy.sh | The blueprint that becomes the agent |
| VPS | A rented server (Ubuntu) | Where the agent actually runs |
| ISPConfig | Free control panel | Manages the website, database, and SSL on the VPS |
| PostgreSQL + pgvector | Database + search extension | Stores the client's documents and searches them |
| DeepSeek API | The AI brain (Flash v4) | Writes the answers |
| RAG | "Search the documents, then answer" | Makes the agent accurate, not guessing |

**How they connect:** Hermes makes the kit → the kit runs on the VPS → the
agent reads the client's documents (PostgreSQL + pgvector) → DeepSeek writes
answers grounded in those documents → the client talks to it through a chat
page (Nginx + SSL).

---

## Step 1 — Set up your workspace (your computer)

This is the folder where all BSI work happens.

```
Business Simplifier Intelligence/
├── agents.md                 ← Hermes's role definition (auto-loaded)
├── README.md                 ← map of every file/folder
├── docs/                     ← the rules & guides (source of truth)
│   ├── BSI_Master_Bible.md   ← philosophy, stack, packages
│   ├── rag_standards.md      ← how the agent searches documents
│   ├── rag_operational_mindset.md ← hard tech boundaries
│   ├── vps_setup_guide.md    ← server setup, step by step
│   └── kit_tutorial.md       ← how to build one kit
├── Business Development/     ← research + generated kits
│   ├── BSI BD.md             ← the 10 personas & top 3
│   └── Persona Kits/         ← finished kits, one folder each
└── src/ + public/            ← your marketing website
```

**Set up Hermes (the generator).** Two things make Hermes "know" the BSI rules:

1. `agents.md` in the root — Hermes reads this automatically every session.
2. The `bsi-kit-builder` skill — Hermes loads it whenever the task is
   "build a kit / persona / RAG", and the skill tells Hermes to read `docs/`.

That is the whole generator setup. Test it: ask Hermes to build a kit, and it
will pull the rules from `docs/` and produce the 4 files.

---

## Step 2 — Pick a persona (decide what the agent does)

Before writing anything, answer four questions:

1. **Name** — what is the agent called?
2. **Niche** — who is it for?
3. **Goal** — what questions does it answer?
4. **Privacy reason** — why can't they just use ChatGPT?

Example: *"HR Policy Assistant" for small businesses, answering leave and
benefit questions, because employee data must stay private.*

(Ready-made choices are in `Business Development/BSI BD.md` — HR, Real Estate,
and Legal are the top three.)

---

## Step 3 — Build the kit (the 4 files)

Create one folder per persona, e.g. `Business Development/Persona Kits/hr-agent/`,
then write four files.

**1. `agents.md`** — the brain. The persona, the DeepSeek prompt, and this
mandatory block (the RAG rules):

```markdown
## RAG Context
You have access to the following documents. Always ground your answers in these documents. If the answer is not in the documents, state: "I don't have that information in my current training data."

Documents:
- {retrieved_chunks}
```

**2. `build.md`** — how to put it on a server (native stack, no Docker).

**3. `sop.md`** — the user manual, including how to refresh the knowledge base.

**4. `deploy.sh`** — the one-shot install script (Node 20 → pgvector → database
→ migrate → PM2).

Full details and examples are in `docs/kit_tutorial.md`. Working finished kits
live in `Business Development/Persona Kits/` — copy one and rename it.

---

## Step 4 — Set up the server (once per client)

1. Rent a VPS running **Ubuntu 22.04 or 24.04**.
2. SSH in and give it a domain name:
   ```bash
   ssh root@YOUR_VPS_IP
   hostnamectl set-hostname agent.yourdomain.com
   echo "127.0.0.1 agent.yourdomain.com" >> /etc/hosts
   ```
3. Install ISPConfig (one command, takes 10–15 minutes):
   ```bash
   cd /tmp
   wget https://get.ispconfig.org -O ispconfig.ai.php
   sudo bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
   ```
   It prints an admin URL (`https://YOUR_VPS_IP:8080`) and login.
4. In ISPConfig, go to **Sites → Databases** and create a database (`bsi_db`)
   and user (`bsi_user`). Save the credentials.
5. Install pgvector (the search extension):
   ```bash
   sudo apt-get install -y postgresql-16-pgvector
   sudo -u postgres psql -d bsi_db -c "CREATE EXTENSION IF NOT EXISTS vector;"
   ```

The complete version of every command is in `docs/vps_setup_guide.md`.

---

## Step 5 — Put documents into the knowledge base (RAG)

This is the addon that makes the agent accurate instead of generic.

1. **Convert the client's files to Markdown.** PDFs/Docs → `.md`:
   ```bash
   pandoc file.pdf -o file.md
   ```
2. **Split into chunks.** Each `##` heading becomes one searchable chunk
   (500–800 tokens, 10–20% overlap).
3. **Tag every chunk** with `source`, `date`, `section`, `author`.
4. **Store the files** in `docs/training/` inside the agent's project.
5. **Embed + search.** The agent uses hybrid search — keyword (BM25) plus
   meaning (pgvector) — re-ranked for precision.
6. **Refresh** any time documents change:
   ```bash
   pm2 restart <agent-name>
   ```

Rules are in `docs/rag_standards.md`; boundaries in
`docs/rag_operational_mindset.md`.

---

## Step 6 — Deploy the agent

On the client's VPS, in the agent's project folder:

1. Set the secrets in `.env` (never commit real keys):
   ```env
   DATABASE_URL="postgresql://bsi_user:PASSWORD@localhost:5432/bsi_db"
   DEEPSEEK_API_KEY="sk-..."
   EMBEDDINGS_MODEL="text-embedding-3-small"
   ```
2. Run the install script:
   ```bash
   ./deploy.sh <agent-name>
   ```
   This installs Node 20, pgvector, dependencies, migrates the database, and
   starts the app under PM2.
3. In ISPConfig, enable **Let's Encrypt** and paste the Nginx proxy block from
   `docs/vps_setup_guide.md` (it forwards `yourdomain.com` → the app on port
   3000).

The agent is now live at `https://agent.yourdomain.com`.

---

## Step 7 — Deliver to the client

| Tier | You ship |
|------|----------|
| DIY ($97–$197) | The 4 files + a video. Knowledge base is a placeholder. No support. |
| DFY ($497–$997) | + a custom persona + the data-ingestion guide. 1 week email support. |
| Done-For-You ($2,500+) | + you load their documents, deploy it, set up SSL, and do a 1-hour onboarding call. |

Package the kit folder as a ZIP, or push it to a private Git repo per client.

---

## Step 8 — Maintain

- **New documents?** Convert to `.md`, drop into `docs/training/`, `pm2 restart`.
- **Agent not responding?** `pm2 status` then `pm2 logs <agent-name>`.
- **"Not secure" after enabling SSL?** Wait ~2 minutes for Let's Encrypt.

---

## Full checklist (do it in this order)

- [ ] Workspace set up (folders + `docs/` + `agents.md` + skill)
- [ ] Persona chosen (name, niche, goal, privacy reason)
- [ ] 4 files written (`agents.md` has the RAG Context block)
- [ ] Server set up (FQDN → ISPConfig → database → pgvector)
- [ ] Documents converted to Markdown and chunked
- [ ] `.env` filled (no real keys committed)
- [ ] `deploy.sh` run + PM2 started
- [ ] Nginx proxy + SSL enabled
- [ ] Live at `https://agent.yourdomain.com`
- [ ] Delivered per tier
