# 03. Universal Gmail AI Manager & Triage OS (Enterprise Case Study)

![Workflow Architecture](architecture-canvas.png)

A production-tested, Tier-3 **n8n Inbox Intelligence Engine** designed to work universally across 4 high-ticket niches: **Real Estate Brokerages**, **Local Service Businesses**, **SaaS Startups**, and **Digital Marketing Agencies**. It combines pre-AI Supabase idempotency locking, full thread + PDF context injection, Cloud/Local LLM privacy routing with automatic fallback, live Google Calendar slot scheduling, safe HTML drafts, and Telegram HITL alerts.

> 🛒 **Commercial Enterprise Asset:** Full tested `.json`, 1-click Supabase SQL script, and 3 PDF guides available on **[Gumroad ($297)](https://vivekn8ndev.gumroad.com/l/n8n-gmail-ai-manager)** *(paid JSON intentionally excluded from this public portfolio repo)*.

---

## 🏗️ System Architecture

```text
Watch Inbound Emails (Gmail Trigger — UNREAD + Download Attachments)
  └─▶ 🟢_CONFIG_HERE (Client-agnostic non-secret config hub)
        └─▶ Filter Noise & Self Emails ──(False)──▶ Stop (Noise Ignored)
              └─▶ Check Email Already Processed (Supabase message_id, alwaysOutputData: true)
                    └─▶ Deduplication Gate ──(False)──▶ Stop (Duplicate Blocked)
                          └─▶ Lock Email in Supabase (status: processing, execution_id)
                                └─▶ Fetch Full Email Thread (last 5 messages)
                                      └─▶ Check PDF Attachment ──(True)──▶ Extract PDF Text
                                            └─▶ Load Business Knowledge Base (Google Sheets)
                                                  └─▶ Lookup Existing Lead (Airtable)
                                                        └─▶ Assemble Unified Context (JS)
                                                              └─▶ Privacy Gateway (Groq vs Ollama)
                                                                    ├─▶ Groq Agent (openai/gpt-oss-20b) ──(Error Fallback)──┐
                                                                    └─▶ Ollama Agent (llama3.2:3b) ◀────────────────────────┘
                                                                          └─▶ Normalize AI Output (JS)
                                                                                └─▶ Check If Reply Needed
                                                                                      ├─(False)─▶ Apply Noise Label ────────┐
                                                                                      └─(True)──▶ Check Meeting Intent      │
                                                                                                    ├─(True)─▶ Google Cal   │
                                                                                                    │         + Open Slots  │
                                                                                                    └─▶ Format HTML + Sig   │
                                                                                                          └─▶ Auto vs Draft │
                                                                                                                ├─▶ Draft   │
                                                                                                                └─▶ Reply   │
                                                                                                                └─▶ Star    │
                                                                                                                      └─▶ Upsert CRM (Airtable on Email)
                                                                                                                            └─▶ High-Priority Alert? (Telegram HITL)
                                                                                                                                  └─▶ Update Supabase (completed) ◀──┘
                                                                                                                                        └─▶ Log Audit & ROI (G-Sheets)

[Decoupled Error Lane]
System Failure Watchdog (Error Trigger)
  └─▶ Emergency Data Recovery (Supabase: failed_leads_backup)
        └─▶ Admin Emergency Alert (Telegram — hardcoded Chat ID)
```

---

## ⚙️ Key Engineering Highlights

- **Idempotency Without Blocking Repeat Customers:** Deduplicates on Gmail's unique **`message_id`** in Supabase `processed_emails` (NOT sender email). A duplicate trigger retry is blocked before AI runs, while the same customer emailing tomorrow for a new meeting is processed normally and **upserted** into their existing Airtable CRM record.
- **Real Data Injection (Zero Hallucinations):** Combines the latest email body, last 5 messages of the Gmail thread, extracted PDF attachment text (`Extract from File`), client `Knowledge_Base` Google Sheet rows, and existing Airtable lead history using a structured 5-layer prompt (`PURPOSE → ROLE → INSTRUCTIONS → MANNER → EFFORT`).
- **Privacy Gateway + Automatic Model Fallback:** Routes to **Cloud Groq (`openai/gpt-oss-20b`)** or **100% Local Ollama (`llama3.2:3b`)** based on `aiProvider`. Groq's `onError: continueErrorOutput` automatically falls back to local Ollama if rate-limited or unreachable.
- **Live Google Calendar Slot Engine:** When `meeting_needed === true`, fetches busy events for the next 3 days and runs a conflict-detection algorithm to suggest up to 3 open weekday slots directly inside the email reply.
- **Human-in-the-Loop (HITL) Safety:** Defaults to **Safe Draft Mode** (`autoSendFaq: false`) for high-stakes emails, stars processed threads, and pushes instant Telegram alerts with direct Gmail thread review links for `HOT_LEAD_BOOKING` / `URGENT_ESCALATION` / `High` urgency items.
- **Verified Production Fixes Built-In:** Dynamic PDF binary field detection, `$execution.id` audit tracking, clean error fallback normalization, and full `columns.schema` metadata saved for out-of-the-box Gumroad import.

---

## 💻 Public Code Snippets (`code-snippets/`)

- [`assemble-unified-context.js`](code-snippets/assemble-unified-context.js) — Safely aggregates email headers, thread snippets, optional PDF text, Google Sheets FAQ rows, and Airtable CRM records into one trimmed JSON context.
- [`calendar-open-slots.js`](code-snippets/calendar-open-slots.js) — Conflict-checking slot generator that skips weekends and busy Calendar events to return 3 open meeting windows.
- [`normalize-ai-output.js`](code-snippets/normalize-ai-output.js) — Defensive JSON parser & model tracker normalizing outputs from both primary Groq and fallback Ollama agents.

---

## 🛠️ Tech Stack
`n8n` · `Gmail API` · `Google Calendar API` · `Google Sheets` · `Extract from File (PDF)` · `Supabase (PostgreSQL)` · `Airtable (Upsert)` · `Groq` · `Ollama (Local)` · `Telegram Bot API` · `JavaScript (ES6+)`

---

## 📦 Get the Full Bundle
Includes tested `Gmail AI Manager - Enterprise.json`, 1-click Supabase SQL script, cloneable Sheet & Airtable links, and 3 PDF handbooks:

👉 **[vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)** · Built by **[Vivek Kumar](https://www.linkedin.com/in/vivek-n8n-dev)**
