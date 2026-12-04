# Data Ingestion Guide — Training Your Hermes Agent

## Overview

This guide teaches you how to prepare your business documents, FAQs, and knowledge base materials for training your Hermes AI agent. Properly formatted data ensures your agent delivers accurate, contextually relevant responses.

Hermes uses a RAG (Retrieval-Augmented Generation) architecture. It reads your training documents, indexes them, and retrieves the most relevant content when answering questions. The quality of your training data directly determines the quality of your agent's responses.

## Supported File Formats

| Format | Extension | Notes |
|--------|-----------|-------|
| Markdown | `.md` | Preferred — best for text content with structure |
| Plain Text | `.txt` | Accepted, limited formatting |
| PDF | `.pdf` | Text-layer PDFs only (not scanned images) |
| CSV | `.csv` | For structured data (Q&A pairs, product lists) |

## Recommended File Structure

Place your documents in the `training/` directory at your project root:

```
training/
├── about-company.md        # Company overview, mission, values
├── faq.md                  # Frequently asked questions
├── products.md             # Products and services catalog
├── policies.md             # Terms, refunds, privacy policy
├── contact.md              # Contact details, hours, location
└── knowledge_base.md       # Extended reference material
```

## Markdown Formatting Guide

### Headings
Use `#` for main topics, `##` for subtopics, `###` for details.

```markdown
# Company Overview
## Mission Statement
### Core Values
```

### Lists
Use `-` for bullet points, `1.` for numbered steps.

```markdown
- Service A
- Service B

1. First step
2. Second step
```

### Emphasis and Links
```markdown
**Important:** Prices in USD.
[Contact Us](mailto:support@example.com)
```

## FAQ Format — Best Practices

Structure every FAQ entry the same way:

```markdown
## Q: What are your business hours?

A: We are open Monday to Friday, 9:00 AM to 5:00 PM EST.
We are closed on public holidays.
```

- Keep answers to 2–4 sentences
- One topic per entry
- Use the exact `Q:` / `A:` prefix pattern

## RAG Configuration

The system indexes your documents automatically when placed in `training/`.

| Setting | Value |
|---------|-------|
| Chunk Size | 512 tokens |
| Chunk Overlap | 64 tokens |
| Top-K Retrieval | 5 |
| Embedding Model | Local (Ollama) |
| Vector Store | PostgreSQL |

## Naming Conventions

- Use lowercase with hyphens: `about-company.md`, `product-pricing.md`
- No spaces or special characters
- Filenames should describe the content

## Delivery Checklist

Before submitting your data to the DFY team:

- [ ] All documents in `.md` format (preferred)
- [ ] No scanned or image-only PDFs
- [ ] FAQ entries follow `Q:` / `A:` format
- [ ] No confidential or personal customer data
- [ ] Filenames use lowercase-hyphen convention
- [ ] Documents placed in `training/` directory

## How Hermes Learns From Your Data

1. You upload files to `training/`
2. Hermes chunks and indexes each document
3. When a user asks a question, Hermes retrieves the top 5 most relevant chunks
4. Hermes generates a response grounded in your data
5. The more high-quality data you provide, the better Hermes performs