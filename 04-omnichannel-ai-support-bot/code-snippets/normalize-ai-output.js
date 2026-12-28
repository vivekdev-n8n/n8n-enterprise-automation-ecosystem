// n8n Code Node: Normalize AI Output (Groq Primary + Ollama Fallback + Escalation Detection)
const raw = $input.first().json;
const textOut = typeof raw.output === 'string' ? raw.output : JSON.stringify(raw.output || raw);

let parsed = null;
try {
  const jsonMatch = textOut.match(/\{[\s\S]*\}/);
  if (jsonMatch) parsed = JSON.parse(jsonMatch[0]);
} catch (e) {}

let modelUsed = 'Groq (Cloud)';
try {
  if ($('Support AI Agent (Ollama)').first()?.json) {
    modelUsed = 'Ollama (Local / Fallback)';
  }
} catch (e) {}

if (parsed && parsed.reply_text) {
  return [{
    json: {
      reply_text: parsed.reply_text,
      escalate_to_human: Boolean(parsed.escalate_to_human),
      escalation_reason: parsed.escalation_reason || 'None',
      category: parsed.category || 'FAQ',
      confidence: parsed.confidence || 'High',
      ai_model_used: modelUsed
    }
  }];
}

const needsHuman = /human|specialist|escalate|unable to retrieve|couldn't locate/i.test(textOut);
return [{
  json: {
    reply_text: textOut || 'Thanks for reaching out! How can I help you today?',
    escalate_to_human: needsHuman,
    escalation_reason: needsHuman ? 'Escalated by AI response' : 'None',
    category: needsHuman ? 'ESCALATION' : 'FAQ',
    confidence: needsHuman ? 'Low' : 'High',
    ai_model_used: modelUsed
  }
}];