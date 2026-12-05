# sop.md — HR Policy & Handbook Assistant

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., a new policy PDF)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart hr-assistant
   ```

## 3. Best results
- Update the handbook each time a policy changes.
- Keep each policy under its own `##` heading (one searchable chunk).
- Verify anything critical against the official handbook.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs hr-assistant`
