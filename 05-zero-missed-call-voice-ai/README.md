# 05. Zero Missed Call & Voice AI Recovery System (Dograh)

![Workflow Architecture](architecture-canvas.png)

A production-tested, Tier-3 **n8n Voice AI Receptionist & Missed-Call Recovery System**. It leverages the open-source **Dograh Voice AI (BSD-2)** engine to answer missed or after-hours calls, perform real-time pre-call Airtable CRM lookups and Google Calendar slot checks in `<2` seconds, execute post-call AI urgency triage (Groq vs Ollama), and provide 1-tap owner control via **Telegram** (including text or voice-note commands transcribed via **Google Gemini** to trigger automated outbound calls).

> 🛒 **Commercial Enterprise Asset:** Full tested `.json`, Supabase SQL schema, Dograh webhook templates, and 3 PDF deployment handbooks available on **[Gumroad ($297)](https://vivekn8ndev.gumroad.com/l/n8n-ai-voice-receptionist)** *(paid JSON intentionally excluded from this public portfolio repo)*.

---

## 🏗️ System Architecture

```text
[Lane A: Pre-Call & Mid-Call Voice Tool Handler]
Dograh Tool Webhook (POST /dograh-voice-tools with Header Auth x-dograh-secret)
  └─▶ 🟢_CONFIG_HERE (Non-secret config hub)
        └─▶ Route Voice Tool Action (Switch)
              ├─(pre_call_check)──▶ Lookup Caller (Airtable Search by Phone)
              │                       └─▶ Get Free Slots (Google Calendar next 2 days)
              │                             └─▶ Format Pre-Call Context (JS)
              │                                   └─▶ Respond Pre-Call JSON (is_existing_lead, available_slots)
              └─(book_slot)───────▶ Book Appointment (Google Calendar create)
                                    └─▶ Respond Booking JSON (booked: true)

[Lane B: Post-Call Recovery, CRM & Telegram Alert]
Dograh Post-Call Webhook (POST /dograh-post-call) ──▶ Respond Post-Call OK (Immediately <30s)
  └─▶ Check Call Idempotency (Supabase call_logs by call_id)
        └─▶ Deduplication Gate ──(False)──▶ Stop (Duplicate Call Blocked)
              └─▶ Lock Call in Supabase (status: processing)
                    └─▶ Privacy Gateway (AI Router: Groq vs Ollama)
                          ├─(Groq Agent) ──(Fallback)─┐
                          └─(Ollama Agent) ───────────┘
                                ▼
                          Normalize AI Output (JS)
                            └─▶ Upsert Lead in CRM (Airtable on Phone)
                                  └─▶ Notify Owner (Telegram Summary + /callback hint)
                                        └─▶ Check Caller Email Available?
                                              ├─(Yes)──▶ Send Free Follow-up (Gmail)
                                              └─(No)───▶ Skip Email (No Op)
                                                    ▼
                                              Update Supabase Call Log (completed)
                                                └─▶ Log Voice ROI (Google Sheets: Voice_ROI_Audit)

[Lane C: Owner Telegram /callback Command]
Telegram Trigger (Message)
  └─▶ Verify Owner Chat ID (If chat.id === adminNotificationTelegramId)
        └─▶ Check Voice vs Text Command (Switch)
              ├─(Voice Note)──▶ Download Voice (Telegram) ──▶ Transcribe Recording (Google Gemini 3.5 Flash Lite)
              └─(Text)────────▶ Extract Text Command (Set)
                    ▼
              Parse Callback Command (JS Regex: Extracts phone & context)
                └─▶ Check Valid Callback?
                      ├─(No)───▶ Send Command Help (Telegram)
                      └─(Yes)──▶ Lookup Lead Context (Airtable by Phone)
                            └─▶ Trigger Dograh Outbound Call (HTTP Request POST to Dograh API with 3x retry)
                                  └─▶ Confirm Callback Started (Telegram)

[Lane D: Decoupled Error Watchdog]
Error Trigger ─▶ Supabase (failed_leads_backup) ─▶ Admin Emergency Alert (Telegram)
```

---

## ⚙️ Key Engineering Highlights

- **Open-Source Voice AI Integration (Dograh):** Interfacing n8n with self-hosted Dograh (`BSD-2`) via secure Webhooks and HTTP Request nodes, achieving a zero-platform-fee voice recovery stack.
- **Sub-2-Second Live Tool Execution:** When a phone call hits Dograh, n8n responds to `pre_call_check` within 2 seconds by searching Airtable CRM history and fetching Google Calendar open slots so the AI receptionist can greet callers by name and offer live appointment times.
- **Post-Call Asynchronous Acknowledgment:** The `dograh-post-call` webhook returns `200 OK` immediately (satisfying Dograh's 30-second requirement) while executing the heavy AI triage, Airtable CRM upsert, Gmail follow-up, and ROI logging asynchronously.
- **Multi-Modal Telegram Control (`/callback` + Voice Notes):** Business owners can reply directly to the Telegram call summary using text (`/callback +919876543210`) or a **Telegram voice note**, which is automatically downloaded, transcribed via **Google Gemini 3.5 Flash Lite**, parsed via regex, and converted into an automated Dograh outbound call.
- **Robust Idempotency & Resilient HTTP:** Supabase `call_logs` table locks unique `call_id` entries to prevent duplicate webhook triggers, while outbound Dograh API calls enforce `retryOnFail` (3 tries) and a `10s` timeout.

---

## 💻 Public Code & SQL Snippets

- [`code-snippets/format-pre-call-context.js`](code-snippets/format-pre-call-context.js) — Calculates office hours, formats calendar slots, and checks existing Airtable CRM profiles during live calls.
- [`code-snippets/parse-callback-command.js`](code-snippets/parse-callback-command.js) — Parses Telegram text or Gemini voice transcriptions to extract target phone numbers and callback context.
- [`sql/zero-missed-call-schema.sql`](sql/zero-missed-call-schema.sql) — Production Supabase schema (`call_logs` + `failed_leads_backup`).

---

## 🛠️ Tech Stack
`n8n` · `Dograh Voice AI (Self-Hosted)` · `Supabase (PostgreSQL)` · `Google Gemini 3.5 Flash Lite (Audio Transcription)` · `Groq & Ollama` · `Google Calendar & Sheets` · `Airtable` · `Telegram Bot API` · `Gmail API` · `JavaScript (ES6+)`

---

## 📦 Get the Full Bundle
Includes tested `Zero Missed Call & Voice AI Recovery (Dograh) - Enterprise.json`, Supabase SQL schema, Dograh JSON templates, and 3 PDF handbooks:

👉 **[vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)** · Built by **[Vivek Kumar](https://www.linkedin.com/in/vivek-n8n-dev)**
