# sop.md — Student Records & Admissions Assistant

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new fee schedules or policies)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart admissions-bot
   ```

## 3. Best results
- One guide/policy per file, each under its own `##` heading.
- Never put student records or PII in `docs/training/`.
- The agent cites its source; confirm fees and deadlines against the official schedule.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs admissions-bot`
