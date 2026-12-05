# sop.md — Real Estate Listing & CMA Assistant

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh RAG Data (e.g., new listings or CMA PDFs)
1. Convert PDFs to Markdown (`.md`) — use `pandoc file.pdf -o file.md` or paste text into a `.md` file.
2. Upload to `docs/training/` on the VPS (via `scp` or `git push`).
3. Restart to re-embed:
   ```bash
   pm2 restart re-agent
   ```

## 3. Best Results
- One listing per file, each property under its own `##` heading.
- Refresh listings/CMAs when prices or availability change.
- The agent cites the source — always confirm prices against the live listing.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs re-agent`
