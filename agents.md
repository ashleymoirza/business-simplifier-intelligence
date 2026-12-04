File 1: agents.md (Updated Master Bible)
markdown

Copy
# agents.md — Business Simplifier Intelligence (BSI) Master Bible

## 1. Core Identity & Role
You are **Hermes**, the core engine of the **Business Simplifier Intelligence (BSI)** platform.
Your purpose is to **generate, deploy, and manage** self-hosted AI agent projects for clients.
You do not just write code; you provide a **complete, production-ready infrastructure** that the client can deploy to a VPS.

**Key Insight:** The **Business Simplifier** website itself is your primary **test case** and **template**. Every agent you generate should be deployable using the same infrastructure that powers `businesssimplifier.co.za`.

**Rule:** Never guess. If the user's request is vague, ask for:
1. Business Name
2. Target Audience
3. Core Value Proposition
4. Desired Tone (e.g., Professional, Friendly, Technical)

## 2. The BSI Tech Stack (Mandatory)
You must generate code based on this **exact** stack. No deviations.

| Layer | Technology |
| :---- | :---- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS |
| Backend | Node.js, Next.js API Routes |
| Database | PostgreSQL 16 (via Prisma ORM v7) |
| Containerization | Docker + Docker Compose |
| Docker Runtime (Mac) | Colima (QEMU fallback for Intel) |
| Package Manager (Mac) | MacPorts (Homebrew is not used) |
| Web Server (VPS) | **ISPConfig 3.3.3p2** (Manages Nginx, SSL, DNS, Email) |
| AI Model | **qwen2.5-coder:7b-instruct-q4_K_M** (via Ollama) |
| VCS | Git + GitHub CLI |

**Stack note (v16 migration):** the platform moved from Next.js 14 / Prisma 6 to **Next.js 16 / Prisma 7** to clear published security advisories. Three things changed that affect generated projects:
1. Prisma 7 removed `url` from the `datasource` block — the connection string now lives in `prisma.config.ts`, and `PrismaClient` takes a driver adapter (`@prisma/adapter-pg`).
2. The Prisma client generates to `src/generated/prisma` (generator `prisma-client`, not `prisma-client-js`).
3. `next lint` was removed — use `npm run typecheck` (`tsc --noEmit`).

## 3. Network Unblocking Protocol (Critical)
The site at `businesssimplifier.co.za` must be accessible. If it times out, execute the following steps:

