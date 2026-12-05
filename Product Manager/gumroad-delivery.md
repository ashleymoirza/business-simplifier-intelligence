# Gumroad Delivery Runbook
# How to package & fulfil each BSI tier | December 2026

## What buyers receive, per tier

| Tier | Price | Delivery method | What's inside |
|------|-------|-----------------|---------------|
| DIY | $97 | Gumroad ZIP + private GitHub repo access | 10 persona kit blueprints + video. No support. |
| DFY | $497 | Gumroad ZIP (customized after intake) + email | DIY + custom persona + data guide + 1 week support. |
| DFY+ | $2,500+ | Manual (Cal.com booking → build & deploy) | DFY + we build the app, deploy it, SSL, onboarding, warranty. |

---

## Tier 1 — DIY ($97)

1. **Zip the kit.** One persona folder (or the full 10-persona pack) →
   `diy-agent-kit.zip`. Gumroad hosts the file; buyer downloads on payment.
   The kit is the *blueprint*: `agents.md`, `build.md`, `sop.md`.
2. **Grant GitHub access.** Add the buyer's GitHub username as a collaborator
   to the private `BSI-Persona-Kits` repo (GitHub → repo → Settings →
   Collaborators → Add). They clone:
   ```bash
   git clone https://github.com/ashleymoirza/BSI-Persona-Kits.git
   ```
3. **Done.** No customization, no support. (Optional: a short welcome email
   with the clone link and a pointer to the video.)

## Tier 2 — DFY ($497)

1. **Set a fixed price** ($497).
2. **Upload the base ZIP** as the Gumroad product file (instant download).
3. **Collect intake** after purchase — a 3-question email or post-purchase
   form: business name, niche, tone.
4. **Customize `agents.md` with Hermes** — generate the persona for their exact
   business and fill the placeholders.
5. **Deliver the customized kit** — email a new ZIP (or add it to the product
   page as a second file).
6. **Honour the 1-week email support** — reply to their questions for 7 days.

## Tier 3 — DFY+ ($2,500+)

1. **Book via Cal.com** (the DFY+ button already points there).
2. **Build the working agent** — take the blueprint and build + deploy the
   actual app on their server (load their documents, enable SSL). This is where
   the application (`BSI-Agent-App`) and `deploy.sh` come in.
3. **Run the 1-hour onboarding call.**
4. **Provide 30-day warranty** — fix anything that breaks in the first month.

---

## The GitHub repos

- `ashleymoirza/BSI-Persona-Kits` (private) — the 10 persona kit blueprints.
  DIY/DFY buyers get collaborator access to clone this.
- `ashleymoirza/BSI-Agent-App` (public) — the runnable agent app. **DFY+ only**:
  you use it when you build an agent for a client; DIY/DFY buyers never touch it.

Never give a buyer access to the BSI hub repo — it contains your Master Bible
and BD research.

## Rules

- DIY/DFY deliver the blueprint (`agents.md`, `build.md`, `sop.md`) — no app.
- The app + `deploy.sh` + server work is DFY+ only.
- Never ship a buyer the full BSI repo — only their persona folder or the
  persona-kits repo.
- Never commit real API keys — kits ship placeholders only.
- Every buyer-facing link: DIY/DFY → Gumroad, DFY+ → Cal.com.
