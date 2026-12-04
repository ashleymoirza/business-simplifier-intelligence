#!/usr/bin/env python3
"""
agent_engine.py — The Local Agent Executor for BSI

Reads agents.md (system prompt) and docs/training/*.md (knowledge base),
retrieves relevant chunks via ChromaDB, sends the combined prompt to Ollama,
parses the JSON reply and executes the requested action.
"""

import os
import json
import subprocess
import logging
import re
from typing import List, Dict, Any
import chromadb

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("agent_engine")

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5-coder:7b-instruct-q4_K_M")
CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "/app/chroma_db")
DOCS_DIR = os.getenv("DOCS_DIR", "/app/docs/training")
AGENTS_MD_PATH = os.getenv("AGENTS_MD_PATH", "/app/agents.md")


class RAGRetriever:
    """Keyword/vector search over the local knowledge base."""

    def __init__(self):
        self.client = chromadb.PersistentClient(path=CHROMA_DB_PATH)
        self.collection = self.client.get_or_create_collection(name="bsi_knowledge")

    def add_document(self, text: str, metadata: Dict[str, str]):
        chunks = text.split('\n\n')
        for i, chunk in enumerate(chunks):
            if chunk.strip():
                self.collection.add(
                    documents=[chunk],
                    metadatas=[{**metadata, "chunk_id": i}],
                    ids=[f"{metadata['source']}_{i}"]
                )

    def retrieve(self, query: str, top_k: int = 3) -> List[str]:
        results = self.collection.query(query_texts=[query], n_results=top_k)
        return results['documents'][0] if results['documents'] else []


class AgentEngine:
    """Orchestrates the LLM call and any resulting action."""

    def __init__(self):
        self.rag = RAGRetriever()
        self.system_prompt = self._load_system_prompt()

    def _load_system_prompt(self) -> str:
        try:
            with open(AGENTS_MD_PATH, 'r') as f:
                return f.read()
        except FileNotFoundError:
            logger.error(f"agents.md not found at {AGENTS_MD_PATH}")
            return "You are a helpful assistant."

    def _load_company_docs(self) -> str:
        docs_content = []
        if os.path.exists(DOCS_DIR):
            for filename in os.listdir(DOCS_DIR):
                if filename.endswith('.md'):
                    filepath = os.path.join(DOCS_DIR, filename)
                    with open(filepath, 'r') as f:
                        docs_content.append(f"[Source: {filename}]\n{f.read()}")
        return "\n\n".join(docs_content)

    def _generate_prompt(self, user_query: str) -> str:
        relevant_context = self.rag.retrieve(user_query, top_k=3)
        context_text = "\n\n---\n\n".join(relevant_context) if relevant_context else "No relevant context found."

        return f"""
{self.system_prompt}

---
Relevant Knowledge Base Context:
{context_text}
---

User Query: {user_query}

Please respond in the following JSON format:
{{
    "thought": "Your thought process here...",
    "action": "write_file" | "run_command" | "answer",
    "params": {{ /* action-specific parameters */ }},
    "response": "The final answer to the user"
}}
"""

    def _call_ollama(self, prompt: str) -> str:
        url = f"{OLLAMA_URL}/api/generate"
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {"temperature": 0.2, "num_predict": 2048}
        }
        try:
            response = subprocess.run(
                ["curl", "-s", "-X", "POST", url, "-d", json.dumps(payload)],
                capture_output=True, text=True, check=True
            )
            return json.loads(response.stdout)["response"]
        except Exception as e:
            logger.error(f"Error calling Ollama: {e}")
            return json.dumps({"error": "Failed to connect to Ollama"})

    def _parse_response(self, response: str) -> Dict[str, Any]:
        try:
            json_match = re.search(r'\{.*\}', response, re.DOTALL)
            return json.loads(json_match.group() if json_match else response)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON response: {response}")
            return {"error": "Failed to parse response"}

    def _execute_action(self, action: str, params: Dict[str, Any]) -> str:
        if action == "write_file":
            filepath = params.get("filepath", "")
            content = params.get("content", "")
            try:
                os.makedirs(os.path.dirname(filepath), exist_ok=True)
                with open(filepath, 'w') as f:
                    f.write(content)
                return f"File written to {filepath}"
            except Exception as e:
                return f"Error writing file: {e}"
        elif action == "run_command":
            command = params.get("command", "")
            try:
                result = subprocess.run(
                    command, shell=True, capture_output=True, text=True, check=True
                )
                return result.stdout
            except subprocess.CalledProcessError as e:
                return f"Command failed: {e.stderr}"
        elif action == "answer":
            return params.get("response", "No response provided.")
        return f"Unknown action: {action}"

    def run(self, user_query: str) -> Dict[str, Any]:
        logger.info(f"Processing query: {user_query}")
        parsed_response = self._parse_response(self._call_ollama(self._generate_prompt(user_query)))

        if "error" in parsed_response:
            return {"status": "error", "message": parsed_response["error"]}

        if "action" in parsed_response and parsed_response["action"] != "answer":
            parsed_response["action_result"] = self._execute_action(
                parsed_response["action"], parsed_response.get("params", {})
            )
        return parsed_response


if __name__ == "__main__":
    engine = AgentEngine()
    logger.info("Agent Engine initialized. Ready to process queries.")