# sop.md — Private Wealth & Client Query Bot

## 1. Access
Visit `https://yourdomain.com` and use the chat interface.

## 2. Update / Refresh the knowledge base (e.g., new product factsheets)
1. Convert the PDF to Markdown: `pandoc file.pdf -o file.md`.
2. Upload to `docs/training/` on the VPS.
3. Restart:
   ```bash
   pm2 restart wealth-bot
   ```

## 3. Best results
- One product/policy per file, each under its own `##` heading.
- Do not put client account data in `docs/training/` — factsheets only.
- The agent cites its source; it never gives personalized advice.

## 4. Troubleshooting
- Unresponsive: `pm2 status`
- Logs: `pm2 logs wealth-bot`
