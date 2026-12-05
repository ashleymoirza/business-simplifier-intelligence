# sop.md — Attorney-Client Privileged Legal Assistant

## 1. Access
Visit `https://yourdomain.com` and use the chat interface (attorney/paralegal only).

## 2. Update / Refresh RAG Data (e.g., new precedents or templates)
1. Convert PDFs to Markdown (`.md`) — use `pandoc file.pdf -o file.md` or paste text into a `.md` file.
2. Upload to `docs/training/` on the VPS (via `scp` or `git push`).
3. Restart to re-embed:
   ```bash
   pm2 restart legal-agent
   ```

## 3. Best Results
- One matter/precedent per file, each under its own `##` heading.
- Redact client PII before uploading.
- The agent cites the source — always verify citations against the original document.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs legal-agent`
