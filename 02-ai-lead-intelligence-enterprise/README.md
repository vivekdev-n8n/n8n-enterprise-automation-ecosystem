# 02. Multi-Agent Lead Intelligence Engine (Enterprise Case Study)

![Workflow Architecture](architecture-canvas.png)

A commercial, Tier-3 **n8n Lead Intelligence & CRM Orchestration System** engineered for agencies, SaaS teams, and B2B sales operations. It replaces manual lead research with dual-agent AI qualification, GDPR-oriented cloud/local LLM routing, HubSpot + Airtable + Supabase multi-sync, and a decoupled zero-data-loss error recovery vault.

> 🛒 **Commercial Enterprise Asset:** Full import-ready `.json` + 3 PDF deployment handbooks available on **[Gumroad ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-lead-engine-enterprise)** *(paid JSON intentionally excluded from this public portfolio repo)*.

---

## 🏗️ System Architecture

```text
POST Webhook (/lead-capture-enterprise?secret=...)
  └─▶ 🟢_CONFIG_HERE (Centralized non-secret config hub)
        └─▶ Authorize Webhook Request (Token validation)
              └─▶ Lead Data Sanitization (JS Regex + Formatting)
                    └─▶ Validity Routing Engine (Email valid?)
                          └─▶ Rate Limiter (3s throttling guard)
                                └─▶ Privacy Gateway (AI Router: Groq vs Ollama)
                                      └─▶ Agent 1: Qualifying Intelligence (Groq + Tavily Live Web Research)
                                            └─▶ Agent 2: Sales Strategist (3 Custom Closing Talking Points)
                                                  └─▶ Update CRM (Airtable)
                                                        ├─▶ Redundant Backup (Supabase: leads_backup) ──┐
                                                        └─▶ Lead Onboarding (Gmail)                      │
                                                              └─▶ Audit Logging (Google Sheets)          │
                                                                    ├─▶ Lead Alert (Telegram)            │
                                                                    └─▶ HubSpot Data Formatter           │
                                                                          └─▶ HubSpot CRM Sync (REST v3) │
                                                                                └─▶ Log Email Activity ──┤
                                                                                                         ▼
                                                                                      Wait for Backend Sync (Merge Gate)
                                                                                                         │
                                                                                                         ▼
                                                                                      Finalize Audit Status (G-Sheets)

[Decoupled Error Lane]
System Failure Watchdog (Error Trigger)
  └─▶ Emergency Data Recovery (Supabase: failed_leads_backup)
        └─▶ Admin Emergency Alert (Telegram)
```

---

## ⚙️ Key Engineering Highlights

- **Dual-Agent AI Orchestration:**
  - **Agent 1 (`Qualifying Intelligence`):** Uses **Groq (`llama-3.3-70b-versatile`)** + **Tavily Search** tool for live company/domain research and assigns structured JSON output (`industry`, `lead_score`, `ai_insight`).
  - **Agent 2 (`Sales Strategist`):** Transforms research into 3 tailored B2B closing talking points for the sales team.
- **Data Sovereignty (`Privacy Gateway`):** Switch node designed to route between Cloud **Groq** and Local **Ollama** via `aiProvider` in `🟢_CONFIG_HERE`.
- **Synchronized Final Audit (`Merge` Wait Gate):** Uses `Wait for Backend Sync` (`chooseBranch`) to synchronize the parallel **Supabase Backup** and **HubSpot Engagement Sync** branches before marking the master Google Sheets ROI tracker complete.
- **Custom REST API Integration:** Uses `HTTP Request` against HubSpot CRM v3 (`/crm/v3/objects/contacts`) with `predefinedCredentialType` (`hubspotAppToken`), followed by engagement logging.
- **Zero-Data-Loss Safety Net:** Decoupled `Error Trigger` captures failed execution snapshots into Supabase **`failed_leads_backup`** independently of `🟢_CONFIG_HERE` before alerting Telegram.
- **Zero-Leak Credential Hygiene:** Sensitive API keys and OAuth tokens stay strictly in **n8n Credentials Vault**; `🟢_CONFIG_HERE` only holds non-secret environment variables.

---

## 💻 Public Code Snippets (`code-snippets/`)

- [`lead-sanitization.js`](code-snippets/lead-sanitization.js) — Cleans names (Title Case), strips phone formatting, validates emails, and maps Systeme.io payloads to Airtable schema.
- [`hubspot-formatter.js`](code-snippets/hubspot-formatter.js) — Aggregates multi-node AI outputs (`Qualifying Intelligence` + `Sales Strategist`) with case-insensitive fallback mapping for HubSpot CRM ingestion.

---

## 🛠️ Tech Stack
`n8n` · `Groq (Llama 3.3 70B)` · `Tavily Search` · `Ollama (Architecture Ready)` · `Airtable` · `HubSpot CRM v3 REST API` · `Supabase (PostgreSQL)` · `Gmail` · `Google Sheets` · `Telegram` · `JavaScript (ES6+)`

---

## 📦 Get the Full Bundle
Includes `Enterprise.json`, Welcome & ROI Overview PDF, Complete Setup & Connectivity Guide PDF, and Maintenance & Disaster Recovery PDF:

👉 **[vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)** · Built by **[Vivek Kumar](https://www.linkedin.com/in/vivek-n8n-dev)**

