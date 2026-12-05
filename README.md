# Business Simplifier Intelligence — Repository

The BSI hub: the marketing website (src/) plus all business, product, and
operations documentation.

## Core documentation (`docs/`)
| File | Purpose |
|------|---------|
| `BSI_Master_Bible.md` | Master reference — philosophy, stack, packages, RAG rules |
| `rag_standards.md` | RAG standards (chunking, metadata, hybrid search, grounding) |
| `rag_operational_mindset.md` | Hard tech boundaries (DeepSeek-only, pgvector, native stack) |
| `vps_setup_guide.md` | ISPConfig native deployment guide |
| `kit_tutorial.md` | How to build one kit (4 files) |
| `bsi_setup_tutorial.md` | Full end-to-end infrastructure setup (all parts) |

## Hermes config
| File | Purpose |
|------|---------|
| `agents.md` | Hermes's role definition (auto-loaded every session) — the BSI kit generator |

## Business & product
| Folder | Purpose |
|--------|---------|
| `Business Development/` | BD research (`BSI BD.md`) + generated Persona Kits |
| `Marketing/` | Reserved |
| `Product Manager/` | Reserved |

## Website
| Path | Purpose |
|------|---------|
| `src/` | Next.js marketing site source |
| `public/` | Static assets (video, images) |
| `assets/` | Misc assets |
| `archive/` | Case study (kaliva) — excluded from the build |
| `next.config.js`, `tailwind.config.js`, `tsconfig.json`, `package.json` | Build/config files |

## Deploy
`npm run build` → static export to `out/` → rsync to the VPS (`/opt/bsi/current`).
See `docs/vps_setup_guide.md`.
