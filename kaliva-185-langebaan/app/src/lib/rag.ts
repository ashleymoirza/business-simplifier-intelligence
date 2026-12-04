import fs from 'fs'
import path from 'path'

export interface Chunk {
  source: string
  heading: string
  text: string
}

const TRAINING_DIR = process.env.RAG_TRAINING_DIR || path.resolve(process.cwd(), '..', 'docs', 'training')
const STOP_WORDS = new Set([
  'a','an','the','and','or','but','is','are','was','were','be','been','being','to','of','in','on','at','by','for','with','about','as','into','through','during','before','after','above','below','from','up','down','out','off','over','under','again','further','then','once','here','there','when','where','why','how','all','any','both','each','few','more','most','other','some','such','no','nor','not','only','own','same','so','than','too','very','can','will','just','should','now','i','you','he','she','it','we','they','what','which','who','whom','this','that','these','those','am','do','does','did','have','has','had','my','your','our','their','its','his','her'
])

let chunks: Chunk[] = []
let loaded = false

function chunkMarkdown(text: string, source: string): Chunk[] {
  const lines = text.split('\n')
  const out: Chunk[] = []
  let heading = 'Introduction'
  let buffer: string[] = []

  const flush = () => {
    const body = buffer.join('\n').trim()
    if (body.length > 0) out.push({ source, heading, text: body })
    buffer = []
  }

  for (const line of lines) {
    const m = line.match(/^(#{1,3})\s+(.*)$/)
    if (m) {
      flush()
      heading = m[2].trim()
    } else {
      buffer.push(line)
    }
  }
  flush()

  const merged: Chunk[] = []
  for (const c of out) {
    if (merged.length > 0 && c.text.length < 100) {
      merged[merged.length - 1].text += '\n\n' + c.text
    } else {
      merged.push(c)
    }
  }
  return merged
}

export function loadKnowledgeBase(): void {
  if (loaded) return
  chunks = []
  try {
    const files = fs.readdirSync(/* turbopackIgnore: true */ TRAINING_DIR).filter((f) => f.endsWith('.md'))
    for (const file of files) {
      const raw = fs.readFileSync(path.join(/* turbopackIgnore: true */ TRAINING_DIR, file), 'utf-8')
      chunks.push(...chunkMarkdown(raw, file))
    }
    loaded = true
    console.log(`[RAG] Loaded ${chunks.length} chunks from ${files.length} files`)
  } catch (e) {
    console.warn('[RAG] Training directory not found:', TRAINING_DIR, String(e))
  }
}

function tokenize(s: string): string[] {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP_WORDS.has(w))
}

export function retrieve(query: string, topK = 3, minScore = 0.01): Chunk[] {
  if (!loaded) loadKnowledgeBase()
  const q = new Set(tokenize(query))
  if (q.size === 0) return []

  const scored = chunks.map((c) => {
    const words = tokenize(c.text)
    if (words.length === 0) return { c, score: 0 }
    let hits = 0
    for (const w of words) if (q.has(w)) hits++
    return { c, score: hits / Math.sqrt(words.length) }
  })

  return scored
    .filter((s) => s.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.c)
}

export function formatContext(chunks: Chunk[]): string {
  if (chunks.length === 0) return ''
  return chunks.map((c) => `[Source: ${c.source} — ${c.heading}]\n${c.text}`).join('\n\n---\n\n')
}

export function chunkCount(): number {
  if (!loaded) loadKnowledgeBase()
  return chunks.length
}