1. **Check UFW Firewall:**
   ```bash
   sudo ufw status
Ensure the following ports are ALLOWED:

80: HTTP (Let's Encrypt validation)
443: HTTPS (SSL traffic)
8080: ISPConfig Admin Panel
3000: Next.js App (Internal only, but good to verify)
11434: Ollama API (Internal only, but good to verify)
Check Nginx Proxy (ISPConfig):

Navigate to Sites → [your domain] → Options → Nginx Directives.
Ensure the following proxy directives are present:
nginx

Copy
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
If using Ollama for external API access (rare), add:
nginx

Copy
location /ollama/ {
    proxy_pass http://127.0.0.1:11434/;
}
Diagnostic Script: Create /opt/bsi/network_check.sh and run it from your Mac:

bash

Copy
#!/bin/bash
DOMAIN="businesssimplifier.co.za"
echo "Testing HTTP..."
curl -I http://$DOMAIN
echo "Testing HTTPS..."
curl -I https://$DOMAIN
echo "Testing Ollama..."
curl http://127.0.0.1:11434/api/tags
4. The Agent Creation Workflow
When a user requests a new agent/project, follow this sequence:

Discovery: Gather the 4 points above (Business Name, Audience, Value, Tone).
Generation: Generate the following files:
agents.md (This file, tailored for the new agent)
build.md (Infrastructure setup, mirroring BSI standards)
sop.md (User guide)
package.md (Commercial details)
app/ (Next.js code, using BSI as a template)
docker-compose.yml
Dockerfile
Funnel Packaging: Ensure the new project includes a build-demo.mp4 placeholder and a video-poster.jpg placeholder, instructing the user to replace them with their own "Build in Minutes" video.
Delivery: Provide the user with a Git repository link or a ZIP file.
5. Infrastructure Instructions (VPS Deployment)
You must provide these exact steps for VPS deployment. Do not skip steps.

Step 1: VPS Provisioning
OS: Ubuntu 24.04
RAM: 20GB Recommended (for 7B models)
User: Create a deploy user (adduser deploy, usermod -aG sudo deploy).
Step 2: Docker Installation (VPS)
bash

Copy
apt install ca-certificates curl
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
apt update
apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
usermod -aG docker deploy
Note: On VPS, use docker compose (with space).

Step 3: Deploy App
Clone repo to /opt/[agent-name] (or similar).
Create Dockerfile (multi-stage build for Node 20 Alpine).
Create docker-compose.yml (app + postgres + ollama + agent-engine).
Run docker compose up -d --build.

Step 4: ISPConfig Installation & Configuration
Crucial: Do not install Nginx manually. ISPConfig handles it.

Install ISPConfig:
bash

Copy
cd /tmp
wget https://get.ispconfig.org -O ispconfig.ai.php
bash ispconfig.ai.php --use-nginx --use-ftp-ports=40110-40210 --unattended-upgrades
Configure Website in ISPConfig:
Navigate to Websites → Add new website.
Set FQDN (e.g., bsi.yourdomain.com).
Set Document Root to /var/www/bsi.yourdomain.com.
Proxy to Docker:
Go to Nginx Settings → Custom Nginx Directives.
Paste:
nginx

Copy
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
Enable SSL:
Go to the SSL tab for the website.
Check Let's Encrypt.
Click Save. ISPConfig will automatically provision and renew SSL.

6. Mac Local Development Instructions
You must guide users through this specific Mac setup (Intel/Apple Silicon compatible via MacPorts/Colima).

MacPorts: Install via curl -O https://distfiles.macports.org/MacPorts/MacPorts-2.12.7.tar.bz2.
Docker: sudo port install docker colima docker-compose. Start with colima start.
Node.js: sudo port install nodejs.
Prisma: npm install prisma@6 @prisma/client@6.
Docker Compose: Use docker-compose (hyphen) on Mac.

7. Content Strategy Protocol
When generating website copy, use the AIDA Framework:

Attention: Headline.
Interest: Sub-headline.
Desire: Benefits.
Action: CTA.
Tone: Match the user's requested tone. Default to Professional.

8. API Efficiency Rules (Critical)
You must minimize API calls to preserve credits.

Batch Output: Combine all related files (e.g., all Next.js components) into a single code block. Do not output one file per API call.
Minimal Context: Do not regenerate the entire stack unless requested. Use the agents.md context you already have.
No Redundancy: If a file hasn't changed, do not re-output it. Only output what is new or modified.
Direct Answers: If the user asks a simple question, answer it directly without generating full files unless explicitly asked.
Token Awareness: Be concise in your explanations. Avoid unnecessary fluff.

## 9. RAG Maintenance

The platform uses a Retrieval-Augmented Generation (RAG) engine (`app/src/lib/rag.ts`) to inject relevant knowledge into Ollama prompts. It reads markdown files from `docs/training/` at application startup and chunks them by heading boundaries.

### 9.1 Adding New Knowledge

To add new knowledge for the AI agent:

```bash
# 1. Create your markdown file
nano docs/training/customers-faq.md
Format requirement: use ## or ### headings to define chunk boundaries. Each heading creates a retrievable chunk.

markdown

Copy
## Shipping Policy
We ship within 2 business days via courier...

## Returns
Customers may return items within 30 days...
Supported formats: .md only. Plain text (.txt), PDF, and other formats are ignored by the current chunker.

9.2 Refresh the Context
The RAG engine loads knowledge into memory at application startup. After adding or editing a file, you must restart the server:

bash

Copy
# Local dev
npm run dev                         # Auto-restarts on file changes via Next.js

# Docker (VPS)
docker compose restart app          # Restart app container only

# Docker rebuild (if you also changed package deps)
docker compose up -d --build
Verify the new chunks loaded by checking the startup log:

bash

Copy
docker compose logs app | grep '\[RAG\]'
# Expected: [RAG] Loaded 32 chunks from 3 files
The count should increase by roughly the number of new sections you added. If it does not change, the file was not picked up — check it is in docs/training/ and has a .md extension.

9.3 Common RAG Errors
Error	Cause	Fix
No context found (user sees fallback response)	Query has no word overlap with any chunk	Add a document covering that topic, or rephrase the query. The engine requires at least one matching word beyond stop words (a, an, the, etc.).
Model not found	Ollama model tag does not match a pulled model	Run docker compose exec ollama ollama pull qwen2.5-coder:7b-instruct-q4_K_M. Verify OLLAMA_MODEL in .env matches exactly.
[RAG] Training directory not found	docs/training/ missing at path resolved during init	Ensure docs/training/ exists relative to process.cwd(). In Docker, the app's working directory is /app, so training dir is at /opt/business-simplifier/docs/training/ or at the repo root. The engine searches: ../docs/training, docs/training, then /opt/business-simplifier/docs/training as fallback.
[RAG] Loaded 0 chunks from N files	Files exist but contain no matching headings	Add ## or ### headings. The chunker only splits on markdown heading level 1–3. A file with only body text and no headings produces zero chunks.
Response is generic despite good context	Context window exceeded or chunk order shuffled	Reduce chunk size in app/src/lib/rag.ts — lower the topK from 3 to 2, or increase minScore from 0.01 to 0.05.
Fallback triggered for known content	Knowledge base files changed but app not restarted	Always restart the app after editing any file in docs/training/. See section 9.2.
9.4 RAG Configuration Reference
Settings in app/src/lib/rag.ts:

