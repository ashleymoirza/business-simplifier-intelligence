# Hermes Agent Kit — Deployment Guide

## Overview

The Hermes Agent Kit is a complete, self-contained ZIP archive that gives you everything needed to deploy your own self-improving AI agent on your own VPS. No cloud dependencies, no recurring SaaS fees — full ownership of your AI infrastructure.

This kit is how Business Simplifier Intelligence (BSI) packages and delivers Hermes-powered AI agents. Each kit generates a project with the core files needed to build, deploy, and maintain a custom agent.

## What's Inside the ZIP

### `agents.md`
The master configuration file that defines who your AI agent is:
- Agent identity, role description, and system prompt
- Persona, voice, and tone guidelines
- Knowledge base (RAG) configuration
- Tool capabilities and guardrails
- Escalation rules for out-of-scope queries

This is the "brain" of your agent. Edit this file to change how your agent behaves.

### `build.md`
The infrastructure setup manual covering:
- VPS provisioning (specs, provider recommendations)
- Ubuntu 24.04 LTS setup
- Docker & Docker Compose installation
- PostgreSQL 16 configuration
- Ollama AI model setup (local inference)
- SSL via Let's Encrypt
- Nginx reverse proxy configuration

### `sop.md`
Standard Operating Procedures for running your agent:
- Daily, weekly, and monthly maintenance tasks
- Backup procedures (database, configs, knowledge base)
- Monitoring and logging best practices
- Troubleshooting common issues
- Security update procedures

### `docker-compose.yml`
Production-ready Docker Compose stack with:
- `app` — Next.js server (port 3000)
- `postgres` — PostgreSQL 16 database
- `ollama` — Self-hosted AI inference (qwen2.5)
- `nginx` — Reverse proxy with SSL
- Health checks, resource limits, network isolation

### `Dockerfile`
Multi-stage Docker build:
- Stage 1: Install npm dependencies
- Stage 2: Generate Prisma client, build Next.js
- Stage 3: Minimal production image

### `deploy.sh`
The one-command deployment script — the "secret sauce" that automates:
1. Checks prerequisites (curl, git, Docker) — installs if missing
2. Clones the agent repository into `/opt/bsi`
3. Prompts for database password and domain name
4. Optionally installs ISPConfig (`--ispconfig` flag for DFY)
5. Deploys with Docker Compose or native PM2
6. Verifies everything is running and prints the live URL

## System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| VPS RAM | 2 GB | 4 GB |
| Disk | 20 GB | 40 GB |
| OS | Ubuntu 22.04 | Ubuntu 24.04 LTS |
| Docker | 24.x | 29.x |
| Domain | Any | With SSL |

## Deployment Time

- **DIY Kit:** 30–60 minutes (run `bash deploy.sh`)
- **DFY Kit:** We configure your agent — 1-2 business days
- **DFY+:** Full white-glove deployment in under 24 hours

## How Hermes Uses This Kit

Hermes (the self-improving AI) reads these files as its training data. The `agents.md` file defines its personality and knowledge. The `build.md` and `deploy.sh` teach it how to set up its own infrastructure. This is what makes Hermes "self-improving" — it can read, understand, and execute its own deployment and maintenance procedures.

## Support

- **DIY Kit:** Source code and documentation only. No direct support.
- **DFY Kit:** 1 week email support included.
- **DFY+:** Full VPS deployment, Nginx & SSL, 1-hour onboarding call, 30-day warranty.