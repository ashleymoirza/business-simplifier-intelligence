# sop.md — HIPAA Patient Triage & FAQ Bot

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new intake forms or FAQs)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart triage-bot
   ```

## 3. Best results
- One topic per `##` heading (becomes one searchable chunk).
- Never put patient records or PHI in `docs/training/` — FAQs and protocols only.
- Review triage answers; the agent cites its source and never diagnoses.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs triage-bot`
