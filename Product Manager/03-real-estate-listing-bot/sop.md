# sop.md — POPIA Listing & CMA Bot

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new listings or CMAs)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart re-listing-bot
   ```

## 3. Best results
- One listing per file, each property under its own `##` heading.
- Refresh listings when prices or availability change.
- Confirm any price against the live listing — the agent cites its source.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs re-listing-bot`