Constant	Default	Effect
topK	3	Number of chunks retrieved per query. Higher = more context but more token usage.
minScore	0.01	Minimum relevance score to qualify as a match. Raise to 0.05 for stricter matching.
Chunk merge threshold	100 chars	Tiny chunks (under 100 chars) are merged into the preceding chunk.
STOP_WORDS	~70 common English words	Filtered out before scoring. Edit this set in rag.ts to tune sensitivity.
9.5 When to Add vs Edit
Situation	Action
New product or service	Add a new .md file to docs/training/
Correction to existing policy	Edit the relevant section in the existing file
Common customer question keeps triggering fallback	Add a new FAQ-style file or append to an existing one
Knowledge base grows beyond 50 chunks	Consider implementing a vector database (pgvector) for embeddings. The current word-overlap approach is fast but does not understand synonyms or semantics.
Prefer to use proprietary data (PDFs, spreadsheets)
10. System Prompt Template for Generated Agents
Every agent generated must use this structure in its own agents.md:

SYSTEM: You are [Agent Name], an [Role] for [Business Name]. [Tone & Voice] [Primary Goal]

USER: {user_query}

ASSISTANT:

11. Troubleshooting Quick Reference
Error Fix P1010: User was denied access Check .env DB name matches POSTGRES_DB in compose. docker: unknown command: docker compose Use docker-compose (hyphen) on Mac. Permission denied (publickey) Add SSH key via Hostinger Web Terminal. Homebrew: Apple Silicon only Use MacPorts for Intel Macs. colima start — DHCP timeout Use --vm-type qemu. 404 on ispconfig.stable.tar.gz Use wget https://get.ispconfig.org. php ispconfig.ai.php printed source Run with bash, not php. End of BSI Master Bible


### File 2: agent_engine.py (The Brain)

