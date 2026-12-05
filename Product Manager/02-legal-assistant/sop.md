# sop.md — Attorney-Client Privileged Legal Assistant

## 1. Access
Visit `https://yourdomain.com` (attorney/paralegal only).

## 2. Update / Refresh the knowledge base (e.g., new precedents)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Redact client PII before uploading.
3. Upload to `docs/training/` on the VPS.
4. Restart:
   ```bash
   pm2 restart legal-assistant
   ```

## 3. Best results
- One matter/precedent per file, each under its own `##` heading.
- The agent cites its source — verify citations against the original document.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs legal-assistant`
