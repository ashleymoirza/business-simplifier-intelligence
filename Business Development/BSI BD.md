# BSI BD — Persona Product Portfolio
# Chief Business Developer | Business Simplifier Intelligence
# Date: December 2026

## 1. Market Research Summary

The market timing is ideal for BSI's "private AI" positioning. Key signals (2025–2026):

- **SMB AI adoption is accelerating fast** — 66% of US small businesses now use AI (up from 23% in 2023), and UK business adoption doubled to 32% in a single year.
- **Data privacy is the #1 blocker, not price or interest** — 72% of small business owners rank data privacy as a top AI concern; 38% of non-adopters cite privacy/security as the reason they haven't adopted. 63% worry about IP leakage, 63% about data breaches.
- **Regulated verticals are the highest-margin, deepest-moat opportunity** — legal, healthcare, insurance, finance, and real estate all report both high demand and the strongest reluctance to use public LLMs (fear of compliance/liability). "Private" isn't a feature there — it's the entry requirement.
- **Vertical beats horizontal** — the agents that survive serve one buyer who already pays a human to do the job (contract review for law firms, billing for clinics, claims triage for insurers). RAG over a firm's own documents is the primary value add, which is exactly BSI's stack.

**Strategic conclusion:** BSI should not sell a generic "chatbot." It should sell a *private, self-hosted* version of the exact vertical assistant a business already needs — the privacy wedge is what lets BSI win against OpenAI/Anthropic in these niches.

---

## 2. The 10 Persona Products

| # | Persona Name | Target Niche | Pain Point (why *private* AI) | Complexity (1–10) | Monetization |
|---|---|---|---|---|---|
| 1 | The HIPAA-Compliant Patient Triage & FAQ Bot | Private Clinics & Medical Practices | Patient health data cannot legally touch public LLMs (HIPAA); staff waste hours answering the same intake/FAQ questions | 7 | High |
| 2 | The Attorney-Client Privileged Legal Assistant | SME Law Firms | Case files and precedents are privileged (GDPR / POPIA); public ChatGPT violates privilege and leaks strategy | 6 | High |
| 3 | The POPIA-Compliant Listing & CMA Bot | Real Estate Agencies | Buyer/seller PII and confidential comparables must stay in-house (POPIA); agents re-answer the same listing questions daily | 5 | High |
| 4 | The Private Wealth & Client Query Bot | Financial Advisors | Client financials and advice trails are regulated (FAIS/FCA); off-the-shelf tools risk client data exposure | 6 | High |
| 5 | The HR Policy & Employee Handbook Assistant | SMBs (all sectors) | Employee PII and internal policies must not leak; every SMB has an unread handbook the staff keeps asking about | 4 | Medium* |
| 6 | The Confidential Contract & Tender Review Bot | Construction / Procurement | Bids, tenders and contracts are commercially confidential; misquoting a clause costs real money | 7 | Medium |
| 7 | The Accounting & Tax FAQ Bot | Accounting Firms & Bookkeepers | Client financial records are sensitive (POPIA/GDPR); seasonal FAQ volume (tax deadlines) overwhelms staff | 5 | High |
| 8 | The Tenant & Lease Assistant | Property Managers | Tenant PII and lease terms are protected (POPIA); repetitive tenant/lease queries eat admin time | 5 | Medium |
| 9 | The Insurance Policy & Claims Triage Bot | Insurance Brokers | PII + claim data are regulated (FSCA/FCA); brokers drown in "where's my claim" status queries | 6 | Medium |
| 10 | The Student Records & Admissions Assistant | Private Schools | Student records are protected (POPIA); admissions and parent FAQs are high-volume and repetitive | 4 | Medium |

\* Medium *margin per deal*, but the widest addressable market — high total volume.

---

## 3. Prioritization (Ease of Build vs. Market Demand)

**Tier A — Build first (easy to build + high demand):**
1. #5 HR Policy & Handbook Assistant (complexity 4)
2. #3 Real Estate Listing & CMA Bot (complexity 5)
3. #7 Accounting & Tax FAQ Bot (complexity 5)

**Tier B — High demand, worth the extra build effort:**
4. #4 Private Wealth Query Bot (6)
5. #2 Attorney-Client Privileged Legal Assistant (6)
6. #1 HIPAA Patient Triage Bot (7)

**Tier C — Solid niche, medium demand, ship after A/B:**
7. #8 Tenant & Lease Assistant (5)
8. #10 Student Records Assistant (4)
9. #9 Insurance Claims Triage Bot (6)
10. #6 Contract & Tender Review Bot (7)

Ranking logic: a persona's priority = (market demand × willingness to pay) ÷ build complexity. Document-only RAG personas (no external API integrations) cluster at complexity 4–5 and ship fastest; the 6–7s add structured extraction, citation/guardrail rigor, or compliance nuance that raise build cost but also raise price and lock-in.

---

## 4. Why the Top 3

**#5 HR Policy & Handbook Assistant — the entry product.**
Every SMB with staff has an employee handbook and HR questions nobody wants to answer. It's pure document RAG (flat .md/PDFs, no integrations), so it's the fastest and cheapest agent to ship — highest margin per hour of build. It doubles as BSI's lead magnet: once a business has this, the upsell path to the DFY+ and other personas is natural.

**#3 Real Estate Listing & CMA Bot — the fastest-buying niche.**
Real estate is the non-tech sector with the fastest AI adoption (45% UK adoption, top of all non-tech industries). Agents are document-heavy (listings, CMAs, area reports, compliance packs), which is a textbook RAG fit, and they already pay for software — willingness to pay is proven. In South Africa, POPIA on buyer/seller PII is the exact objection that kills public-AI use, making "private, on your own server" the differentiator rather than a nice-to-have.

**#2 Attorney-Client Privileged Legal Assistant — the highest LTV.**
Law firms bill by the hour, so time saved converts directly to revenue — the strongest willingness-to-pay of any niche. Attorney-client privilege means a law firm *cannot* ethically use public ChatGPT on client matters, so private AI is a must-have, not a luxury. Once a firm's precedents are loaded into the knowledge base, switching costs are high → strong retention and long-term lock-in. Build cost is higher (citation/guardrail rigor) but it commands the premium price point.

---

## 5. Stack Fit Confirmation

All 10 personas are achievable on the BSI stack (Next.js 14 + DeepSeek Flash v4 + PostgreSQL + ISPConfig/Nginx). Every one is RAG-over-documents at its core, with no exotic integrations required at launch — the 6–7 complexity personas only add stricter guardrails, structured prompt templates, and citation of source chunks. None require agentic tool-calling or external APIs to ship a v1.
