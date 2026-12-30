# ⚡ Enterprise n8n Automation Ecosystem

> Production-grade, fault-tolerant n8n & AI automation architectures built with Supabase idempotency locks, Cloud/Local LLM privacy gateways, decoupled zero-data-loss error vaults, and multi-channel CRM orchestration.

**Architect:** Vivek Kumar — n8n Automation Expert  
**Portfolio & Links:** [LinkedIn](https://www.linkedin.com/in/vivek-n8n-dev) · [Gumroad Store](https://vivekn8ndev.gumroad.com)

---

## 🏛️ Engineering Standards (SOP)
Every system in this repository adheres to strict production standards documented in [`standards/n8n-working-rules.md`](standards/n8n-working-rules.md):

- **🔒 Inbound Security & Credential Hygiene:** Token/Header-authenticated webhooks; all API keys and OAuth tokens managed strictly in n8n Credentials Vault (never hardcoded).
- **🛡️ Decoupled Zero-Data-Loss Safety Net:** Independent `Error Trigger` watchdogs capturing failed execution snapshots to Supabase PostgreSQL + instant Telegram alerts.
- **⚡ Idempotency & Deduplication:** Pre-execution database locks (`message_id` / `call_id` UNIQUE constraints) preventing duplicate CRM entries and wasted LLM credits.
- **🧠 GDPR Privacy Gateway:** Config-driven routing between Cloud LLMs (**Groq**) and 100% Local LLMs (**Ollama**) with automatic error fallback.
- **💰 0-Cost First Architecture:** Engineered to run reliably on generous free tiers before incurring platform fees.

---

## 📂 Featured Automation Systems

| System | Key Stack | Highlights | Availability |
| :--- | :--- | :--- | :--- |
| **[01. Essential Lead Capture & Welcome System](01-essential-lead-foundation/)** | n8n, Webhook, Airtable, Gmail, Google Sheets | Token auth, JS regex sanitization, validity routing, dual-sync logging (<2s) | 🟢 **Open-Source (`.json` included)** |
| **[02. Multi-Agent Lead Intelligence Engine](02-ai-lead-intelligence-enterprise/)** | n8n, Groq, Tavily, Ollama, HubSpot, Airtable, Supabase, Telegram | Dual-agent research & sales strategy, Privacy Gateway, Supabase backup vault | 🛒 [Enterprise Bundle ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-lead-engine-enterprise) |
| **[03. Universal Gmail AI Manager & Triage OS](03-universal-gmail-ai-manager/)** | n8n, Gmail, Google Calendar, Sheets KB, PDF Extract, Groq/Ollama, Supabase, Airtable, Telegram | Full thread + PDF RAG, live Calendar slot checks, safe drafts, `message_id` dedup | 🛒 [Enterprise Bundle ($297)](https://vivekn8ndev.gumroad.com/l/n8n-gmail-ai-manager) |
| **[04. Omnichannel AI Support & Booking Bot](04-omnichannel-ai-support-bot/)** | n8n, Supabase `pgvector`, Cohere, Groq/Ollama, WhatsApp Cloud API, `@n8n/chat`, G-Calendar, Airtable, Telegram | Auto-sync Drive RAG (1024d), `wamid` dedup, `bot_paused` HITL, live calendar booking | 🛒 [Enterprise Bundle ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-support-bot-rag) |
| **[05. Zero Missed Call & Voice AI Recovery](05-zero-missed-call-voice-ai/)** | n8n, Dograh Voice AI, Supabase, Google Gemini (Audio), Groq/Ollama, G-Calendar, Airtable, Telegram | Pre/post-call webhooks, Gemini voice-note transcription, Telegram `/callback`, ROI tracking | 🛒 [Enterprise Bundle ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-voice-receptionist) |

*In Active Testing:* **Omnichannel AI Support Bot (WhatsApp + Web + Supabase pgvector RAG)** · **Zero Missed Call & Voice AI Recovery (Dograh Open-Source)**

---

## 🛠️ Core Technical Stack
- **Orchestration:** n8n (Self-hosted Docker, Webhooks, Error Workflows, LangChain AI Nodes)
- **AI / LLMs:** Groq (`llama-3.3-70b`, `openai/gpt-oss-20b`), Ollama (Local PII privacy), Tavily Web Research, Structured Output Parsers
- **Databases & CRMs:** Supabase (PostgreSQL, pgvector), Airtable (Upsert & Search), HubSpot CRM, Google Sheets
- **Messaging & Scripting:** Gmail API, Google Calendar API, Telegram Bot API, Meta WhatsApp Cloud API, JavaScript (ES6+), Regex, REST APIs

---

## 💼 Hiring / Custom Implementation
Open to **n8n Developer / AI Automation Engineer** roles, remote contracts, and Done-For-You (DFY) enterprise builds.
- **LinkedIn:** [linkedin.com/in/vivek-n8n-dev](https://www.linkedin.com/in/vivek-n8n-dev)
- **Commercial Products:** [vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)
