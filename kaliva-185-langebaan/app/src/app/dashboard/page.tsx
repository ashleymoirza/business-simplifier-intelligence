'use client'

import { useEffect, useRef, useState } from 'react'

interface Msg {
  role: 'user' | 'assistant'
  content: string
  sources?: { source: string; heading: string }[]
}

const SUGGESTIONS = [
  'What is the check-in time?',
  'What are your peak season rates?',
  'Is the pool private?',
]

export default function DashboardPage() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(text: string) {
    const msg = text.trim()
    if (!msg || loading) return
    setError('')
    setInput('')
    setMessages((m) => [...m, { role: 'user', content: msg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed.')
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: data.response, sources: data.metadata?.sources },
      ])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="grid-bg absolute inset-0 animate-grid-scroll opacity-30" />
      <div className="glow-orb left-1/2 top-0 h-64 w-64 -translate-x-1/2 bg-teal-500/15" />

      <header className="relative border-b border-white/5 px-6 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-teal-400">Kaliva 185</p>
            <h1 className="text-lg font-semibold">Concierge</h1>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-slate-400 transition hover:border-teal-500/40 hover:text-teal-300"
            >
              Clear chat
            </button>
          )}
        </div>
      </header>

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 overflow-y-auto px-6 py-8">
        {messages.length === 0 && (
          <div className="glass mx-auto mt-10 max-w-lg rounded-xl p-8 text-center">
            <p className="mb-4 text-slate-300">
              Ask me about rooms, rates, the lagoon, or the West Coast National Park.
            </p>
            <div className="flex flex-col gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-left text-sm text-slate-300 transition hover:border-teal-500/40 hover:text-teal-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${
                m.role === 'user'
                  ? 'border border-teal-500/30 bg-teal-500/15 text-teal-50'
                  : 'glass text-slate-200'
              }`}
            >
              <p className="whitespace-pre-wrap">{m.content}</p>
              {m.sources && m.sources.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.sources.map((s, j) => (
                    <span
                      key={j}
                      className="rounded border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 font-mono text-[10px] text-purple-300"
                    >
                      {s.source} · {s.heading}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="glass flex gap-1.5 rounded-xl px-4 py-3">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-2 w-2 animate-bounce rounded-full bg-teal-400"
                  style={{ animationDelay: `${d * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottom} />
      </div>

      <div className="relative border-t border-white/5 px-6 py-4">
        <div className="mx-auto max-w-4xl">
          {error && (
            <p className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
              {error}
            </p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex gap-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  send(input)
                }
              }}
              placeholder="Ask the concierge…"
              className="input-neon"
            />
            <button type="submit" disabled={loading || !input.trim()} className="btn-neon shrink-0">
              Send
            </button>
          </form>
          <p className="mt-2 text-center font-mono text-[10px] text-slate-600">
            Answers grounded in the Kaliva 185 knowledge base · runs on your own server
          </p>
        </div>
      </div>
    </main>
  )
}