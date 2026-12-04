'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// ─── Types ───────────────────────────────────────────────────────────────

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: {
    rag?: boolean;
    chunks?: number;
    sources?: { source: string; heading: string }[];
    fallback?: boolean;
  };
}

interface ChatResponse {
  response: string;
  timestamp: string;
  metadata?: ChatMessage['metadata'];
}

// ─── Dashboard Page ─────────────────────────────────────────────────────

export default function DashboardPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ─── Send Message ───────────────────────────────────────────────────

  async function sendMessage() {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data: ChatResponse = await res.json();

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: data.timestamp,
        metadata: data.metadata,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }

  // ─── Clear Chat ─────────────────────────────────────────────────────

  function clearChat() {
    setMessages([]);
    setError(null);
  }

  // ─── Handle Enter key ───────────────────────────────────────────────

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  // ─── Format timestamp for display ───────────────────────────────────

  function formatTime(iso: string): string {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  // ─── Render ─────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 flex flex-col">
      {/* ═══ Header ═══ */}
      <header className="border-b border-white/5 bg-slate-900/80 backdrop-blur-md">
        <div className="container-max flex items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.44 16.98l-2.19-2.19m-2.19 2.17h14.36m-.48 2.17v-2.3a4.23 4.23 0 01-4.5 1.75l-14.36-3.02a4.23 4.23 0 015.1 2.72l.86-1.39m-5.31.57c-.19.21-.38.42-.76.84l-1.2-1.6m-.76.84-.76.84z"/>
            </svg>
            <div>
              <h1 className="font-mono text-lg font-bold text-white">AI Dashboard</h1>
              <p className="text-xs text-gray-500">Business Simplifier Intelligence</p>
            </div>
          </div>

          <button
            onClick={clearChat}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-sm text-gray-400 hover:bg-white/5 hover:text-red-400 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M3 3h18v-3a2 2 0 00 4 4h-2v-4M8 3v1h7M12 5l-3 1M15 5l3-1M12 8l-6-2" />
            </svg>
            Clear Chat
          </button>
        </div>
      </header>

      {/* ═══ Messages Area ═══ */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Welcome message when chat is empty */}
          {messages.length === 0 && !error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <svg className="w-16 h-16 mx-auto mb-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.44 16.98l-2.19-2.19m-2.19 2.17h14.36m-.48 2.17v-2.3a4.23 4.23 0 01-4.5 1.75l-14.36-3.02a4.23 4.23 0 015.1 2.72l.86-1.39m-5.31.57c-.19.21-.38.42-.76.84l-1.2-1.6m-.76.84-.76.84z"/>
              </svg>
              <h2 className="font-mono text-2xl font-bold text-white mb-3">
                Ask me anything
              </h2>
              <p className="text-gray-400 max-w-md mx-auto">
                I can answer questions about Business Simplifier packages, deployment, hosting, and how to get started.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
                {[
                  'What packages do you offer?',
                  'How do I deploy my AI agent?',
                  'What VPS specs do I need?',
                ].map(q => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="glass rounded-lg px-3 py-2 text-xs text-left text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Message bubbles */}
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                  msg.role === 'user'
                    ? 'bg-teal-500/15 border border-teal-500/30 text-gray-100'
                    : 'bg-white/5 border border-white/10 text-gray-200 backdrop-blur-md'
                }`}
              >
                {/* Source badges (AI messages only) */}
                {msg.role === 'assistant' && msg.metadata?.sources && msg.metadata.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {msg.metadata.sources.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-teal-500/20 text-teal-400 border border-teal-500/20">
                        {s.source.replace('.md', '')} — {s.heading.length > 30 ? s.heading.slice(0, 28) + '…' : s.heading}
                      </span>
                    ))}
                  </div>
                )}

                {/* Message text */}
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </div>

                {/* Footer: timestamp + RAG indicator */}
                <div className="flex items-center gap-2 mt-2 text-[10px]">
                  <span className="text-gray-600">{formatTime(msg.timestamp)}</span>
                  {msg.role === 'assistant' && msg.metadata?.rag && (
                    <span className="text-teal-500/60 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 5l3 2m-3 2l3 2m-3 0l-4-5a4 4 0 003 5l4 5m3-4a4 4 0 00-3-5a4 4 0 00-6.22-4.05z"/>
                      </svg>
                      RAG
                    </span>
                  )}
                  {msg.metadata?.fallback && (
                    <span className="text-yellow-500/60">fallback</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md max-w-[80%]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map(i => (
                      <span key={i} className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 font-mono">Thinking…</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Error banner */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center"
            >
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-3 text-center backdrop-blur-md">
                <p className="text-sm text-red-400 font-mono">{error}</p>
                <button onClick={() => setError(null)} className="mt-2 text-xs text-gray-500 hover:text-gray-300">
                  Dismiss
                </button>
              </div>
            </motion.div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* ═══ Input Area ═══ */}
      <footer className="border-t border-white/5 bg-slate-900/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message…"
                rows={1}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 font-mono placeholder-gray-600 resize-none outline-none transition-colors focus:border-teal-500/40 focus:shadow-lg focus:shadow-teal-500/20"
                disabled={isLoading}
              />
            </div>

            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="flex items-center justify-center w-11 h-11 rounded-xl btn-neon disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M22 2l1 14M0 2l1 14m9.6 14.4l3 4.2M0 2l8 3m8 3l8-3M12 5h-8M12 5h8" />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-[10px] text-gray-600 text-center font-mono">
            Responses are generated by your local Ollama AI. Data never leaves your server.
          </p>
        </div>
      </footer>
    </div>
  );
}