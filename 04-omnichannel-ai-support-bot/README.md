# 04. Omnichannel AI Support & Booking Bot (WhatsApp + Web + RAG)

![Workflow Architecture](architecture-canvas.png)

A production-tested, Tier-3 **n8n Omnichannel Customer Support & Live Booking System**. A single AI brain serves both an embedded **`@n8n/chat` Website Widget** and **Meta WhatsApp Cloud API**, backed by an auto-syncing **Google Drive → Supabase `pgvector` RAG** pipeline, **Cohere Reranking**, **Postgres Chat Memory**, live **Google Calendar** booking, and automatic **`bot_paused`** human handoff.

> 🛒 **Commercial Enterprise Asset:** Full tested `.json`, `@n8n/chat` embed snippet, and 3 PDF deployment handbooks available on **[Gumroad ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-support-bot-rag)** *(paid JSON intentionally excluded from this public portfolio repo)*.

---

## 🏗️ System Architecture

```text
[Lane A: Auto-Sync Knowledge Ingestion (RAG)]
Google Drive Trigger (Created / Updated)
  └─▶ Set File Metadata (Sanitized file_id)
        └─▶ Clear Old Vectors (Postgres DELETE by metadata->>'file_id')
              └─▶ Download File ──▶ PDF / Plain Text Extract
                    └─▶ Recursive Chunker (800 / 100) + Cohere (1024d)
                          └─▶ Supabase Vector Store (Insert: documents)

[Lane B: Live Omnichannel Support Bot]
Web Chat Trigger (@n8n/chat) ─┐
WhatsApp Webhook (GET/POST)  ─┴─▶ 🟢_CONFIG_HERE (Non-secret hub)
  └─▶ Route Inbound Type
        ├─(GET Verify)────▶ Verify Meta Token ──▶ Return Challenge / 403
        ├─(Status Noise)──▶ Respond 200 OK (ignored)
        └─(Valid Msg)─────▶ Unified Channel Normalizer (JS)
                              └─▶ Check Session & Dedup (Supabase)
                                    └─▶ Idempotency & Pause Gate
                                          ├─(Dup wamid)──▶ 200 OK (blocked)
                                          ├─(bot_paused)─▶ 200 OK (human active)
                                          └─(Active)─────▶ Lock Session (Supabase)
                                                └─▶ Privacy Gateway (Groq vs Ollama)
                                                      ├─▶ Groq Agent ──(Fallback)─┐
                                                      └─▶ Ollama Agent ◀──────────┘
                                                            │ Tools:
                                                            │  • Postgres Memory (10 turns)
                                                            │  • Supabase RAG + Cohere Rerank
                                                            │  • G-Sheets Service Catalog
                                                            │  • G-Calendar (Check + Book)
                                                            ▼
                                                Normalize AI Output (JS)
                                                  └─▶ Escalation Needed?
                                                        ├─(Yes)─▶ bot_paused = true
                                                        │         + Airtable Urgent Ticket
                                                        │         + Telegram Alert
                                                        └─(No)──▶ Airtable AI Resolved Log
                                                                    ▼
                                                Route Response by Channel
                                                  ├─(Web)──────▶ Respond JSON { output }
                                                  └─(WhatsApp)─▶ Meta API (3x retry, 10s)
                                                                    └─▶ Log Audit & ROI (G-Sheets)

[Lane C: Decoupled Error Watchdog]
Error Trigger ─▶ Supabase (failed_leads_backup) ─▶ Telegram Admin Alert
```

---

## ⚙️ Key Engineering Highlights

- **Auto-Syncing `pgvector` RAG (Zero Stale Answers):** Watches Google Drive for both `fileCreated` and `fileUpdated` events. Before re-embedding, `Clear Old Vectors (Postgres)` deletes prior chunks using sanitized `metadata->>'file_id'`, then re-indexes 800-char chunks with **Cohere `embed-multilingual-v3.0` (1024 dimensions)** and retrieves with **Cohere Reranker** (`topK: 10`).
- **True Omnichannel Adapter Pattern:** One AI agent serves both Website Chat (`@n8n/chat`) and Meta WhatsApp Cloud API—handling Meta `GET` `hub.challenge` verification, filtering out `sent/delivered/read` status noise, and normalizing payloads into one schema.
- **Idempotency & Human Takeover (`bot_paused`):** Uses Supabase `support_sessions` to deduplicate WhatsApp `wamid` retries AND automatically set `bot_paused = true` when a chat is escalated—preventing AI from interrupting human agents until `/resume` is sent.
- **Custom API Resilience:** Meta WhatsApp Cloud API reply runs via `HTTP Request` node with `retryOnFail: true` (3 retries, 2s wait) and a `10s` timeout.
- **Data Sovereignty & Auto-Fallback:** Routes between **Cloud Groq (`openai/gpt-oss-20b`)** and **Local Ollama (`llama3.2:3b`)** via `🟢_CONFIG_HERE`, with automatic `continueErrorOutput` fallback to Ollama.
- **Live Tool-Augmented Booking:** Grounded in Google Sheets `Service_Catalog` and live Google Calendar tools (`Check Calendar Slots` + `Book Appointment` using `$fromAI`).

---

## 💻 Public Code & SQL Snippets

- [`code-snippets/unified-channel-normalizer.js`](code-snippets/unified-channel-normalizer.js) — Normalizes `@n8n/chat` and Meta WhatsApp Cloud API webhooks into a single contract + detects `/resume`.
- [`code-snippets/normalize-ai-output.js`](code-snippets/normalize-ai-output.js) — Defensive JSON/text parser tracking model source (`Groq` vs `Ollama`) and detecting human escalation cues.
- [`sql/supabase-rag-schema.sql`](sql/supabase-rag-schema.sql) — Production `pgvector` schema (`VECTOR(1024)`), `match_documents` RPC, and `support_sessions` table.

---

## 🛠️ Tech Stack
`n8n` · `Supabase (pgvector + PostgreSQL)` · `Cohere (Embeddings + Reranker)` · `Groq` · `Ollama (Local)` · `Meta WhatsApp Cloud API` · `@n8n/chat` · `Google Drive / Sheets / Calendar` · `Airtable` · `Telegram Bot API` · `JavaScript (ES6+)` · `SQL`

---

## 📦 Get the Full Bundle
Includes tested `Omnichannel AI Support Bot (WhatsApp + Web + RAG) - Enterprise.json`, `@n8n/chat` embed snippet, cloneable Airtable/Sheets links, and 3 PDF handbooks:

👉 **[vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)** · Built by **[Vivek Kumar](https://www.linkedin.com/in/vivek-n8n-dev)**
