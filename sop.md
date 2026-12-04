# sop.md — Knowledge Base Updates

- Knowledge lives in `docs/training/` as `.md` files.
- Use `##` or `###` headings — each heading is one retrievable chunk.
- Add a new `.md` file for a new product or service.
- Edit the existing file for a policy or pricing correction.
- One topic per file; plain language; be specific.
- Restart to load changes: `docker compose restart app`.
- Verify load: `docker compose logs app | grep '\[RAG\]'`.
- If a common question hits the fallback, add an FAQ entry.
- `.txt` and PDF files are ignored — convert to `.md`.