# sop.md — Insurance Policy & Claims Triage Bot

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new policy documents)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart claims-bot
   ```

## 3. Best results
- One policy/coverage guide per file, each under its own `##` heading.
- Never put client claim data with PII in `docs/training/`.
- The agent cites its source; confirm coverage against the policy wording.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs claims-bot`
