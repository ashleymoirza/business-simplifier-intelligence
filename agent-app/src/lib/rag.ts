import { prisma } from "./db";
import { embed } from "./embeddings";

// Chunk text into ~600-token segments (≈2400 chars) with ~10% overlap.
export function chunkText(text: string, maxChars = 2400, overlap = 240): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  const chunks: string[] = [];
  let start = 0;
  while (start < clean.length) {
    const end = Math.min(start + maxChars, clean.length);
    chunks.push(clean.slice(start, end));
    if (end >= clean.length) break;
    start = end - overlap;
  }
  return chunks;
}

export interface RetrievedChunk {
  content: string;
  source: string;
  score: number;
}

// Hybrid retrieval: pgvector cosine similarity, with a keyword fallback.
export async function retrieve(query: string, topK = 5): Promise<RetrievedChunk[]> {
  // 1. Vector search (primary)
  const [qEmbedding] = await embed([query]);
  const vectorStr = `[${qEmbedding.join(",")}]`;

  const vectorRows = await prisma.$queryRaw<
    { content: string; source: string; score: number }[]
  >`
    SELECT c.content, d.title AS source,
           1 - (c.embedding <=> ${vectorStr}::vector) AS score
    FROM "Chunk" c
    JOIN "Document" d ON d.id = c."documentId"
    ORDER BY c.embedding <=> ${vectorStr}::vector
    LIMIT ${topK}
  `;

  // 2. Keyword fallback (for terms the vector miss may not catch)
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
  const keywordRows = terms.length
    ? await prisma.chunk.findMany({
        where: {
          OR: terms.map((t) => ({ content: { contains: t, mode: "insensitive" as const } })),
        },
        include: { document: { select: { title: true } } },
        take: topK,
      })
    : [];

  const merged = new Map<string, RetrievedChunk>();
  for (const r of vectorRows) {
    merged.set(r.source + r.content.slice(0, 60), {
      content: r.content,
      source: r.source,
      score: Number(r.score),
    });
  }
  for (const k of keywordRows) {
    const key = k.document.title + k.content.slice(0, 60);
    if (!merged.has(key)) {
      merged.set(key, { content: k.content, source: k.document.title, score: 0.1 });
    }
  }

  return [...merged.values()].sort((a, b) => b.score - a.score).slice(0, topK);
}
