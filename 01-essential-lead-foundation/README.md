### `01-essential-lead-foundation/README.md` (Copy-Paste Karein)

```markdown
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
```

---

## ⚙️ Core Nodes & Engineering Details

| Node | Type | Purpose |
| :--- | :--- | :--- |
| `Secure Lead Inbound` | Webhook (`POST`) | Receives inbound lead payloads (Systeme.io nested format compatible). |
| `🟢_CONFIG_HERE` | Set (`v3.3`) | Centralizes non-sensitive config (`airtableBaseId`, `brandName`, `logSheetId`, etc.) for `<5 min` client/brand switching. API keys stay strictly in **n8n Credentials Vault**. |
| `Authorize Webhook Request` | IF (`v2`) | Validates incoming `?secret=` token against `webhookSecret` to block bot spam. |
| `Lead Data Sanitization` | Code (JS `v2`) | Capitalizes names, strips spaces/dashes/parentheses from phone numbers, validates email with regex, and outputs Airtable-ready Title Case keys. |
| `Validity Routing Engine` | IF (`v2`) | Strict boolean routing so malformed emails never pollute the CRM or trigger bounce-inducing welcome emails. |
| `Update CRM (Airtable)` | Airtable (`v2`) | Creates structured contact record (`typecast: true`, `continueOnFail: true`). |
| `Lead Onboarding (Gmail)` | Gmail (`v2.1`) | Sends personalized HTML welcome email branded dynamically from `🟢_CONFIG_HERE`. |
| `Audit Logging (G-Sheets)` | Google Sheets (`v4.4`) | Appends timestamped audit log for tracking lead delivery and ROI. |

---

## 🧪 Data Sanitization Logic (`Lead Data Sanitization`)

```javascript
const email = contact.email || '';
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isValidEmail = emailRegex.test(email);

output.push({
  json: {
    "Name": (fields.first_name || 'Guest').trim().replace(/\b\w/g, l => l.toUpperCase()),
    "Email": email,
    "Phone": (fields.phone_number || '').replace(/[\s\-\(\)]/g, ''),
    "Source": fields.surname || 'Funnel Page',
    "Message": fields.company_name || 'N/A',
    "Status": isValidEmail ? 'New Lead' : 'Invalid Email',
    "Submitted At": new Date().toISOString(),
    "Email Valid": isValidEmail
  }
});
```

---

## 🚀 Quick Setup

1. Import **`Airtable_Lead_Capture_Essential.json`** into your n8n instance.
2. Create credentials inside **n8n Credentials Vault** for **Airtable**, **Gmail** (OAuth2 or SMTP App Password), and **Google Sheets**.
3. Update the placeholder values inside **`🟢_CONFIG_HERE`**.
4. Test with a sample `POST` request:

```bash
curl -X POST "https://your-n8n-domain/webhook/lead-capture-essential?secret=YOUR_SECRET_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data":{"contact":{"email":"test@example.com","fields":{"first_name":"john doe","phone_number":"+1 (555) 123-4567","surname":"Funnel Page","company_name":"Acme Corp"}}}}'
```

5. Toggle the workflow **Active**.

---

## 🔒 Production Hardening Notes (Upgrade Path)
This open-source Tier-1 template focuses on simplicity and fast onboarding. For stricter enterprise deployments, consider these upgrades (implemented in higher tiers):
- Replace URL query-token auth with **Webhook Header Auth / HMAC signature** verification and return an explicit `401` via `Respond to Webhook`.
- Wire the false branch of `Validity Routing Engine` to an admin alert or invalid-lead log.
- Add **Deduplication / Upsert** (Supabase or Airtable search) and a decoupled **Error Trigger** watchdog (`failed_leads_backup` vault).

---

## 📦 Related Commercial Tiers
- **Tier 2 — Professional ($197):** Adds Groq (`Llama 3.3 70B`) + Tavily web research, lead scoring, rate limiting, and Telegram Safety Net.
- **Tier 3 — Enterprise ($297):** Adds Cloud/Local Ollama Privacy Gateway, dual AI strategy agents, HubSpot CRM sync, and Supabase zero-data-loss vault.

👉 Available at **[vivekn8ndev.gumroad.com](https://vivekn8ndev.gumroad.com)** · Built by **[Vivek Kumar](https://www.linkedin.com/in/vivek-n8n-dev)**
```
