import fs from 'fs';
import path from 'path';

// ─── Types ───────────────────────────────────────────────────────────────

export interface Chunk {
  source: string;        // filename
  heading: string;       // section heading
  content: string;       // full chunk text
  index: number;         // position in document
}

interface RAGEngine {
  ready: boolean;
  chunks: Chunk[];
}

// ─── Stop words for query tokenization ───────────────────────────────────

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'it', 'in', 'on', 'at', 'to', 'for', 'of', 'by',
  'with', 'and', 'or', 'but', 'not', 'so', 'if', 'as', 'be', 'do', 'has',
  'was', 'are', 'were', 'been', 'being', 'have', 'had', 'did', 'will',
  'would', 'can', 'could', 'may', 'might', 'shall', 'should', 'this',
  'that', 'these', 'those', 'what', 'which', 'who', 'whom', 'when',
  'where', 'how', 'why', 'all', 'each', 'every', 'both', 'few', 'more',
  'most', 'some', 'any', 'no', 'nor', 'not', 'only', 'own', 'same', 'very',
  'just', 'about', 'up', 'out', 'off', 'over', 'after', 'before', 'between',
  'through', 'during', 'without', 'from', 'into', 'than', 'then', 'also',
  'here', 'there', 'their', 'them', 'they', 'you', 'your', 'we', 'our',
]);

// ─── Tokenizer ───────────────────────────────────────────────────────────

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2 && !STOP_WORDS.has(t));
}

// ─── Chunk a markdown file ───────────────────────────────────────────────

function chunkMarkdown(
  source: string,
  text: string,
): Chunk[] {
  const lines = text.split('\n');
  const chunks: Chunk[] = [];

  let currentHeading = '(root)';
  let currentContent: string[] = [];
  let headingLevel = 0;

  function flush() {
    if (currentContent.length === 0) return;
    chunks.push({
      source,
      heading: currentHeading,
      content: currentContent.join('\n').trim(),
      index: chunks.length,
    });
    currentContent = [];
  }

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,4})\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      if (level <= 3) {
        flush();
        currentHeading = headingMatch[2].trim();
        headingLevel = level;
        continue;
      }
    }
    currentContent.push(line);
  }
  flush();

  // Merge tiny chunks (< 100 chars) into the previous chunk
  const merged: Chunk[] = [];
  for (const chunk of chunks) {
    if (merged.length > 0 && chunk.content.length < 100) {
      merged[merged.length - 1].content += '\n\n' + chunk.content;
    } else {
      merged.push(chunk);
    }
  }

  return merged;
}

// ─── Relevance scoring (word-overlap TF) ────────────────────────────────

function scoreChunk(queryTokens: string[], chunk: Chunk): number {
  const chunkText = chunk.content + ' ' + chunk.heading;
  const chunkTokens = tokenize(chunkText);
  if (chunkTokens.length === 0) return 0;

  const chunkTokenSet = new Set(chunkTokens);
  let matches = 0;
  for (const qt of queryTokens) {
    if (chunkTokenSet.has(qt)) matches++;
  }
  // Normalize by sqrt of chunk length to avoid length bias
  return matches / Math.sqrt(chunkTokens.length);
}

// ─── RAG Engine ──────────────────────────────────────────────────────────

const engine: RAGEngine = { ready: false, chunks: [] };

const TRAINING_DIR = process.env.RAG_TRAINING_DIR || '';

function resolveTrainingDir(): string {
  if (TRAINING_DIR) return TRAINING_DIR;
  // Try relative to project root (works in both dev and Docker)
  const candidates = [
    path.resolve(process.cwd(), '..', 'docs', 'training'),
    path.resolve(process.cwd(), 'docs', 'training'),
    '/opt/business-simplifier/docs/training',
  ];
  // In Docker standalone, cwd = /app, training dir = ../docs/training
  // In dev, cwd = app, training dir = ../docs/training
  // Fallback to first that exists
  return candidates[0];
}

export function loadKnowledgeBase(dir?: string): void {
  const trainingDir = dir || resolveTrainingDir();

  if (!fs.existsSync(trainingDir)) {
    console.warn(`[RAG] Training directory not found: ${trainingDir}`);
    engine.ready = false;
    engine.chunks = [];
    return;
  }

  const files = fs.readdirSync(trainingDir)
    .filter(f => f.endsWith('.md'))
    .map(f => path.join(trainingDir, f));

  let allChunks: Chunk[] = [];
  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const filename = path.basename(filePath);
    const fileChunks = chunkMarkdown(filename, content);
    allChunks = allChunks.concat(fileChunks);
  }

  engine.chunks = allChunks;
  engine.ready = allChunks.length > 0;

  console.log(`[RAG] Loaded ${allChunks.length} chunks from ${files.length} files`);
}

export function retrieve(
  query: string,
  topK: number = 3,
  minScore: number = 0.01,
): Chunk[] {
  if (!engine.ready || engine.chunks.length === 0) return [];

  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const scored = engine.chunks
    .map(chunk => ({ chunk, score: scoreChunk(queryTokens, chunk) }))
    .filter(s => s.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return scored.map(s => s.chunk);
}

export function formatContext(chunks: Chunk[]): string {
  if (chunks.length === 0) return '';
  return chunks.map((c, i) => `[${i + 1}] From ${c.source} — ${c.heading}:\n${c.content}`).join('\n\n---\n\n');
}

export function isReady(): boolean {
  return engine.ready;
}

export function chunkCount(): number {
  return engine.chunks.length;
}