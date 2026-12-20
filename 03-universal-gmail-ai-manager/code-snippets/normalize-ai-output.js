// n8n Code Node: Normalize AI Output (Handles Groq Primary + Ollama Fallback)
const raw = $input.first().json;
let out = raw.output ?? raw;

if (typeof out === 'string') {
  try {
    const cleaned = out.replace(/```json|```/gi, '').trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    out = JSON.parse(jsonMatch ? jsonMatch[0] : cleaned);
  } catch (e) {
    out = {};
  }
}

const modelUsed = $prevNode?.name === 'Triage & Draft Intelligence (Ollama)'
  ? 'Ollama (Local / Fallback)'
  : 'Groq (Cloud)';

const category = String(out.category || 'SUPPORT_FAQ').trim();
const draftText = String(out.draft_reply_text || '').trim();
const meetingNeeded = out.meeting_needed === true || String(out.meeting_needed).toLowerCase() === 'true';
const aiReplyFlag = out.reply_needed === true || String(out.reply_needed).toLowerCase() === 'true';

const replyNeeded = category === 'NOISE_NEWSLETTER'
  ? false
  : (aiReplyFlag || draftText.length > 0 || category === 'HOT_LEAD_BOOKING' || category === 'URGENT_ESCALATION');

return [{
  json: {
    category,
    urgency: out.urgency || 'Medium',
    meeting_needed: meetingNeeded,
    lead_score: out.lead_score || 'Medium',
    summary: out.summary || 'No summary generated.',
    draft_reply_text: draftText,
    reply_needed: replyNeeded,
    ai_model_used: modelUsed
  }
}];