# Training data

Drop your documents here as Markdown (`.md`) files, one per source.

Rules:
- Convert PDFs/Docs to `.md` first: `pandoc file.pdf -o file.md`.
- One topic per `##` heading (each heading becomes one searchable chunk).
- After adding files, run the ingest endpoint or `pm2 restart <agent>` to
  re-embed.

Example file — `employee-handbook.md`:
```
# Employee Handbook

## Leave Policy
Full-time employees earn 20 days of leave per year…

## Remote Work
Remote work is permitted with manager approval…
```
