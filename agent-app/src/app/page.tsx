"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
  sources?: string[];
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const q = input.trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.answer ?? "Error: " + (data.error ?? "unknown"), sources: data.sources },
      ]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: "Sorry, something went wrong." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-center mb-1">Private AI Assistant</h1>
        <p className="text-center text-sm text-gray-400 mb-6">
          Your data stays on your server.
        </p>

        <div className="flex flex-col gap-3 mb-4">
          {messages.length === 0 && (
            <p className="text-sm text-gray-500 text-center">
              Ask a question about your documents to get started.
            </p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-lg p-3 text-sm ${
                m.role === "user"
                  ? "bg-teal-500/10 border border-teal-500/30 self-end max-w-[85%]"
                  : "bg-slate-800/60 border border-slate-700 self-start max-w-[85%]"
              }`}
            >
              <p className="whitespace-pre-wrap">{m.text}</p>
              {m.sources && m.sources.length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  Sources: {m.sources.join(", ")}
                </p>
              )}
            </div>
          ))}
          {loading && <p className="text-xs text-gray-500">Thinking…</p>}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask a question…"
            className="flex-1 rounded-lg bg-slate-800 border border-slate-700 px-4 py-2 text-sm focus:outline-none focus:border-teal-500"
          />
          <button
            onClick={send}
            disabled={loading}
            className="rounded-lg bg-teal-500 text-slate-950 font-semibold px-4 py-2 text-sm hover:bg-teal-400 disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
