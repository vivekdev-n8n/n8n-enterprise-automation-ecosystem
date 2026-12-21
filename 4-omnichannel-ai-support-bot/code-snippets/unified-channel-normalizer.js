// n8n Code Node: Unified Channel Normalizer (Web Chat + Meta WhatsApp Cloud API)
const input = $input.first().json;

if (input.chatInput) {
  return [{
    json: {
      channel: 'web',
      session_id: input.sessionId || `web_${Date.now()}`,
      user_name: input.metadata?.name || 'Website Visitor',
      user_contact: input.metadata?.email || input.sessionId || 'web-user',
      chat_input: input.chatInput.trim(),
      message_id: `web_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      is_resume_command: false
    }
  }];
}

const value = input.body.entry[0].changes[0].value;
const msg = value.messages[0];
const contact = value.contacts?.[0] || {};
const textBody = msg.text?.body || msg.button?.text || '[Non-text message received]';

return [{
  json: {
    channel: 'whatsapp',
    session_id: `wa_${msg.from}`,
    user_name: contact.profile?.name || 'WhatsApp User',
    user_contact: msg.from,
    chat_input: textBody.trim(),
    message_id: msg.id,
    is_resume_command: textBody.trim().toLowerCase() === '/resume'
  }
}];
