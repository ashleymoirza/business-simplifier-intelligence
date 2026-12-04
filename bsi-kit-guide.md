# BSI Kit — Deployment Package

## Overview

The BSI Kit is a complete, self-contained ZIP archive that provides everything you need to deploy your own private AI agent on your own VPS. No cloud dependencies, no recurring SaaS fees — full ownership from day one.

## What's Inside the ZIP

### `agents.md`
The master configuration file for your AI agent. Defines:
- Agent identity, role, and system prompt
- RAG configuration (knowledge base, embedding model, vector store)
- Model provider settings (Ollama, model name, temperature, context window)
- Escalation rules for out-of-scope queries
- Guardrails and tone guidelines

### `build.md`
The complete build manual. Covers:
- VPS provisioning (recommended specs, provider options)
- Ubuntu 24.04 LTS initial setup
- Docker and Docker Compose installation
- PostgreSQL 16 configuration
- Ollama AI model setup
- SSL certificate provisioning via Let's Encrypt
- Nginx reverse proxy configuration
- Environment variable configuration

### `sop.md`
Standard Operating Procedures for ongoing management:
- Daily, weekly, and monthly maintenance tasks
- Backup procedures (database, configuration, knowledge base)
- Monitoring and logging best practices
- Troubleshooting common issues
- Security update procedures
- Performance optimization guidelines

### `docker-compose.yml`
Production-ready Docker Compose configuration defining:
- `app` service — Next.js application server (port 3000)
- `postgres` service — PostgreSQL 16 database
- `ollama` service — Self-hosted AI inference engine
- `nginx` service — Reverse proxy with SSL termination
- All services configured with appropriate resource limits, health checks, and network isolation

### `Dockerfile`
Multi-stage Docker build for the Next.js application:
- Stage 1 (dependencies): Install npm packages
- Stage 2 (builder): Generate Prisma client, build Next.js
- Stage 3 (runner): Minimal production image (only standalone output + public assets)

### `deploy.sh`
One-command deployment script that:
1. Checks system requirements (OS, RAM, Docker)
2. Clones or pulls the latest repository
3. Creates required directories and environment files
4. Starts all Docker services
5. Verifies health of each service
6. Prints deployment summary with URLs and credentials

## System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| VPS RAM | 2 GB | 4 GB |
| Disk | 20 GB | 40 GB |
| OS | Ubuntu 22.04 | Ubuntu 24.04 LTS |
| Docker | 24.x | 29.x |
| Domain | Any | With SSL |

## Deployment Time

- **DIY:** 30–60 minutes (following build.md)
- **With Quick Start Video:** Under 30 minutes

## Support

This package includes the source code and documentation only. No direct support is provided — the `build.md` and `sop.md` are designed to be self-sufficient.