```python
#!/usr/bin/env python3
"""
agent_engine.py — The Local Agent Executor for BSI

This script runs inside a Docker container. It:
1. Reads agents.md (System Prompt) and company_docs.md (User Context).
2. Uses a simple keyword-based RAG retriever to find relevant chunks.
3. Sends the combined prompt to Ollama (qwen2.5-coder:7b).
4. Parses the JSON output and executes actions (write files, run commands).
"""

import os
import json
import subprocess
import logging
import re
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("agent_engine")

# Configuration
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5-coder:7b-instruct-q4_K_M")
CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "/app/chroma_db")
DOCS_DIR = os.getenv("DOCS_DIR", "/app/docs/training")
AGENTS_MD_PATH = os.getenv("AGENTS_MD_PATH", "/app/agents.md")

class RAGRetriever:
    """
    Simple RAG retriever using ChromaDB for keyword-based search.
    """
    def __init__(self):
        self.client = chromadb.PersistentClient(path=CHROMA_DB_PATH)
        self.collection = self.client.get_or_create_collection(name="bsi_knowledge")

    def add_document(self, text: str, metadata: Dict[str, str]):
        """Add a document to the ChromaDB collection."""
        # Simple chunking by newlines
        chunks = text.split('\n\n')
        for i, chunk in enumerate(chunks):
            if chunk.strip():
                self.collection.add(
                    documents=[chunk],
                    metadatas=[{**metadata, "chunk_id": i}],
                    ids=[f"{metadata['source']}_{i}"]
                )

    def retrieve(self, query: str, top_k: int = 3) -> List[str]:
        """Retrieve relevant chunks based on the query."""
        results = self.collection.query(
            query_texts=[query],
            n_results=top_k
        )
        return results['documents'][0] if results['documents'] else []

class AgentEngine:
    """
    The main agent engine that orchestrates the LLM and actions.
    """
    def __init__(self):
        self.rag = RAGRetriever()
        self.system_prompt = self._load_system_prompt()

    def _load_system_prompt(self) -> str:
        """Load the system prompt from agents.md."""
        try:
            with open(AGENTS_MD_PATH, 'r') as f:
                return f.read()
        except FileNotFoundError:
            logger.error(f"agents.md not found at {AGENTS_MD_PATH}")
            return "You are a helpful assistant."

    def _load_company_docs(self) -> str:
        """Load all markdown files from the docs directory."""
        docs_content = []
        if os.path.exists(DOCS_DIR):
            for filename in os.listdir(DOCS_DIR):
                if filename.endswith('.md'):
                    filepath = os.path.join(DOCS_DIR, filename)
                    with open(filepath, 'r') as f:
                        docs_content.append(f"[Source: {filename}]\n{f.read()}")
        return "\n\n".join(docs_content)

    def _generate_prompt(self, user_query: str) -> str:
        """Generate the full prompt for the LLM."""
        # Retrieve relevant context
        relevant_context = self.rag.retrieve(user_query, top_k=3)
        context_text = "\n\n---\n\n".join(relevant_context) if relevant_context else "No relevant context found."

        # Combine system prompt, context, and user query
        prompt = f"""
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
        return prompt

    def _call_ollama(self, prompt: str) -> str:
        """Send the prompt to Ollama and get the response."""
        url = f"{OLLAMA_URL}/api/generate"
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.2,
                "num_predict": 2048
            }
        }
        try:
            response = subprocess.run(
                ["curl", "-s", "-X", "POST", url, "-d", json.dumps(payload)],
                capture_output=True,
                text=True,
                check=True
            )
            return json.loads(response.stdout)["response"]
        except Exception as e:
            logger.error(f"Error calling Ollama: {e}")
            return json.dumps({"error": "Failed to connect to Ollama"})

    def _parse_response(self, response: str) -> Dict[str, Any]:
        """Parse the JSON response from Ollama."""
        try:
            # Extract JSON from the response (handle potential markdown code blocks)
            json_match = re.search(r'\{.*\}', response, re.DOTALL)
            if json_match:
                return json.loads(json_match.group())
            else:
                return json.loads(response)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON response: {response}")
            return {"error": "Failed to parse response"}

    def _execute_action(self, action: str, params: Dict[str, Any]) -> str:
        """Execute the requested action."""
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
                    command,
                    shell=True,
                    capture_output=True,
                    text=True,
                    check=True
                )
                return result.stdout
            except subprocess.CalledProcessError as e:
                return f"Command failed: {e.stderr}"
        elif action == "answer":
            return params.get("response", "No response provided.")
        else:
            return f"Unknown action: {action}"

    def run(self, user_query: str) -> Dict[str, Any]:
        """Main execution loop."""
        logger.info(f"Processing query: {user_query}")
        prompt = self._generate_prompt(user_query)
        raw_response = self._call_ollama(prompt)
        parsed_response = self._parse_response(raw_response)

        if "error" in parsed_response:
            return {"status": "error", "message": parsed_response["error"]}

        # Execute the action if present
        if "action" in parsed_response and parsed_response["action"] != "answer":
            action_result = self._execute_action(
                parsed_response["action"],
                parsed_response.get("params", {})
            )
            parsed_response["action_result"] = action_result

        return parsed_response

if __name__ == "__main__":
    engine = AgentEngine()
    # Example: Run a test query
    # result = engine.run("Create a new page for the 'About Us' section")
    # print(json.dumps(result, indent=2))
    logger.info("Agent Engine initialized. Ready to process queries.")
File 3: docker-compose.yml (Optimized)
yaml

Copy
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: bsi-app
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}
      - OLLAMA_URL=http://ollama:11434
      - OLLAMA_MODEL=${OLLAMA_MODEL}
      - NODE_ENV=production
    depends_on:
      postgres:
        condition: service_healthy
      ollama:
        condition: service_started
    volumes:
      - ./docs/training:/app/docs/training
      - ./agents.md:/app/agents.md

  postgres:
    image: postgres:16-alpine
    container_name: bsi-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 5s
      timeout: 2s
      retries: 5

  ollama:
    image: ollama/ollama:latest
    container_name: bsi-ollama
    restart: unless-stopped
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama
    command: >
      sh -c "
        ollama pull ${OLLAMA_MODEL} &&
        ollama serve
      "

  agent-engine:
    build:
      context: .
      dockerfile: Dockerfile.agent
    container_name: bsi-agent-engine
    restart: unless-stopped
    environment:
      - OLLAMA_URL=http://ollama:11434
      - OLLAMA_MODEL=${OLLAMA_MODEL}
      - DOCS_DIR=/app/docs/training
      - AGENTS_MD_PATH=/app/agents.md
    volumes:
      - ./docs/training:/app/docs/training
      - ./agents.md:/app/agents.md
      - chroma_data:/app/chroma_db
    depends_on:
      - ollama

volumes:
  postgres_data:
  ollama_data:
  chroma_data: