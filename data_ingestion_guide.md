# Data Ingestion Guide

## Overview

The Data Ingestion Guide teaches you how to prepare your business documents, FAQs, and knowledge base materials for integration with your private AI agent. Properly formatted data ensures your AI agent delivers accurate, contextually relevant responses to your customers.

## Supported Document Types

| Format | Extension | Notes |
|--------|-----------|-------|
| Markdown | `.md` | Preferred format — best for text content |
| Plain Text | `.txt` | Accepted, limited formatting |
| PDF | `.pdf` | Text-layer PDFs only (not scanned images) |
| CSV | `.csv` | For structured data (Q&A pairs, product lists) |

## File Structure

Place your documents in the `training/` directory at the project root:

```
training/
├── about-company.md        # Company overview, mission, values
├── faq.md                  # Frequently asked questions
├── products.md             # Products and services catalog
├── policies.md             # Terms, refunds, privacy policy
├── contact.md              # Contact details, hours, location
└── knowledge_base.md       # Extended reference material
```

## Markdown Formatting Rules

### Headings (H1–H3)
Use `#` for main topics, `##` for subtopics, `###` for details.

```markdown
# Company Overview
## Mission Statement
### Core Values
```

### Lists (Bulleted & Numbered)
Use `-` for bullet points, `1.` for numbered steps.

```markdown
- Service 1
- Service 2
- Service 3

1. First step
2. Second step
3. Third step
```

### Emphasis
Use `**bold**` for key terms, `*italic*` for emphasis.

```markdown
**Important:** Prices are quoted in USD.
*Terms and conditions apply.*
```

### Links
```markdown
[Contact Us](mailto:support@example.com)
[Privacy Policy](/privacy)
```

## FAQ Format — Best Practices

Structure each FAQ entry consistently:

```markdown
## Q: What are your business hours?

A: We are open Monday to Friday, 9:00 AM to 5:00 PM EST.
We are closed on public holidays.
```

**Keep answers concise** — 2–4 sentences per answer.
**One topic per entry** — split complex questions into separate FAQs.

## RAG Configuration

The system automatically indexes your documents when placed in the `training/` directory.

| Setting | Value |
|---------|-------|
| Chunk Size | 512 tokens |
| Chunk Overlap | 64 tokens |
| Top-K Retrieval | 5 |
| Embedding Model | Local (Ollama) |
| Vector Store | PostgreSQL (pgvector) |

## Naming Conventions

- Use lowercase with hyphens: `about-company.md`, `product-pricing.md`
- Avoid spaces and special characters
- Make filenames descriptive of content

## Delivery Checklist

Before submitting your data:

- [ ] All documents are in `.md` format (preferred)
- [ ] No scanned/ image-only PDFs
- [ ] FAQ entries follow Q: / A: format
- [ ] No confidential or personal customer data included
- [ ] Filenames use lowercase-hyphen convention
- [ ] Documents are placed in `training/` directory
- [ ] Run `build.sh --validate` to check formatting