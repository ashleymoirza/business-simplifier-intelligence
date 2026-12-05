# sop.md — Confidential Contract & Tender Review Bot

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new contracts or tenders)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart contract-bot
   ```

## 3. Best results
- One contract/tender per file, each clause group under its own `##` heading.
- The agent cites the clause — verify against the original before acting on it.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs contract-bot`
