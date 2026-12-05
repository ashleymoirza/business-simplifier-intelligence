# BSI RAG Standards & Best Practices
# Version: 1.0 | Date: December 2026

## 1. RAG Philosophy
RAG allows our agents to answer questions based on **specific user data** (PDFs, Docs, Wikis) rather than generic training data. This ensures accuracy and privacy.

## 2. Data Ingestion Best Practices
1. **Chunking:** Split large documents into semantic chunks (500-800 tokens) with 10-20% overlap.
2. **Metadata:** Every chunk must have metadata: `source`, `date`, `section`, `author`.
3. **Cleaning:** Remove headers, footers, and page numbers before embedding.
4. **Format:** Store training data in Markdown (`.md`) for best LLM comprehension.

## 3. Retrieval Strategy
1. **Hybrid Search:** Use both Keyword Search (BM25) and Vector Search (Embeddings) for best accuracy.
2. **Recency Bias:** Prioritize newer documents if multiple match.
3. **Source Grounding:** The agent MUST cite the source file for every answer.

## 4. System Prompt Integration
The `agents.md` for every product MUST include a "RAG Context" section:
```markdown
## RAG Context
You have access to the following documents. Always ground your answers in these documents. If the answer is not in the documents, state: "I don't have that information in my current training data."

Documents:
- {retrieved_chunks}

5. Tech Stack for RAG
Embeddings: text-embedding-3-small (OpenAI) or nomic-embed-text (Local) for cost efficiency or Deepseek equivalent
Vector DB: PostgreSQL with pgvector extension (Keeps stack native/simple).
Re-ranking: Cross-encoder for final precision.
Inference: DeepSeek Flash v4 ONLY.