#!/usr/bin/env python3
"""
agent_engine.py — Kaliva 185 local agent executor

Runs inside its own Docker container. Reads agents.md as the system prompt,
retrieves relevant chunks from docs/training/*.md via keyword overlap,
asks the local Ollama model, and returns a JSON action.
"""

import os
import json
import re
import subprocess
import logging
from typing import Any, Dict, List

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("kaliva_agent")

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://ollama:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5-coder:7b-instruct-q4_K_M")
DOCS_DIR = os.getenv("DOCS_DIR", "/app/docs/training")
AGENTS_MD_PATH = os.getenv("AGENTS_MD_PATH", "/app/agents.md")

STOP_WORDS = {
    'a','an','the','and','or','but','is','are','was','were','be','been','being',
    'to','of','in','on','at','by','for','with','about','as','into','through',
    'during','before','after','above','below','from','up','down','out','off',
    'over','under','again','further','then','once','here','there','when','where',
    'why','how','all','any','both','each','few','more','most','other','some',
    'such','no','nor','not','only','own','same','so','than','too','very','can',
    'will','just','should','now','i','you','he','she','it','we','they','what',
    'which','who','whom','this','that','these','those','am','do','does','did',
    'have','has','had','my','your','our','their','its','his','her'
}


def tokenize(text: str) -> List[str]:
    words = re.sub(r'[^a-z0-9\s]', ' ', text.lower()).split()
    return [w for w in words if len(w) > 1 and w not in STOP_WORDS]


def chunk_markdown(text: str, source: str) -> List[Dict[str, str]]:
    """Split markdown on heading level 1-3; merge tiny chunks."""
    out: List[Dict[str, str]] = []
    heading = "Introduction"
    buffer: List[str] = []

    def flush() -> None:
        body = "\n".join(buffer).strip()
        if body:
            out.append({"source": source, "heading": heading, "text": body})
        buffer.clear()

    for line in text.split("\n"):
        m = re.match(r'^(#{1,3})\s+(.*)$', line)
        if m:
            flush()
            heading = m.group(2).strip()
        else:
            buffer.append(line)
    flush()

    merged: List[Dict[str, str]] = []
    for c in out:
        if merged and len(c["text"]) < 100:
            merged[-1]["text"] += "\n\n" + c["text"]
        else:
            merged.append(c)
    return merged


class KnowledgeBase:
    def __init__(self, docs_dir: str):
        self.docs_dir = docs_dir
        self.chunks: List[Dict[str, str]] = []
        self._load()

    def _load(self) -> None:
        try:
            files = [f for f in os.listdir(self.docs_dir) if f.endswith(".md")]
        except FileNotFoundError:
            logger.warning("Docs directory not found: %s", self.docs_dir)
            return
        for fname in files:
            with open(os.path.join(self.docs_dir, fname), "r", encoding="utf-8") as fh:
                self.chunks.extend(chunk_markdown(fh.read(), fname))
        logger.info("Loaded %d chunks from %d files", len(self.chunks), len(files))

    def retrieve(self, query: str, top_k: int = 3, min_score: float = 0.01) -> List[str]:
        q = set(tokenize(query))
        if not q:
            return []
        scored = []
        for c in self.chunks:
            words = tokenize(c["text"])
            if not words:
                continue
            hits = sum(1 for w in words if w in q)
            score = hits / (len(words) ** 0.5)
            if score >= min_score:
                scored.append((score, c))
        scored.sort(key=lambda x: x[0], reverse=True)
        return [c["text"] for _, c in scored[:top_k]]


class AgentEngine:
    def __init__(self) -> None:
        self.kb = KnowledgeBase(DOCS_DIR)
        self.system_prompt = self._load_system_prompt()

    def _load_system_prompt(self) -> str:
        try:
            with open(AGENTS_MD_PATH, "r", encoding="utf-8") as fh:
                return fh.read()
        except FileNotFoundError:
            logger.error("agents.md not found at %s", AGENTS_MD_PATH)
            return "You are The Kaliva Concierge for Kaliva 185 Langebaan."

    def _build_prompt(self, user_query: str) -> str:
        context_chunks = self.kb.retrieve(user_query, top_k=3)
        context = "\n\n---\n\n".join(context_chunks) if context_chunks else "No relevant context found."
        return f"""{self.system_prompt}

---
Relevant Knowledge Base Context:
{context}
---

User Query: {user_query}

Respond in this JSON format only:
{{
    "thought": "Your reasoning",
    "action": "answer" | "handoff",
    "params": {{}},
    "response": "The message shown to the guest"
}}
"""

    def _call_ollama(self, prompt: str) -> str:
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {"temperature": 0.2, "num_predict": 2048},
        }
        try:
            res = subprocess.run(
                ["curl", "-s", "-X", "POST", f"{OLLAMA_URL}/api/generate",
                 "-d", json.dumps(payload)],
                capture_output=True, text=True, check=True,
            )
            return json.loads(res.stdout).get("response", "")
        except Exception as exc:
            logger.error("Ollama call failed: %s", exc)
            return json.dumps({"error": "Failed to reach Ollama"})

    def _parse(self, raw: str) -> Dict[str, Any]:
        m = re.search(r'\{.*\}', raw, re.DOTALL)
        candidate = m.group() if m else raw
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            logger.error("Could not parse model output: %s", raw[:200])
            return {"action": "answer", "response": "Let me connect you with our reservations team."}

    def run(self, user_query: str) -> Dict[str, Any]:
        logger.info("Query: %s", user_query)
        parsed = self._parse(self._call_ollama(self._build_prompt(user_query)))
        parsed.setdefault("action", "answer")
        parsed.setdefault("response", "Let me connect you with our reservations team.")
        return parsed


if __name__ == "__main__":
    engine = AgentEngine()
    logger.info("Kaliva agent engine ready. Model: %s", OLLAMA_MODEL)