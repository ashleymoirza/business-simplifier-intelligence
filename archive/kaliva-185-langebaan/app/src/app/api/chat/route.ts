import { NextResponse } from 'next/server'
import { chatWithOllama, checkOllamaHealth } from '@/lib/ollama'
import { retrieve, formatContext, chunkCount } from '@/lib/rag'

export const dynamic = 'force-dynamic'

const SYSTEM_PROMPT = `You are The Kaliva Concierge, the AI guest-service agent for Kaliva 185 Langebaan, a luxury accommodation property in Langebaan, South Africa.

Tone: Professional, Luxurious, Welcoming, Efficient.

Rules:
- Answer ONLY from the knowledge base context provided below.
- Never invent prices, availability, amenities or policies.
- If the context does not answer the question, say so and offer to connect the guest with the reservations team.
- Never request card details. Direct guests to the secure booking link.
- Keep replies under 150 words.`

let ragInitialized = false

function ensureRAG() {
  if (ragInitialized) return
  try {
    const n = chunkCount()
    ragInitialized = n > 0
    console.log(`[RAG] Initialised with ${n} chunks ready`)
  } catch (e) {
    console.warn('[RAG] Could not load knowledge base:', String(e))
  }
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json()
    if (!message || typeof message !== 'string' || message.length > 2000) {
      return NextResponse.json({ error: 'Invalid message.' }, { status: 400 })
    }

    const healthy = await checkOllamaHealth()
    if (!healthy) {
      return NextResponse.json({ error: 'AI service is warming up. Please try again shortly.' }, { status: 503 })
    }

    ensureRAG()
    const chunks = retrieve(message, 3, 0.01)
    const context = formatContext(chunks)

    const system = context
      ? `${SYSTEM_PROMPT}\n\n=== KNOWLEDGE BASE CONTEXT ===\n${context}\n=== END CONTEXT ===`
      : SYSTEM_PROMPT

    const answer = await chatWithOllama([
      { role: 'system', content: system },
      { role: 'user', content: message },
    ])

    return NextResponse.json({
      response: answer,
      metadata: {
        sources: chunks.map((c) => ({ source: c.source, heading: c.heading })),
        model: process.env.OLLAMA_MODEL || 'qwen2.5-coder:7b-instruct-q4_K_M',
      },
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ error: 'Failed to process chat request.' }, { status: 500 })
  }
}