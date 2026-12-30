// n8n Code Node: Parse Callback Command (Handles Telegram Text & Gemini Voice Transcripts)
const item = $input.first().json;

const rawText = (
  item.text ||
  item.transcript ||
  item.content?.parts?.[0]?.text ||
  item.candidates?.[0]?.content?.parts?.[0]?.text ||
  ''
)
  .replace(/\bplus\s+/gi, '+')
  .trim();

const phoneMatch = rawText.match(/(\+?\d[\d\s\-]{7,15}\d)/);
const isCallback = /\bcall\s*back\b/i.test(rawText) && Boolean(phoneMatch);
const targetPhone = phoneMatch ? phoneMatch[1].replace(/[\s\-]/g, '') : '';
const context = phoneMatch
  ? rawText
      .replace(/\/?call\s*back/i, '')
      .replace(phoneMatch[0], '')
      .trim()
  : '';

return [{
  json: {
    raw_text: rawText,
    is_valid: isCallback,
    target_phone: targetPhone,
    call_context: context || 'your recent inquiry'
  }
}];