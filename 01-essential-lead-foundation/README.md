# 01. Essential Lead Capture & Welcome System (Open-Source)

![Workflow Architecture](architecture-canvas.png)

A clean, production-oriented **n8n lead capture foundation** built on free-tier tools (`$0/month` platform cost). It receives form submissions over a token-validated webhook, sanitizes and validates contact data in JavaScript, filters invalid emails, stores clean records in **Airtable**, sends a branded **Gmail** welcome email, and writes an audit row to **Google Sheets**.

---

## 🏗️ Workflow Pipeline

```text
POST Webhook (/lead-capture-essential?secret=...)
  └─▶ 🟢_CONFIG_HERE (Centralized non-secret config hub)
        └─▶ Authorize Webhook Request (Query-token check)
              └─▶ Lead Data Sanitization (JS Code Node: Regex + Title Case + Phone clean)
                    └─▶ Validity Routing Engine (Email valid?)
                          └─▶ Update CRM (Airtable)
                                └─▶ Lead Onboarding (Gmail HTML Welcome)
                                      └─▶ Audit Logging (Google Sheets)
