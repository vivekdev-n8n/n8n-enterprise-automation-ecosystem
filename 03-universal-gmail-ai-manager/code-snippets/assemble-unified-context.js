// n8n Code Node: Assemble Unified Context (Run Once for All Items)
const email = $('Watch Inbound Emails').first().json;
const config = $('🟢_CONFIG_HERE').first().json;
const threadData = $('Fetch Full Email Thread').first().json || {};
const faqRows = $('Load Business Knowledge Base')
  .all()
  .map(i => i.json)
  .filter(r => Object.keys(r).length > 0 && !r.error);
const leadData = $('Lookup Existing Lead (Airtable)').first()?.json || null;

let pdfText = '';
try {
  pdfText = $('Extract PDF Text').first()?.json?.text || '';
} catch (e) {
  pdfText = '';
}

const senderEmail = email.from?.value?.[0]?.address || '';
const senderName = email.from?.value?.[0]?.name || senderEmail.split('@')[0] || 'Client';
const bodyText = (email.text || email.snippet || '').slice(0, 2500);

const messages = Array.isArray(threadData.messages) ? threadData.messages.slice(-5) : [];
const threadSummary = messages
  .map((m, idx) => `[Msg ${idx + 1}] ${m.snippet || ''}`)
  .join('\n')
  .slice(0, 2500);

return [{
  json: {
    message_id: email.id,
    thread_id: email.threadId,
    sender_name: senderName,
    sender_email: senderEmail,
    subject: email.subject || '(No Subject)',
    body_text: bodyText,
    thread_history: threadSummary,
    pdf_text: pdfText.slice(0, 2000),
    faq_context: JSON.stringify(faqRows).slice(0, 3000),
    existing_lead: leadData && leadData.id ? JSON.stringify(leadData.fields || leadData) : 'New Contact (Not in CRM)',
    business_name: config.businessName,
    industry_context: config.industryContext
  }
}];