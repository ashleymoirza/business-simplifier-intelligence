# sop.md — HR Policy & Handbook Assistant

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh RAG Data (e.g., a new PDF)
1. Convert the PDF to Markdown (`.md`) — use `pandoc file.pdf -o file.md` or paste the text into a `.md` file.
2. Upload it to `docs/training/` on the VPS (via `scp` or `git push`).
3. Restart the app to re-embed the new data:
   ```bash
   pm2 restart hr-agent
   ```

## 3. Best Results
- Update the handbook each time a policy changes.
- Keep each policy under its own `##` heading (this becomes one searchable chunk).
- The agent cites the source file — verify anything critical against the official handbook.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs hr-agent`
