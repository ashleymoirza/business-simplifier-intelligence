# How to Use Your BSI Agent
## A beginner's guide (works for every persona)

### 1. What you have
Your kit is a complete private AI. Inside it:
- `app/` — the program that actually runs the AI (chat page + brain).
- `agents.md` — the AI's personality, safety rules, and knowledge instructions.
- `build.md` — step-by-step server setup.
- `sop.md` — user manual (troubleshooting + updating knowledge).
- `deploy.sh` — the one-command installer.

### 2. Install it (once)
1. Put the whole kit folder on your server (Ubuntu 22.04/24.04).
2. Inside the kit folder, run:
   ```bash
   bash deploy.sh
   ```
   This installs Node 20, pgvector, the database, and starts the app.
3. Fill in your keys in `app/.env` (copy `app/.env.example` first) — your
   DeepSeek key, OpenAI key, and database URL.
4. Open `https://yourdomain.com` in a browser. You should see the chat page.

### 3. Teach it your documents (the knowledge base)
This is what makes the AI yours instead of generic:
1. Convert your PDFs/Docs to Markdown:
   ```bash
   pandoc file.pdf -o file.md
   ```
2. Drop the `.md` files into `app/docs/training/`.
3. Restart to re-embed:
   ```bash
   pm2 restart <agent-name>
   ```
4. Now it answers from those documents.

### 4. Chat with it
Type questions in the chat box. It answers from your documents and shows
"Sources: file.md" so you can check where each answer came from.

### 5. Update your knowledge anytime
- Add or replace `.md` files in `app/docs/training/`.
- `pm2 restart <agent-name>` to re-embed.
- New answers reflect the new documents right away.

### 6. Troubleshooting
- **Page won't load?** Run `pm2 status` — the app must be "online".
- **Wrong or missing answers?** Confirm the file is a `.md` inside
  `app/docs/training/`, then restart.
- **"Not secure" warning?** Wait ~2 minutes after enabling Let's Encrypt.
- **See errors?** Run `pm2 logs <agent-name>` to read what happened.
